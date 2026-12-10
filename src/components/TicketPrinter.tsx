import React, { useEffect, useRef, useState } from 'react';
import { Check, Download, Hand, Mail, MessageSquare, Printer, Scissors } from 'lucide-react';
import { COOPERATION_TOPICS, DESIGNER_PROFILE, TICKET_PATTERNS } from '../data/designerProfile';
import { soundEngine } from '../engines/soundEngine';
import { buildAcousticWaveSpec } from '../engines/acousticWaveGeometry';
import { buildSwissPosterSpec } from '../engines/swissGridGeometry';

/** 预计算的瑞士射线网格与声学波纹有机等高线几何数据（零重复计算，与 PNG 导出 100% 同源） */
const SWISS_POSTER = buildSwissPosterSpec();
const ACOUSTIC_WAVE = buildAcousticWaveSpec();

/** 手撕触发撕断的有效斜拉张力阈值（像素） */
const TEAR_PULL_THRESHOLD = 84;

type TicketPatternId = 'grid' | 'wave' | 'bauhaus';
/** 开口起始端：left=往右下拉时从左侧开口向右撕；right=往左下拉时从右侧开口向左撕 */
type TearOriginSide = 'left' | 'right';

interface DragTearState {
  active: boolean;
  side: TearOriginSide;
  dx: number;
  dy: number;
  rotateZ: number;
  rotateX: number;
  rotateY: number;
  skewX: number;
  skewY: number;
  progress: number;
}

const IDLE_DRAG_STATE: DragTearState = {
  active: false,
  side: 'left',
  dx: 0,
  dy: 0,
  rotateZ: 0,
  rotateX: 0,
  rotateY: 0,
  skewX: 0,
  skewY: 0,
  progress: 0,
};

/** 三套票面对应的版本徽章、英文副标与预览色标 */
const PATTERN_META: Record<
  TicketPatternId,
  { editionTag: string; subCode: string; swatches: [string, string, string] }
> = {
  grid: {
    editionTag: '秩序典藏',
    subCode: 'EDITION 01 // SWISS GRID',
    swatches: ['#EE5624', '#090B16', '#EDE7DA'],
  },
  wave: {
    editionTag: '声景限定',
    subCode: 'EDITION 02 // ACOUSTIC WAVE',
    swatches: ['#090811', '#4BC8FF', '#A86BFF'],
  },
  bauhaus: {
    editionTag: '构图特展',
    subCode: 'EDITION 03 // BAUHAUS 1923',
    swatches: ['#EE2B2B', '#F5BC1D', '#0B66D4'],
  },
};

/** 生成当前时刻格式化字符串与唯一流水编号 */
function buildTicketSerial(): { serialNo: string; issuedAt: string } {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const rand = String(Math.floor(1000 + Math.random() * 9000));
  return {
    serialNo: `${y}${m}${d}-${rand}`,
    issuedAt: `${y}-${m}-${d} ${hh}:${mm}`,
  };
}

/**
 * 三套高定收藏级满版矢量版画主视觉（与 ticketCanvas.ts 高清 PNG 导出 100% 视觉同源）
 * - grid：瑞士国际主义满版模块切分 × 强反差红黑白网格 × 跨格反色圆环与巨幅排印
 * - wave：暗夜满版 Op-Art 声浪层叠干涉波纹 × 黑胶声压靶心 × 荧光红青频谱阵列
 * - bauhaus：原创 8×4 满版模块化包豪斯构图 × 双跨格四象限反色正圆 × 平行条纹与 45° 斜切角
 */
