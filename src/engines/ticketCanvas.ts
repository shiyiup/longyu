import { DESIGNER_PROFILE } from '../data/designerProfile';
import { buildAcousticWaveSpec } from './acousticWaveGeometry';
import { buildSwissPosterSpec } from './swissGridGeometry';

const SWISS_POSTER = buildSwissPosterSpec();
const ACOUSTIC_WAVE = buildAcousticWaveSpec();

export interface TicketPayload {
  visitorName: string;
  topic: string;
  pattern: 'grid' | 'wave' | 'bauhaus';
  stamped: boolean;
  serialNo: string;
  issuedAt: string;
}

interface TicketThemePalette {
  backdrop: string;
  paper: string;
  ink: string;
  subInk: string;
  rule: string;
  topicColor: string;
  editionBg: string;
  editionFg: string;
  editionBorder: string;
  editionLabel: string;
  subCode: string;
  quoteColor: string;
  sealColor: string;
  sealRound: boolean;
}

const TICKET_PALETTES: Record<TicketPayload['pattern'], TicketThemePalette> = {
  grid: {
    backdrop: '#E5E0D5',
    paper: '#F7F4EC',
    ink: '#141412',
    subInk: '#6B6860',
    rule: '#8F8B80',
    topicColor: '#1A4BFF',
    editionBg: 'transparent',
    editionFg: '#141412',
    editionBorder: '#141412',
    editionLabel: '秩序典藏',
    subCode: 'EDITION 01 // SWISS GRID',
    quoteColor: '#403E38',
    sealColor: '#E53E24',
    sealRound: false,
  },
  wave: {
    backdrop: '#181424',
    paper: '#0B0A14',
    ink: '#F2F4FC',
    subInk: '#9B99B5',
    rule: 'rgba(168, 107, 255, 0.32)',
    topicColor: '#67C4FF',
    editionBg: 'rgba(142, 123, 255, 0.16)',
    editionFg: '#B5A6FF',
    editionBorder: '#8E7BFF',
    editionLabel: '声景限定',
    subCode: 'EDITION 02 // ACOUSTIC WAVE',
    quoteColor: '#B4B2CC',
    sealColor: '#B874FF',
    sealRound: true,
  },
  bauhaus: {
    backdrop: '#DDD2B4',
    paper: '#F3E9CE',
    ink: '#141412',
    subInk: '#5E5747',
    rule: '#141412',
    topicColor: '#1846C8',
    editionBg: '#141412',
    editionFg: '#E8A817',
    editionBorder: '#141412',
    editionLabel: '构图特展',
    subCode: 'EDITION 03 // BAUHAUS 1923',
    quoteColor: '#363228',
    sealColor: '#DF3622',
    sealRound: false,
  },
};

/**
 * 在离屏画布中绘制一张美术馆收藏级高清联名纪念票（760×1120 PNG），
 * 三套主题（瑞士网格 / 声学波纹 / 包豪斯几何）与屏幕实时预览 100% 视觉同源。
 */