const TicketMasterArtwork: React.FC<{ pattern: TicketPatternId }> = React.memo(({ pattern }) => {
  if (pattern === 'grid') {
    // 瑞士国际主义射线网格满版海报（340 × 184，朱橙红 × 午夜黑 × 暖白小写无衬线大字 + 10×5 聚焦射线切割网格）
    const { colors, gridTop, cells } = SWISS_POSTER;
    return (
      <svg
        viewBox="0 0 340 184"
        preserveAspectRatio="none"
        className="ticket-art-svg"
        aria-hidden="true"
      >
        {/* 满幅朱橙红丝网印刷底色 */}
        <rect x="0" y="0" width="340" height="184" fill={colors.orange} />

        {/* 顶部左/中不对称两栏瑞士微排信息 */}
        <g
          fill={colors.ink}
          fontFamily='"Helvetica Neue", "Space Grotesk", "Noto Sans SC", sans-serif'
          fontSize="5.4"
          fontWeight="700"
          letterSpacing="0.1"
        >
          <text x="10" y="10">order atelier studio</text>
          <text x="10" y="16.5">visual &amp; interaction</text>
          <text x="10" y="23">xiamen · design lab</text>

          <text x="128" y="10">edition 01</text>
          <text x="128" y="16.5">swiss ray grid</text>
          <text x="128" y="23">1974 — 2026</text>
        </g>

        {/* 跨栏小写粗体无衬线主标题 + 右侧对齐副标（基线精准悬于网格顶沿上方，字脚不压边） */}
        <text
          x="9"
          y="49.5"
          fill={colors.cream}
          fontFamily='"Helvetica Neue", "Space Grotesk", Arial, sans-serif'
          fontSize="29.5"
          fontWeight="800"
          letterSpacing="-1.2"
        >
          swiss grid
        </text>
        <text
          x="331"
          y="49.5"
          textAnchor="end"
          fill={colors.cream}
          fontFamily='"Helvetica Neue", "Space Grotesk", Arial, sans-serif'
          fontSize="11"
          fontWeight="700"
          letterSpacing="-0.2"
        >
          with longyu atelier
        </text>

        {/* 主体深午夜黑底板（y = 58..184 顶满左右下三边无留白出血） */}
        <rect x="0" y={gridTop} width="340" height={184 - gridTop} fill={colors.ink} />

        {/* 10 列 × 5 行瑞士射线几何切角矩阵（每格斜边严格指向偏心焦点，由纵横网格利落截断） */}
        <g fill={colors.orange}>
          {cells.map((cell) => (
            <polygon
              key={cell.key}
              points={cell.points.map((p) => `${p.x},${p.y}`).join(' ')}
            />
          ))}
        </g>
      </svg>
    );
  }

  if (pattern === 'wave') {
    // 暗夜黑紫有机声波等高线雕塑（340 × 184，28 层连续形变冰蓝-丁香紫等高线 × 纯白高亮轮廓锚点环）
    return (
      <svg
        viewBox="0 0 340 184"
        preserveAspectRatio="none"
        className="ticket-art-svg"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="tk-wave-glow-1" cx="76%" cy="28%" r="58%">
            <stop offset="0%" stopColor="#33124A" stopOpacity="0.72" />
            <stop offset="55%" stopColor="#170924" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#05050A" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="tk-wave-glow-2" cx="46%" cy="86%" r="52%">
            <stop offset="0%" stopColor="#281042" stopOpacity="0.62" />
            <stop offset="100%" stopColor="#05050A" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="tk-wave-line-grad" x1="12%" y1="15%" x2="88%" y2="85%">
            <stop offset="0%" stopColor="#4BC8FF" />
            <stop offset="32%" stopColor="#69A6FF" />
            <stop offset="68%" stopColor="#A86BFF" />
            <stop offset="100%" stopColor="#C86CE8" />
          </linearGradient>
          <filter id="tk-wave-white-glow" x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="1.4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* 深黑夜空与暗绛紫空间氛围光 */}
        <rect width="340" height="184" fill="#05050A" />
        <rect width="340" height="184" fill="url(#tk-wave-glow-1)" />
        <rect width="340" height="184" fill="url(#tk-wave-glow-2)" />

        {/* 28 层连续形变冰蓝—丁香紫有机等高线声波地形 */}
        <g fill="none">
          {ACOUSTIC_WAVE.rings.map((ring) => (
            <path
              key={ring.key}
              d={ring.d}
              stroke="url(#tk-wave-line-grad)"
              strokeWidth={ring.strokeWidth}
              strokeOpacity={ring.opacity}
            />
          ))}
        </g>

        {/* 中心深黑不规则声核空腔 */}
        <path d={ACOUSTIC_WAVE.corePath} fill="#040408" />

        {/* 标志性中层加粗纯白高亮闭合轮廓环 */}
        <path
          d={ACOUSTIC_WAVE.whiteRing.d}
          fill="none"
          stroke="#F4F6FC"
          strokeWidth={ACOUSTIC_WAVE.whiteRing.strokeWidth}
          strokeLinejoin="round"
          strokeLinecap="round"
          filter="url(#tk-wave-white-glow)"
        />

        {/* 左上冷白轻细主标与游离声学短句 */}
        <text
          x="14"
          y="25"
          fill="#F2F5FC"
          fontFamily='"Helvetica Neue", "Segoe UI", Arial, sans-serif'
          fontSize="14.2"
          fontWeight="300"
          letterSpacing="1.3"
        >
          ACOUSTIC-WAVE
        </text>
        <g
          fill="rgba(232,238,252,0.72)"
          fontFamily='"Helvetica Neue", "Segoe UI", Arial, sans-serif'
          fontSize="7.2"
          fontWeight="300"
          letterSpacing="0.2"
        >
          <text x="14" y="42">Complex And Diverse</text>
          <text x="14" y="53">Sense Of Dissociation</text>
          <text x="14" y="64">Swaying</text>
        </g>

        {/* 左下呼应冷白无衬线标题 */}
        <text
          x="14"
          y="169"
          fill="#EBF0FA"
          fontFamily='"Helvetica Neue", "Segoe UI", Arial, sans-serif'
          fontSize="12.2"
          fontWeight="300"
          letterSpacing="1.3"
        >
          SOUND-STYLE
        </text>

        {/* 右上极细微排注释 */}
        <g
          fill="rgba(220,226,244,0.52)"
          fontFamily='"Helvetica Neue", "Segoe UI", Arial, sans-serif'
          fontSize="5.5"
          fontWeight="300"
          textAnchor="end"
        >
          <text x="328" y="15">LongYu Order Atelier</text>
          <text x="328" y="23">Acoustic Morphing Field</text>
          <text x="328" y="31">Edition 02 // 44.1 kHz</text>
        </g>
      </svg>
    );
  }

  // bauhaus：原创满版 8×4 精密模块化几何切割撞色（致敬参考图跨格反色圆 + 平行条纹 + 45°斜切 + 拱门）
  // 画幅 340 × 184，分为 4 列 × 2 大行核心方阵（每大格 85 × 92），边缘全满零留白
  return (
    <svg viewBox="0 0 340 184" className="ticket-art-svg" aria-hidden="true">
      {/* === 底层 4×2 满版色块底格 === */}
      {/* 上排：黄 / 红+黑斜切 / 蓝+黑横纹 / 黄+拱门 */}
      <rect x="0" y="0" width="85" height="92" fill="#F5BC1D" />
      <rect x="85" y="0" width="85" height="92" fill="#EE2B2B" />
      <rect x="170" y="0" width="85" height="92" fill="#0B66D4" />
      <rect x="255" y="0" width="85" height="92" fill="#F5EED8" />

      {/* 下排：红+白分块 / 墨黑 / 铬黄+群青 / 暖白+红竖纹 */}
      <rect x="0" y="92" width="32" height="92" fill="#EE2B2B" />
      <rect x="32" y="92" width="53" height="92" fill="#F5EED8" />
      <rect x="85" y="92" width="85" height="92" fill="#121210" />
      <rect x="170" y="92" width="85" height="92" fill="#F5BC1D" />
      <rect x="255" y="92" width="85" height="92" fill="#0B66D4" />

      {/* === 几何切割与斜切角元素 === */}
      {/* 左上角 1/4 群青扇形 */}
      <path d="M 0 0 L 42 0 A 42 42 0 0 1 0 42 Z" fill="#0B66D4" />
      {/* 左中黑拱门 */}
      <path d="M 0 92 L 0 60 A 32 32 0 0 1 32 92 Z" fill="#121210" />

      {/* 第 2 格右上 45° 纯黑斜切角 */}
      <polygon points="122,0 170,0 170,48" fill="#121210" />

      {/* 第 3 格上半：黑底群青平行横条纹块 */}
      <rect x="170" y="0" width="85" height="44" fill="#121210" />
      <g fill="#0B66D4">
        <rect x="170" y="6" width="85" height="5" />
        <rect x="170" y="16" width="85" height="5" />
        <rect x="170" y="26" width="85" height="5" />
        <rect x="170" y="36" width="85" height="5" />
      </g>

      {/* 第 4 格：右上红半圆 + 左下黑块 + 右下黄斜切 */}
      <path d="M 340 0 L 340 54 A 54 54 0 0 1 286 0 Z" fill="#EE2B2B" />
      <path d="M 255 92 L 255 56 A 36 36 0 0 1 291 92 Z" fill="#121210" />
      <polygon points="291,92 340,46 340,92" fill="#F5BC1D" />

      {/* 左下第 1 格底部：黑底朱红平行竖条纹 */}
      <rect x="0" y="138" width="44" height="46" fill="#121210" />
      <g fill="#EE2B2B">
        <rect x="5" y="138" width="5" height="46" />
        <rect x="15" y="138" width="5" height="46" />
        <rect x="25" y="138" width="5" height="46" />
        <rect x="35" y="138" width="5" height="46" />
      </g>

      {/* 下排第 2 格左下：群青 45° 强对比斜三角 */}
      <polygon points="85,134 135,184 85,184" fill="#0B66D4" />

      {/* 下排第 4 格右下：暖白底 + 纯黑 1/4 扇形角 */}
      <rect x="296" y="92" width="44" height="92" fill="#F5EED8" />
      <path d="M 340 184 L 296 184 A 44 44 0 0 1 340 140 Z" fill="#121210" />

      {/* === 灵魂核心 #1：左侧跨四象限反色正圆（圆心精准落于交点 85, 92） === */}
      {/* 左上象限（黄底 → 暖白） */}
      <path d="M 85 92 L 45 92 A 40 40 0 0 1 85 52 Z" fill="#F5EED8" />
      {/* 右上象限（红底 → 墨黑） */}
      <path d="M 85 92 L 85 52 A 40 40 0 0 1 125 92 Z" fill="#121210" />
      {/* 左下象限（暖白底 → 铬黄） */}
      <path d="M 85 92 L 85 132 A 40 40 0 0 1 45 92 Z" fill="#F5BC1D" />
      {/* 右下象限（墨黑底 → 朱红） */}
      <path d="M 85 92 L 125 92 A 40 40 0 0 1 85 132 Z" fill="#EE2B2B" />

      {/* === 灵魂核心 #2：右侧跨四象限反色正圆（圆心精准落于交点 255, 138） === */}
      {/* 左上象限（黄底 → 群青蓝） */}
      <path d="M 255 138 L 219 138 A 36 36 0 0 1 255 102 Z" fill="#0B66D4" />
      {/* 右上象限（蓝底 → 暖象牙白） */}
      <path d="M 255 138 L 255 102 A 36 36 0 0 1 291 138 Z" fill="#F5EED8" />
      {/* 左下象限（黄底 → 墨黑） */}
      <path d="M 255 138 L 255 174 A 36 36 0 0 1 219 138 Z" fill="#121210" />
      {/* 右下象限（蓝底 → 铬黄） */}
      <path d="M 255 138 L 291 138 A 36 36 0 0 1 255 174 Z" fill="#F5BC1D" />

      {/* 中间第 3 格上沿小黑圆点呼应节奏 */}
      <circle cx="212" cy="68" r="11" fill="#F5EED8" />
      <circle cx="212" cy="68" r="5" fill="#121210" />
    </svg>
  );
});

/**
 * 活字热敏纪念票印制机与高端商务联络台
 * 说明：
 *   1. 三套风格（瑞士网格 / 声学波纹 / 包豪斯几何）全面驱动整张票面的纸基色调、排印结构、矢量版画与印章气质；
 *   2. 左侧精简两键同行（重新印制 / 撕下下载），默认加盖「龙御印信」，底部商务坐标单行直点复制；
 *   3. 支持「点击按钮」与「按住票面下拉手撕」双路径，并导出与屏幕 100% 同源的高清收藏 PNG。
 */
export const TicketPrinter: React.FC = () => {
  const [visitorName, setVisitorName] = useState('');
  const [topic, setTopic] = useState<string>(COOPERATION_TOPICS[0]);
  const [pattern, setPattern] = useState<TicketPatternId>('grid');
  const [feedState, setFeedState] = useState<'idle' | 'printing' | 'cutting' | 'tearing'>('idle');
  const [printCount, setPrintCount] = useState(1);
  const [meta, setMeta] = useState(() => buildTicketSerial());
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);
  const [dragTear, setDragTear] = useState<DragTearState>(IDLE_DRAG_STATE);
  const [activeTearSide, setActiveTearSide] = useState<TearOriginSide>('left');
  const [tearLaunch, setTearLaunch] = useState<{
    x: number;
    y: number;
    rot: number;
    rotY: number;
    skewX: number;
    side: TearOriginSide;
  }>({
    x: 0,
    y: 0,
    rot: 0,
    rotY: 0,
    skewX: 0,
    side: 'left',
  });

  const timersRef = useRef<number[]>([]);
  const dragSessionRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    initialSide: TearOriginSide;
    lockedSide: TearOriginSide;
    sideLocked: boolean;
    midTicked: boolean;
    readyTicked: boolean;
  } | null>(null);

  const clearAllTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearAllTimers();
  }, []);

  /** 拉下实体印票拉杆：播放热敏出纸声效并触发逐行吐纸动画 */
  const handlePrintTicket = () => {
    if (feedState !== 'idle') return;
    clearAllTimers();
    soundEngine.playThermalPrint();
    setDragTear(IDLE_DRAG_STATE);
    setFeedState('printing');
    setStatusNotice(null);
    setMeta(buildTicketSerial());
    setPrintCount((c) => c + 1);

    const t = window.setTimeout(() => {
      setFeedState('idle');
    }, 760);
    timersRef.current.push(t);
  };

  /** 统一撕断下载闭环（供「点击下载按钮」与「手撕拖拽到位」共用） */
  const handleTearAndDownload = (options?: {
    skipScissorsSlide?: boolean;
    launch?: {
      x: number;
      y: number;
      rot: number;
      rotY: number;
      skewX: number;
      side: TearOriginSide;
    };
  }) => {
    if (feedState !== 'idle') return;
    clearAllTimers();

    const snapshot = {
      visitorName: visitorName.trim() || '有缘同行者',
      topic,
      pattern,
      stamped: true,
      serialNo: meta.serialNo,
      issuedAt: meta.issuedAt,
    };

    const launchSide: TearOriginSide = options?.launch?.side ?? 'left';
    setActiveTearSide(launchSide);
    const slideDelay = options?.skipScissorsSlide ? 0 : 460;
    setTearLaunch(
      options?.launch ?? {
        x: 0,
        y: 8,
        rot: launchSide === 'left' ? -4.2 : 4.2,
        rotY: launchSide === 'left' ? 7 : -7,
        skewX: launchSide === 'left' ? -1.8 : 1.8,
        side: launchSide,
      },
    );
    setDragTear(IDLE_DRAG_STATE);
    soundEngine.playPaperTear();

    if (!options?.skipScissorsSlide) {
      setFeedState('cutting');
      setStatusNotice('沿齿孔虚线裁开中…');
    } else {
      setFeedState('tearing');
      setStatusNotice(
        launchSide === 'left' ? '由左向右沿齿孔撕断保存中…' : '由右向左沿齿孔撕断保存中…',
      );
    }

    const tearStartTimer = window.setTimeout(() => {
      if (!options?.skipScissorsSlide) {
        setFeedState('tearing');
      }
    }, slideDelay);

    const downloadTimer = window.setTimeout(() => {
      // 按需动态加载 Canvas 绘图导出引擎，不占用工位初始渲染与首屏包体积
      void import('../engines/ticketCanvas').then(({ downloadTicketImage }) => {
        downloadTicketImage(snapshot);
      });
      setStatusNotice('纪念票已撕下保存，正在自动续纸…');
    }, slideDelay + 280);

    const refeedTimer = window.setTimeout(() => {
      soundEngine.playThermalPrint();
      setMeta(buildTicketSerial());
      setPrintCount((c) => c + 1);
      setTearLaunch({ x: 0, y: 0, rot: 0, rotY: 0, skewX: 0, side: 'left' });
      setActiveTearSide('left');
      setFeedState('printing');
    }, slideDelay + 760);

    const settleTimer = window.setTimeout(() => {
      setFeedState('idle');
      setStatusNotice('新票纸已就绪，可向右下或左下斜拉手撕收藏');
    }, slideDelay + 1480);

    const clearNoticeTimer = window.setTimeout(() => {
      setStatusNotice(null);
    }, slideDelay + 3500);

    timersRef.current = [
      tearStartTimer,
      downloadTimer,
      refeedTimer,
      settleTimer,
      clearNoticeTimer,
    ];
  };

  /** 鼠标按住纪念票开始模拟真实物理手撕（触屏端放行手势避免拦截滚屏） */
  const handleTicketPointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if (feedState !== 'idle' || e.button !== 0 || e.pointerType === 'touch') return;
    e.currentTarget.setPointerCapture(e.pointerId);

    // 根据按下落点所在半区预判默认开口端（左侧按下默认左开口，右侧按下默认右开口，拖动后以真实拉扯方向为准）
    const rect = e.currentTarget.getBoundingClientRect();
    const initialSide: TearOriginSide = e.clientX - rect.left <= rect.width * 0.5 ? 'left' : 'right';

    dragSessionRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      initialSide,
      lockedSide: initialSide,
      sideLocked: false,
      midTicked: false,
      readyTicked: false,
    };
    setActiveTearSide(initialSide);
    setDragTear({ ...IDLE_DRAG_STATE, active: true, side: initialSide });
  };

  /**
   * 拖拽手撕物理引擎：
   * - 往右下方撕（rawDx > 0）：支点在右上未撕齿孔，开口从左边慢慢打开，剪刀自左向右进刀；
   * - 往左下方撕（rawDx < 0）：支点在左上未撕齿孔，开口从右边慢慢打开，剪刀自右向左进刀；
   * - 同步计算三维弯折（rotateX / rotateY）与斜向切变扭曲（skewX / skewY）模拟真实纸张受拉褶皱。
   */
  const handleTicketPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const session = dragSessionRef.current;
    if (!session || session.pointerId !== e.pointerId) return;

    const rawDx = e.clientX - session.startX;
    const rawDy = e.clientY - session.startY;

    // 必须存在明确向下拉扯分量，避免纯水平滑过误触发撕纸
    const downPull = Math.max(0, rawDy - 4);
    const effectivePull =
      downPull > 0 ? downPull + Math.min(Math.abs(rawDx), downPull * 1.2) * 0.42 : 0;
    const progress = Math.min(1, effectivePull / TEAR_PULL_THRESHOLD);

    // 动态判定并迟滞锁定开口方向：往右下拉 -> 左开口；往左下拉 -> 右开口；撕过 32% 后锁死方向防抽风
    let side: TearOriginSide = session.lockedSide;
    if (!session.sideLocked) {
      if (rawDx >= 10) {
        side = 'left';
        session.lockedSide = 'left';
      } else if (rawDx <= -10) {
        side = 'right';
        session.lockedSide = 'right';
      } else if (downPull < 12) {
        side = session.initialSide;
        session.lockedSide = side;
      }
      if (progress >= 0.32 && Math.abs(rawDx) >= 8) {
        session.sideLocked = true;
      }
    }

    // 方向符号：左开口（往右下拉）为 +1，右开口（往左下拉）为 -1
    const dirSign = side === 'left' ? 1 : -1;

    // 阻尼受力曲线：模拟纸张齿孔拉紧时的弹性阻力与临断前的微松弛
    const stretchCurve = Math.pow(progress, 0.88);
    const lateLoosen = progress > 0.65 ? (progress - 0.65) * 26 : 0;

    // 铰链处保持紧咬，仅随撕裂深化产生小幅跟手弹性位移
    const sidePullMagnitude = Math.max(0, rawDx * dirSign);
    const dampedX = Number(
      (dirSign * Math.min(22, sidePullMagnitude * 0.14 + stretchCurve * 6)).toFixed(1),
    );
    const dampedY = Number((stretchCurve * 16 + lateLoosen).toFixed(1));

    // 核心开口旋转角：左开口（支点在右上）绕右上逆时针转(-angle)使左上角向下大开；右开口顺时针(+angle)使右上角大开
    const rotateZ = Number((-dirSign * (stretchCurve * 9.8 + Math.min(2.4, sidePullMagnitude * 0.025))).toFixed(2));

    // 真实纸张 3D 翘曲与斜向拉伸扭曲：开口侧微微向眼前翻翘，纸身产生切变褶皱张力
    const rotateY = Number((dirSign * (stretchCurve * 12.5)).toFixed(2));
    const rotateX = Number((stretchCurve * 5.8).toFixed(2));
    const skewX = Number((-dirSign * (stretchCurve * 2.6)).toFixed(2));
    const skewY = Number((dirSign * (stretchCurve * 1.45)).toFixed(2));

    if (progress >= 0.42 && !session.midTicked) {
      session.midTicked = true;
      soundEngine.playDetent(0);
    }
    if (progress >= 1 && !session.readyTicked) {
      session.readyTicked = true;
      soundEngine.playDetent(2);
    } else if (progress < 0.86 && session.readyTicked) {
      session.readyTicked = false;
    }

    setActiveTearSide(side);
    setDragTear({
      active: true,
      side,
      dx: dampedX,
      dy: dampedY,
      rotateZ,
      rotateX,
      rotateY,
      skewX,
      skewY,
      progress,
    });
  };

  /** 松手判定：齿孔完全撕通即顺势沿拉扯方向脱落保存，否则弹性回弹平整 */
  const finishTicketDrag = (e: React.PointerEvent<HTMLElement>, cancelled = false) => {
    const session = dragSessionRef.current;
    if (!session || session.pointerId !== e.pointerId) return;

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    dragSessionRef.current = null;

    if (!cancelled && dragTear.progress >= 1) {
      handleTearAndDownload({
        skipScissorsSlide: true,
        launch: {
          x: dragTear.dx,
          y: dragTear.dy,
          rot: dragTear.rotateZ,
          rotY: dragTear.rotateY,
          skewX: dragTear.skewX,
          side: dragTear.side,
        },
      });
    } else {
      setDragTear(IDLE_DRAG_STATE);
    }
  };

  /** 直接点击邮箱或微信号即可一键复制 */
  const handleCopyContact = (key: string, value: string) => {
    soundEngine.playDetent(1);
    navigator.clipboard?.writeText(value).catch(() => {
      // 忽略剪贴板权限异常
    });
    setCopiedField(key);
    window.setTimeout(() => setCopiedField(null), 1600);
  };

  const isTearReady = dragTear.active && dragTear.progress >= 1;
  const isBusy = feedState !== 'idle';
  const activeStyleMeta = PATTERN_META[pattern];
  const currentSide: TearOriginSide = dragTear.active
    ? dragTear.side
    : feedState === 'tearing'
      ? tearLaunch.side
      : activeTearSide;

  const cutRatio =
    feedState === 'cutting' || feedState === 'tearing'
      ? 1
      : dragTear.active
        ? dragTear.progress
        : 0;

  // 撕裂应力与折痕追随坐标：左开口由 0%→100%，右开口由 100%→0%
  const stressLevel = dragTear.active
    ? dragTear.progress
    : feedState === 'cutting'
      ? 0.72
      : feedState === 'tearing'
        ? 0.92
        : 0;
  const tearTipPercent = currentSide === 'left' ? cutRatio * 100 : (1 - cutRatio) * 100;
  const hingeOrigin = currentSide === 'left' ? '96% 0%' : '4% 0%';
  const tearDirSign = currentSide === 'left' ? 1 : -1;

  const ticketInlineStyle: React.CSSProperties & Record<`--${string}`, string> = {
    transformOrigin: hingeOrigin,
    '--tear-stress': stressLevel.toFixed(3),
    '--tear-tip-x': `${tearTipPercent.toFixed(1)}%`,
    '--tear-dir': String(tearDirSign),
    '--wrinkle-angle': currentSide === 'left' ? '126deg' : '54deg',
    ...(dragTear.active
      ? {
          transform: `translate3d(${dragTear.dx}px, ${dragTear.dy}px, 0) rotateZ(${dragTear.rotateZ}deg) rotateX(${dragTear.rotateX}deg) rotateY(${dragTear.rotateY}deg) skew(${dragTear.skewX}deg, ${dragTear.skewY}deg)`,
        }
      : feedState === 'tearing'
        ? {
            '--tear-start-x': `${tearLaunch.x}px`,
            '--tear-start-y': `${tearLaunch.y}px`,
            '--tear-start-rot': `${tearLaunch.rot}deg`,
            '--tear-start-roty': `${tearLaunch.rotY}deg`,
            '--tear-start-skewx': `${tearLaunch.skewX}deg`,
          }
        : {}),
  };

  return (
    <section className="station-stage printer-stage" aria-label="活字热敏纪念票印制机">
      <div className="station-header-band">
        <div>
          <span className="section-code">STATION 03 // 活字印票与商务联络</span>
          <h2>亲手印一张联名纪念票</h2>
          <p>挑选一款专属版面，点击或按住右侧票面下拉即可撕下收藏。</p>
        </div>
      </div>

      <div className="printer-layout">
        {/* 左侧：精简清晰的活字排版控制台、双键同行操作与单行直点联络坐标 */}
        <div className="printer-console">
          <div className="console-group">
            <label htmlFor="visitor-name-input">您的称呼 / 品牌署名</label>
            <input
              id="visitor-name-input"
              type="text"
              maxLength={18}
              placeholder="例如：林先生 / 某某品牌主理人"
              value={visitorName}
              onChange={(e) => setVisitorName(e.target.value)}
            />
          </div>

          <div className="console-group">
            <label>期待交汇的合作议题</label>
            <div className="topic-grid">
              {COOPERATION_TOPICS.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`choice-pill ${topic === item ? 'is-active' : ''}`}
                  onClick={() => {
                    soundEngine.playDetent(1);
                    setTopic(item);
                  }}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="console-group">
            <label>选择纪念票版面风格</label>
            <div className="pattern-grid">
              {TICKET_PATTERNS.map((item) => {
                const styleMeta = PATTERN_META[item.id];
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`pattern-card ${pattern === item.id ? 'is-active' : ''}`}
                    onClick={() => {
                      soundEngine.playDetent(0);
                      setPattern(item.id);
                    }}
                  >
                    <div className="pattern-swatch-bar" aria-hidden="true">
                      {styleMeta.swatches.map((hex) => (
                        <i key={hex} style={{ backgroundColor: hex }} />
                      ))}
                    </div>
                    <strong>{item.name}</strong>
                    <span>{item.desc}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 精简双操作按钮同行：左重新印制，右沿齿孔撕下下载 */}
          <div className="printer-actions-stack">
            <div className="printer-action-row is-compact-dual">
              <button
                type="button"
                className="btn-reprint-lever"
                onClick={handlePrintTicket}
                disabled={isBusy}
              >
                <Printer size={15} />
                <span>{feedState === 'printing' ? '热敏出纸中…' : '拉杆重新印制'}</span>
              </button>

              <button
                type="button"
                className="btn-pull-lever"
                onClick={() => handleTearAndDownload()}
                disabled={isBusy}
              >
                {feedState === 'cutting' || feedState === 'tearing' ? (
                  <Scissors size={15} />
                ) : (
                  <Download size={15} />
                )}
                <span>
                  {feedState === 'cutting' || feedState === 'tearing'
                    ? '沿齿孔裁切保存中…'
                    : '沿齿孔撕下并下载'}
                </span>
              </button>
            </div>

            {statusNotice && <p className="ticket-status-tip">{statusNotice}</p>}
          </div>

          {/* 商务咨询与合作直达坐标：单行排布，直接点击邮箱或微信号即完成复制 */}
          <div className="direct-contact-box">
            <div className="direct-contact-title">商务咨询与合作直达坐标（点击即可复制）</div>
            <div className="contact-inline-row">
              <button
                type="button"
                className={`contact-chip-direct ${copiedField === 'email' ? 'is-copied' : ''}`}
                onClick={() => handleCopyContact('email', DESIGNER_PROFILE.contact.email)}
                title="点击直接复制邮箱地址"
              >
                {copiedField === 'email' ? <Check size={13} /> : <Mail size={13} />}
                <span className="contact-chip-text">
                  {copiedField === 'email' ? '邮箱已复制' : DESIGNER_PROFILE.contact.email}
                </span>
              </button>

              <button
                type="button"
                className={`contact-chip-direct ${copiedField === 'wechat' ? 'is-copied' : ''}`}
                onClick={() => handleCopyContact('wechat', DESIGNER_PROFILE.contact.wechat)}
                title="点击直接复制微信号"
              >
                {copiedField === 'wechat' ? <Check size={13} /> : <MessageSquare size={13} />}
                <span className="contact-chip-text">
                  {copiedField === 'wechat'
                    ? '微信已复制'
                    : `微信：${DESIGNER_PROFILE.contact.wechat}`}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* 右侧：实体金属热敏出纸机头 + 三风格个性联名热敏票 */}
        <div className="printer-output-stage">
          <div className="printer-head-housing">
            <div className="printer-head-top">
              <div className="printer-head-status">
                <span className={`slot-led ${isBusy || dragTear.active ? 'is-busy' : ''}`} />
                <span>热敏精密出纸口 // NO.{meta.serialNo}</span>
              </div>
              <span className="printer-head-tag">支持按住下拉手撕</span>
            </div>

            <div className="printer-paper-slit" aria-hidden="true">
              <div className="printer-tear-blade" />
            </div>
          </div>

          {/* 出纸轨道：存根与票体同步切换三种纸基质感 */}
          <div className={`ticket-chute ${feedState === 'printing' ? 'is-clip-feed' : ''}`}>
            <div className="ticket-stub-wrap">
              <div
                className={`ticket-stub-top is-style-${pattern} ${dragTear.active || feedState === 'cutting' ? 'is-pulling' : ''} ${isTearReady ? 'is-ready' : ''}`}
                aria-hidden="true"
              >
                <span>
                  {isTearReady
                    ? '松手即可沿齿孔干脆撕下保存'
                    : dragTear.active || feedState === 'cutting'
                      ? '沿半圆齿孔中线裁开中…'
                      : '按住票面下拉或点击按钮，沿线撕取'}
                </span>
              </div>
            </div>

            <div
              className={`ticket-cut-rail is-style-${pattern} is-open-${currentSide} ${feedState === 'cutting' ? 'is-auto-cutting' : ''} ${dragTear.active ? 'is-manual-cutting' : ''} ${isTearReady ? 'is-ready' : ''} ${feedState === 'printing' ? 'is-hidden' : ''}`}
              aria-hidden="true"
            >
              <span className="cut-rail-dashed" />
              <span
                className="cut-rail-progress"
                style={{ width: `${(cutRatio * 100).toFixed(1)}%` }}
              />
              <span
                className="cut-rail-scissors"
                style={{ left: `${tearTipPercent.toFixed(1)}%` }}
              >
                <Scissors size={13} />
              </span>
            </div>

            <div
              key={printCount}
              className={`ticket-drop-wrapper is-${feedState} is-open-${currentSide} ${dragTear.active ? 'is-hand-pulling' : ''} ${isTearReady ? 'is-tear-ready' : ''}`}
              style={ticketInlineStyle}
              onPointerDown={handleTicketPointerDown}
              onPointerMove={handleTicketPointerMove}
              onPointerUp={(e) => finishTicketDrag(e, false)}
              onPointerCancel={(e) => finishTicketDrag(e, true)}
              title="按住票面向右下方撕（左开口）或向左下方撕（右开口）即可手撕保存"
            >
              <article className={`thermal-ticket is-style-${pattern}`}>
                {/* 真实纸张受拉褶皱光影与扭曲折痕层（仅在撕扯受力时动态浮现并追踪撕裂尖端） */}
                <div className="ticket-paper-wrinkle" aria-hidden="true" />
                <div className="ticket-tear-crease-top" aria-hidden="true" />

                {/* 包豪斯专属顶部三原色条 */}
                {pattern === 'bauhaus' && (
                  <div className="ticket-bh-tribar" aria-hidden="true">
                    <span className="bh-c-blue" />
                    <span className="bh-c-red" />
                    <span className="bh-c-yellow" />
                  </div>
                )}

                <div className="ticket-inner-content">
                  <div className="ticket-head">
                    <div className="ticket-head-brand">
                      <h3>{DESIGNER_PROFILE.nameZh} · 秩序工坊</h3>
                      <span>{activeStyleMeta.subCode} · {meta.serialNo}</span>
                    </div>
                    <span className="ticket-edition">{activeStyleMeta.editionTag}</span>
                  </div>

                  {/* 主视觉艺术版画视窗（三套风格完全独立构图，使用 is-art-* 前缀避免与左侧 .pattern-grid 冲突） */}
                  <div className={`ticket-art-box is-art-${pattern}`}>
                    <TicketMasterArtwork pattern={pattern} />
                  </div>

                  <div className="ticket-guest-block">
                    <div className="ticket-field is-guest">
                      <label>GUEST // 致联名访客</label>
                      <strong>{visitorName.trim() || '有缘同行者'}</strong>
                    </div>
                    <div className="ticket-field is-topic">
                      <label>TOPIC // 交汇议题</label>
                      <em className="ticket-topic-val">{topic}</em>
                    </div>
                  </div>

                  <p className="ticket-quote">
                    “平面决定第一眼的心跳，交互决定每一秒的信任。”
                  </p>

                  <div className="ticket-footer-meta">
                    <div>
                      <span>邮箱：{DESIGNER_PROFILE.contact.email}</span>
                      <span>微信：{DESIGNER_PROFILE.contact.wechat}</span>
                      <small>签发：{meta.issuedAt}</small>
                    </div>
                    <div className="ticket-barcode" aria-hidden="true" />
                  </div>

                  {/* 随版面切换专属气质的「龙御印信」朱砂印章 */}
                  <div
                    className={`ticket-seal-stamp is-style-${pattern}`}
                    aria-label="龙御印信朱砂印章"
                  >
                    <span>龙御</span>
                    <span>印信</span>
                  </div>
                </div>
              </article>

              <div className="ticket-pull-badge" aria-hidden="true">
                <Hand size={11} />
                <span>
                  {isTearReady
                    ? '松手即可撕下保存'
                    : dragTear.active
                      ? currentSide === 'left'
                        ? '左侧开口撕开中…'
                        : '右侧开口撕开中…'
                      : '向右下或左下斜拉手撕'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