export function downloadTicketImage(payload: TicketPayload): void {
  const width = 760;
  const height = 1140;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const pal = TICKET_PALETTES[payload.pattern];

  // 1. 留白底衬与专属色基热敏票体（上下边缘各挖一排撕开后的半圆齿孔）
  ctx.fillStyle = pal.backdrop;
  ctx.fillRect(0, 0, width, height);

  const paperTop = 18;
  const paperBottom = height - 18;
  ctx.fillStyle = pal.paper;
  ctx.fillRect(10, paperTop, width - 20, paperBottom - paperTop);

  // 包豪斯风格：顶部通栏红黄蓝三原色结构条
  if (payload.pattern === 'bauhaus') {
    const innerW = width - 20;
    ctx.fillStyle = '#1846C8';
    ctx.fillRect(10, paperTop, innerW * 0.42, 16);
    ctx.fillStyle = '#DF3622';
    ctx.fillRect(10 + innerW * 0.42, paperTop, innerW * 0.34, 16);
    ctx.fillStyle = '#E8A817';
    ctx.fillRect(10 + innerW * 0.76, paperTop, innerW * 0.24, 16);
  }

  // 上下半圆撕孔
  for (let x = 36; x <= width - 36; x += 34) {
    ctx.beginPath();
    ctx.arc(x, paperTop, 8.5, 0, Math.PI);
    ctx.fillStyle = pal.backdrop;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(x, paperBottom, 8.5, Math.PI, Math.PI * 2);
    ctx.fillStyle = pal.backdrop;
    ctx.fill();
  }

  // 外框精密细线
  ctx.strokeStyle = payload.pattern === 'wave' ? 'rgba(242,244,248,0.22)' : '#141412';
  ctx.lineWidth = payload.pattern === 'bauhaus' ? 3 : 1.8;
  ctx.strokeRect(36, 54, width - 72, height - 108);

  // 2. 顶部抬头区（三套风格统一左侧色标与基准坐标，与屏幕预览 100% 对齐）
  const headBaseX = 84;
  ctx.fillStyle =
    payload.pattern === 'grid'
      ? '#EE5624'
      : payload.pattern === 'wave'
        ? '#A86BFF'
        : '#EE2B2B';
  ctx.fillRect(68, 80, 6, 76);

  ctx.fillStyle = pal.ink;
  ctx.font = '900 42px "Noto Serif SC", serif';
  ctx.fillText(`${DESIGNER_PROFILE.nameZh} · 秩序工坊`, headBaseX, 118);

  ctx.font = '600 18px "IBM Plex Mono", "Noto Sans SC", "Microsoft YaHei", sans-serif';
  ctx.fillStyle = pal.subInk;
  ctx.fillText(`${pal.subCode} · ${payload.serialNo}`, headBaseX, 154);

  // 右上版本印签
  const badgeW = 114;
  const badgeH = 38;
  const badgeX = width - 68 - badgeW;
  const badgeY = 82;
  if (pal.editionBg !== 'transparent') {
    ctx.fillStyle = pal.editionBg;
    ctx.fillRect(badgeX, badgeY, badgeW, badgeH);
  }
  ctx.strokeStyle = pal.editionBorder;
  ctx.lineWidth = 2;
  ctx.strokeRect(badgeX, badgeY, badgeW, badgeH);
  ctx.fillStyle = pal.editionFg;
  ctx.font = '700 18px "Noto Sans SC", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(pal.editionLabel, badgeX + badgeW / 2, badgeY + badgeH / 2 + 1);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';

  // 抬头发割线
  ctx.save();
  if (payload.pattern !== 'bauhaus') {
    ctx.setLineDash([7, 5]);
  }
  ctx.strokeStyle = pal.rule;
  ctx.lineWidth = payload.pattern === 'bauhaus' ? 2.5 : 1.5;
  ctx.beginPath();
  ctx.moveTo(68, 184);
  ctx.lineTo(width - 68, 184);
  ctx.stroke();
  ctx.restore();

  // 3. 中央满版大师级艺术版画视窗（340:184 黄金比例，624×338 高清满幅）
  const artX = 68;
  const artY = 206;
  const artW = width - 136;
  const artH = 338;
  drawMasterArtwork(ctx, payload.pattern, artX, artY, artW, artH);

  ctx.strokeStyle = payload.pattern === 'wave' ? 'rgba(40,200,255,0.42)' : '#141412';
  ctx.lineWidth = payload.pattern === 'bauhaus' ? 3 : 1.8;
  ctx.strokeRect(artX, artY, artW, artH);

  // 4. 访客联名信息块
  ctx.fillStyle = pal.subInk;
  ctx.font = '600 18px "IBM Plex Mono", "Noto Sans SC", sans-serif';
  ctx.fillText('GUEST // 致联名访客', 68, 598);

  if (payload.pattern === 'bauhaus') {
    ctx.fillStyle = '#EE2B2B';
    ctx.fillRect(68, 614, 8, 54);
  }

  ctx.fillStyle = pal.ink;
  ctx.font = '900 46px "Noto Sans SC", sans-serif';
  ctx.fillText(payload.visitorName || '有缘同行者', payload.pattern === 'bauhaus' ? 90 : 68, 658);

  ctx.fillStyle = pal.subInk;
  ctx.font = '600 18px "IBM Plex Mono", "Noto Sans SC", sans-serif';
  ctx.fillText('TOPIC // 交汇议题', 68, 718);

  if (payload.pattern === 'bauhaus') {
    ctx.font = '700 24px "Noto Sans SC", sans-serif';
    const tw = Math.min(artW - 24, ctx.measureText(payload.topic).width + 28);
    ctx.fillStyle = '#0B66D4';
    ctx.fillRect(68, 734, tw, 44);
    ctx.fillStyle = '#F5EED8';
    ctx.fillText(payload.topic, 82, 764);
  } else {
    ctx.fillStyle = pal.topicColor;
    ctx.font = '700 26px "Noto Sans SC", sans-serif';
    ctx.fillText(payload.topic, 68, 762);
  }

  // 经典引语
  ctx.fillStyle = pal.quoteColor;
  ctx.font = '500 22px "Noto Serif SC", serif';
  ctx.fillText('“平面决定第一眼的心跳，交互决定每一秒的信任。”', 68, 836);

  // 底部虚线
  ctx.save();
  if (payload.pattern !== 'bauhaus') {
    ctx.setLineDash([7, 5]);
  }
  ctx.strokeStyle = pal.rule;
  ctx.lineWidth = payload.pattern === 'bauhaus' ? 2.5 : 1.5;
  ctx.beginPath();
  ctx.moveTo(68, 878);
  ctx.lineTo(width - 68, 878);
  ctx.stroke();
  ctx.restore();

  // 5. 商务坐标与时间戳
  ctx.fillStyle = pal.ink;
  ctx.font = '600 21px "IBM Plex Mono", "Noto Sans SC", "Microsoft YaHei", sans-serif';
  ctx.fillText(`邮箱：${DESIGNER_PROFILE.contact.email}`, 68, 932);
  ctx.fillText(`微信：${DESIGNER_PROFILE.contact.wechat}`, 68, 970);

  ctx.fillStyle = pal.subInk;
  ctx.font = '500 17px "IBM Plex Mono", "Noto Sans SC", "Microsoft YaHei", sans-serif';
  ctx.fillText(`签发时间：${payload.issuedAt} · ${DESIGNER_PROFILE.contact.city}`, 68, 1018);

  // 底部变宽条形码
  let bx = 68;
  for (let i = 0; i < 42; i += 1) {
    const barW = i % 3 === 0 ? 6 : i % 2 === 0 ? 3 : 2;
    ctx.fillStyle = payload.pattern === 'wave' ? 'rgba(242,244,248,0.82)' : '#141412';
    ctx.fillRect(bx, 1038, barW, 24);
    bx += barW + (i % 4 === 0 ? 6 : 3);
  }

  // 6. 随主题匹配的「龙御印信」朱砂印章
  if (payload.stamped) {
    drawSealStamp(ctx, width - 150, 728, pal.sealColor, pal.sealRound, payload.pattern === 'wave');
  }

  const link = document.createElement('a');
  link.download = `龙御秩序工坊-${pal.editionLabel}-${payload.serialNo}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

/** 绘制专属气质朱砂印章（瑞士/包豪斯方印，声学波纹暗底圆形微光印） */
function drawSealStamp(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  color: string,
  isRound: boolean,
  isDarkBg: boolean,
): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.15);

  if (isDarkBg) {
    ctx.shadowColor = 'rgba(255, 77, 54, 0.45)';
    ctx.shadowBlur = 16;
  }

  ctx.strokeStyle = color;
  if (isRound) {
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.arc(0, 0, 58, 0, Math.PI * 2);
    ctx.stroke();

    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(0, 0, 49, 0, Math.PI * 2);
    ctx.stroke();
  } else {
    ctx.lineWidth = 5;
    ctx.strokeRect(-56, -56, 112, 112);
    ctx.lineWidth = 2;
    ctx.strokeRect(-46, -46, 92, 92);
  }

  ctx.fillStyle = color;
  ctx.font = '900 36px "Noto Serif SC", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('龙御', 0, -19);
  ctx.fillText('印信', 0, 23);
  ctx.restore();
}

/** 在指定画布区域绘制三套满版极具设计感的艺术版画（与 SVG 实时预览 100% 视觉同源） */
function drawMasterArtwork(
  ctx: CanvasRenderingContext2D,
  pattern: TicketPayload['pattern'],
  x: number,
  y: number,
  w: number,
  h: number,
): void {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();

  const sx = w / 340;
  const sy = h / 184;

  /** 辅助：绘制圆心 (cx,cy) 半径 r、从 startA 到 endA 的满版扇形 */
  const fillSector = (
    cx: number,
    cy: number,
    r: number,
    startA: number,
    endA: number,
    color: string,
  ) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x + cx * sx, y + cy * sy);
    ctx.arc(x + cx * sx, y + cy * sy, r * sx, startA, endA);
    ctx.closePath();
    ctx.fill();
  };

  if (pattern === 'grid') {
    // 瑞士国际主义射线网格满版海报（与 SVG 预览共享同一几何引擎，100% 像素级同源）
    const { colors, gridTop, cells } = SWISS_POSTER;
    ctx.fillStyle = colors.orange;
    ctx.fillRect(x, y, w, h);

    // 顶部两栏瑞士微排信息
    ctx.fillStyle = colors.ink;
    ctx.font = `700 ${Math.round(5.4 * sy)}px "Helvetica Neue", "Space Grotesk", "Noto Sans SC", sans-serif`;
    ctx.fillText('order atelier studio', x + 10 * sx, y + 10 * sy);
    ctx.fillText('visual & interaction', x + 10 * sx, y + 16.5 * sy);
    ctx.fillText('xiamen · design lab', x + 10 * sx, y + 23 * sy);

    ctx.fillText('edition 01', x + 128 * sx, y + 10 * sy);
    ctx.fillText('swiss ray grid', x + 128 * sx, y + 16.5 * sy);
    ctx.fillText('1974 — 2026', x + 128 * sx, y + 23 * sy);

    // 暖白小写粗体无衬线主标题 + 右侧副标（基线精准悬于网格顶沿上方）
    ctx.fillStyle = colors.cream;
    ctx.font = `800 ${Math.round(29.5 * sy)}px "Helvetica Neue", "Space Grotesk", Arial, sans-serif`;
    ctx.fillText('swiss grid', x + 9 * sx, y + 49.5 * sy);

    ctx.textAlign = 'right';
    ctx.font = `700 ${Math.round(11 * sy)}px "Helvetica Neue", "Space Grotesk", Arial, sans-serif`;
    ctx.fillText('with longyu atelier', x + 331 * sx, y + 49.5 * sy);
    ctx.textAlign = 'left';

    // 主体深午夜黑底板 + 50 个经半平面精确裁剪的朱橙红射线楔形
    ctx.fillStyle = colors.ink;
    ctx.fillRect(x, y + gridTop * sy, w, (184 - gridTop) * sy);

    ctx.fillStyle = colors.orange;
    cells.forEach((cell) => {
      ctx.beginPath();
      cell.points.forEach((pt, idx) => {
        const px = x + pt.x * sx;
        const py = y + pt.y * sy;
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.closePath();
      ctx.fill();
    });
  } else if (pattern === 'wave') {
    // 暗夜黑紫有机声波等高线雕塑（与 SVG 实时预览共享同一几何引擎，100% 像素级同源）
    ctx.fillStyle = '#05050A';
    ctx.fillRect(x, y, w, h);

    // 右上与中下暗绛紫氛围光晕
    const g1 = ctx.createRadialGradient(
      x + w * 0.76,
      y + h * 0.28,
      10,
      x + w * 0.76,
      y + h * 0.28,
      w * 0.58,
    );
    g1.addColorStop(0, 'rgba(51, 18, 74, 0.72)');
    g1.addColorStop(0.55, 'rgba(23, 9, 36, 0.45)');
    g1.addColorStop(1, 'rgba(5, 5, 10, 0)');
    ctx.fillStyle = g1;
    ctx.fillRect(x, y, w, h);

    const g2 = ctx.createRadialGradient(
      x + w * 0.46,
      y + h * 0.86,
      10,
      x + w * 0.46,
      y + h * 0.86,
      w * 0.52,
    );
    g2.addColorStop(0, 'rgba(40, 16, 66, 0.62)');
    g2.addColorStop(1, 'rgba(5, 5, 10, 0)');
    ctx.fillStyle = g2;
    ctx.fillRect(x, y, w, h);

    // 冰蓝 → 电光蓝 → 丁香紫 → 魅紫线性渐变描边
    const lineGrad = ctx.createLinearGradient(
      x + w * 0.12,
      y + h * 0.15,
      x + w * 0.88,
      y + h * 0.85,
    );
    lineGrad.addColorStop(0, '#4BC8FF');
    lineGrad.addColorStop(0.32, '#69A6FF');
    lineGrad.addColorStop(0.68, '#A86BFF');
    lineGrad.addColorStop(1, '#C86CE8');

    ACOUSTIC_WAVE.rings.forEach((ring) => {
      ctx.save();
      ctx.strokeStyle = lineGrad;
      ctx.globalAlpha = ring.opacity;
      ctx.lineWidth = ring.strokeWidth * sx;
      ctx.beginPath();
      ring.points.forEach((pt, idx) => {
        const px = x + pt.x * sx;
        const py = y + pt.y * sy;
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
    });

    // 深邃不规则暗核
    ctx.fillStyle = '#040408';
    ctx.beginPath();
    ACOUSTIC_WAVE.corePoints.forEach((pt, idx) => {
      const px = x + pt.x * sx;
      const py = y + pt.y * sy;
      if (idx === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.closePath();
    ctx.fill();

    // 中层标志性高亮纯白粗轮廓环
    ctx.save();
    ctx.strokeStyle = '#F4F6FC';
    ctx.lineWidth = ACOUSTIC_WAVE.whiteRing.strokeWidth * sx;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.shadowColor = 'rgba(244, 246, 252, 0.55)';
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ACOUSTIC_WAVE.whiteRing.points.forEach((pt, idx) => {
      const px = x + pt.x * sx;
      const py = y + pt.y * sy;
      if (idx === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.closePath();
    ctx.stroke();
    ctx.restore();

    // 冷白轻细排印（左上主标 + 三行短语 + 左下呼应标 + 右上微排）
    ctx.fillStyle = '#F2F5FC';
    ctx.font = `300 ${Math.round(14.2 * sy)}px "Helvetica Neue", "Segoe UI", Arial, sans-serif`;
    ctx.fillText('ACOUSTIC-WAVE', x + 14 * sx, y + 25 * sy);

    ctx.fillStyle = 'rgba(232,238,252,0.72)';
    ctx.font = `300 ${Math.round(7.2 * sy)}px "Helvetica Neue", "Segoe UI", Arial, sans-serif`;
    ctx.fillText('Complex And Diverse', x + 14 * sx, y + 42 * sy);
    ctx.fillText('Sense Of Dissociation', x + 14 * sx, y + 53 * sy);
    ctx.fillText('Swaying', x + 14 * sx, y + 64 * sy);

    ctx.fillStyle = '#EBF0FA';
    ctx.font = `300 ${Math.round(12.2 * sy)}px "Helvetica Neue", "Segoe UI", Arial, sans-serif`;
    ctx.fillText('SOUND-STYLE', x + 14 * sx, y + 169 * sy);

    ctx.textAlign = 'right';
    ctx.fillStyle = 'rgba(220,226,244,0.52)';
    ctx.font = `300 ${Math.round(5.5 * sy)}px "Helvetica Neue", "Segoe UI", Arial, sans-serif`;
    ctx.fillText('LongYu Order Atelier', x + 328 * sx, y + 15 * sy);
    ctx.fillText('Acoustic Morphing Field', x + 328 * sx, y + 23 * sy);
    ctx.fillText('Edition 02 // 44.1 kHz', x + 328 * sx, y + 31 * sy);
    ctx.textAlign = 'left';
  } else {
    // 原创满版 4×2 精密模块化包豪斯几何切割撞色（双跨四象限反色圆 + 平行条纹 + 45°斜切 + 拱门）
    // 底层色块底格
    ctx.fillStyle = '#F5BC1D';
    ctx.fillRect(x, y, 85 * sx, 92 * sy);
    ctx.fillStyle = '#EE2B2B';
    ctx.fillRect(x + 85 * sx, y, 85 * sx, 92 * sy);
    ctx.fillStyle = '#0B66D4';
    ctx.fillRect(x + 170 * sx, y, 85 * sx, 92 * sy);
    ctx.fillStyle = '#F5EED8';
    ctx.fillRect(x + 255 * sx, y, 85 * sx, 92 * sy);

    ctx.fillStyle = '#EE2B2B';
    ctx.fillRect(x, y + 92 * sy, 32 * sx, 92 * sy);
    ctx.fillStyle = '#F5EED8';
    ctx.fillRect(x + 32 * sx, y + 92 * sy, 53 * sx, 92 * sy);
    ctx.fillStyle = '#121210';
    ctx.fillRect(x + 85 * sx, y + 92 * sy, 85 * sx, 92 * sy);
    ctx.fillStyle = '#F5BC1D';
    ctx.fillRect(x + 170 * sx, y + 92 * sy, 85 * sx, 92 * sy);
    ctx.fillStyle = '#0B66D4';
    ctx.fillRect(x + 255 * sx, y + 92 * sy, 85 * sx, 92 * sy);

    // 左上群青 1/4 扇形 + 左中黑拱门
    fillSector(0, 0, 42, 0, Math.PI / 2, '#0B66D4');
    fillSector(0, 92, 32, -Math.PI / 2, 0, '#121210');

    // 第 2 格右上 45° 黑斜切三角
    ctx.fillStyle = '#121210';
    ctx.beginPath();
    ctx.moveTo(x + 122 * sx, y);
    ctx.lineTo(x + 170 * sx, y);
    ctx.lineTo(x + 170 * sx, y + 48 * sy);
    ctx.closePath();
    ctx.fill();

    // 第 3 格上半黑底群青平行横条纹
    ctx.fillStyle = '#121210';
    ctx.fillRect(x + 170 * sx, y, 85 * sx, 44 * sy);
    ctx.fillStyle = '#0B66D4';
    [6, 16, 26, 36].forEach((ry) => {
      ctx.fillRect(x + 170 * sx, y + ry * sy, 85 * sx, 5 * sy);
    });

    // 第 4 格右上红扇形 + 左下黑拱门 + 右下黄斜切
    fillSector(340, 0, 54, Math.PI / 2, Math.PI, '#EE2B2B');
    fillSector(255, 92, 36, -Math.PI / 2, 0, '#121210');
    ctx.fillStyle = '#F5BC1D';
    ctx.beginPath();
    ctx.moveTo(x + 291 * sx, y + 92 * sy);
    ctx.lineTo(x + 340 * sx, y + 46 * sy);
    ctx.lineTo(x + 340 * sx, y + 92 * sy);
    ctx.closePath();
    ctx.fill();

    // 左下第 1 格黑底红竖条纹
    ctx.fillStyle = '#121210';
    ctx.fillRect(x, y + 138 * sy, 44 * sx, 46 * sy);
    ctx.fillStyle = '#EE2B2B';
    [5, 15, 25, 35].forEach((rx) => {
      ctx.fillRect(x + rx * sx, y + 138 * sy, 5 * sx, 46 * sy);
    });

    // 下排第 2 格群青 45° 斜三角
    ctx.fillStyle = '#0B66D4';
    ctx.beginPath();
    ctx.moveTo(x + 85 * sx, y + 134 * sy);
    ctx.lineTo(x + 135 * sx, y + 184 * sy);
    ctx.lineTo(x + 85 * sx, y + 184 * sy);
    ctx.closePath();
    ctx.fill();

    // 下排第 4 格暖白底 + 右下墨黑 1/4 扇形角
    ctx.fillStyle = '#F5EED8';
    ctx.fillRect(x + 296 * sx, y + 92 * sy, 44 * sx, 92 * sy);
    fillSector(340, 184, 44, Math.PI, Math.PI * 1.5, '#121210');

    // 左侧跨四象限反色正圆（圆心 85, 92，半径 40）
    fillSector(85, 92, 40, Math.PI, Math.PI * 1.5, '#F5EED8');
    fillSector(85, 92, 40, -Math.PI / 2, 0, '#121210');
    fillSector(85, 92, 40, Math.PI / 2, Math.PI, '#F5BC1D');
    fillSector(85, 92, 40, 0, Math.PI / 2, '#EE2B2B');

    // 右侧跨四象限反色正圆（圆心 255, 138，半径 36）
    fillSector(255, 138, 36, Math.PI, Math.PI * 1.5, '#0B66D4');
    fillSector(255, 138, 36, -Math.PI / 2, 0, '#F5EED8');
    fillSector(255, 138, 36, Math.PI / 2, Math.PI, '#121210');
    fillSector(255, 138, 36, 0, Math.PI / 2, '#F5BC1D');

    // 第 3 格上沿小双心圆点
    ctx.fillStyle = '#F5EED8';
    ctx.beginPath();
    ctx.arc(x + 212 * sx, y + 68 * sy, 11 * sx, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#121210';
    ctx.beginPath();
    ctx.arc(x + 212 * sx, y + 68 * sy, 5 * sx, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}
