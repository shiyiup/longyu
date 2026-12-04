import React, { useEffect, useRef, useState } from 'react';
import { Check, Download, Hand, Mail, MessageSquare, Printer, Scissors } from 'lucide-react';
import { COOPERATION_TOPICS, DESIGNER_PROFILE, TICKET_PATTERNS } from '../data/designerProfile';
import { soundEngine } from '../engines/soundEngine';
import { downloadTicketImage } from '../engines/ticketCanvas';

/** 手撕触发撕断的向下有效拉扯距离阈值（像素） */
const TEAR_PULL_THRESHOLD = 72;

interface DragTearState {
  active: boolean;
  dx: number;
  dy: number;
  rotate: number;
  progress: number;
}

const IDLE_DRAG_STATE: DragTearState = {
  active: false,
  dx: 0,
  dy: 0,
  rotate: 0,
  progress: 0,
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
 * 活字热敏纪念票印制机与高端商务联络台
 * 说明：
 *   1. 左侧精简为两键同行（重新印制 / 撕下下载），默认加盖「龙御印信」，底部商务坐标单行直点复制；
 *   2. 右侧票据上下边缘均采用真实透明半圆齿孔镂空：上方与存根底边半圆咬合成一排圆孔，下方为撕断后的半圆齿孔边；
 *   3. 支持「点击按钮」与「按住票面下拉手撕」双路径：小剪刀沿孔洞中轴虚线从左滑至最右完成裁切，随后票体脱落并下载高清 PNG。
 */
export const TicketPrinter: React.FC = () => {
  const [visitorName, setVisitorName] = useState('');
  const [topic, setTopic] = useState<string>(COOPERATION_TOPICS[0]);
  const [pattern, setPattern] = useState<'grid' | 'wave' | 'bauhaus'>('grid');
  const [feedState, setFeedState] = useState<'idle' | 'printing' | 'cutting' | 'tearing'>('idle');
  const [printCount, setPrintCount] = useState(1);
  const [meta, setMeta] = useState(() => buildTicketSerial());
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);
  const [dragTear, setDragTear] = useState<DragTearState>(IDLE_DRAG_STATE);
  const [tearLaunch, setTearLaunch] = useState<{ x: number; y: number; rot: number }>({
    x: 0,
    y: 0,
    rot: 0,
  });

  const timersRef = useRef<number[]>([]);
  const dragSessionRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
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

  /**
   * 统一撕断下载闭环（供「点击下载按钮」与「手撕拖拽到位」共用）
   * - 点击按钮时：先执行小剪刀沿孔洞虚线从左到右滑动裁切，再触发脱落下载与续纸；
   * - 手撕拉满时：小剪刀已在最右端，直接衔接撕飞脱落、下载高清 PNG 并自动续纸。
   */
  const handleTearAndDownload = (options?: {
    skipScissorsSlide?: boolean;
    launch?: { x: number; y: number; rot: number };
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

    const slideDelay = options?.skipScissorsSlide ? 0 : 420;
    setTearLaunch(options?.launch ?? { x: 0, y: 0, rot: 0 });
    setDragTear(IDLE_DRAG_STATE);
    soundEngine.playPaperTear();

    if (!options?.skipScissorsSlide) {
      setFeedState('cutting');
      setStatusNotice('沿齿孔虚线裁开中…');
    } else {
      setFeedState('tearing');
      setStatusNotice('沿齿孔撕断保存中…');
    }

    const tearStartTimer = window.setTimeout(() => {
      if (!options?.skipScissorsSlide) {
        setFeedState('tearing');
      }
    }, slideDelay);

    // 剪刀滑抵最右、票体撕离瞬间导出高清 PNG
    const downloadTimer = window.setTimeout(() => {
      downloadTicketImage(snapshot);
      setStatusNotice('纪念票已撕下保存，正在自动续纸…');
    }, slideDelay + 280);

    // 撕断离场后自动续出一张新编号票纸
    const refeedTimer = window.setTimeout(() => {
      soundEngine.playThermalPrint();
      setMeta(buildTicketSerial());
      setPrintCount((c) => c + 1);
      setTearLaunch({ x: 0, y: 0, rot: 0 });
      setFeedState('printing');
    }, slideDelay + 760);

    const settleTimer = window.setTimeout(() => {
      setFeedState('idle');
      setStatusNotice('新票纸已就绪，可随时定制或手撕收藏');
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

  /** 鼠标按住纪念票开始模拟手撕（触屏端放行手势避免拦截页面上下滚动，点击按钮即可触发同等裁切撕票） */
  const handleTicketPointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if (feedState !== 'idle' || e.button !== 0 || e.pointerType === 'touch') return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragSessionRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      midTicked: false,
      readyTicked: false,
    };
    setDragTear({ active: true, dx: 0, dy: 0, rotate: 0, progress: 0 });
  };

  /** 拖动过程中同步推动顶部小剪刀沿孔洞虚线从左滑向右，并施加真实纸张拉力阻尼 */
  const handleTicketPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const session = dragSessionRef.current;
    if (!session || session.pointerId !== e.pointerId) return;

    const rawDx = e.clientX - session.startX;
    const rawDy = e.clientY - session.startY;
    const positivePull = Math.max(0, rawDy);
    const dampedY =
      positivePull <= TEAR_PULL_THRESHOLD
        ? positivePull * 0.68
        : TEAR_PULL_THRESHOLD * 0.68 + (positivePull - TEAR_PULL_THRESHOLD) * 0.24;
    const dampedX = Math.max(-32, Math.min(40, rawDx * 0.32));
    const progress = Math.min(1, positivePull / TEAR_PULL_THRESHOLD);
    const rotate = Number((-(progress * 3.8) + dampedX * 0.13).toFixed(2));

    if (progress >= 0.45 && !session.midTicked) {
      session.midTicked = true;
      soundEngine.playDetent(0);
    }
    if (progress >= 1 && !session.readyTicked) {
      session.readyTicked = true;
      soundEngine.playDetent(2);
    } else if (progress < 0.88 && session.readyTicked) {
      session.readyTicked = false;
    }

    setDragTear({
      active: true,
      dx: Math.round(dampedX),
      dy: Math.round(dampedY),
      rotate,
      progress,
    });
  };

  /** 松手判定：小剪刀滑抵最右即无缝撕断下载，否则回弹复位 */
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
          rot: dragTear.rotate,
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

  // 小剪刀在孔洞中轴虚线上的水平滑行比例（0 ~ 1）
  const cutRatio =
    feedState === 'cutting' || feedState === 'tearing'
      ? 1
      : dragTear.active
        ? dragTear.progress
        : 0;

  const ticketInlineStyle: React.CSSProperties = dragTear.active
    ? {
        transform: `translate3d(${dragTear.dx}px, ${dragTear.dy}px, 0) rotate(${dragTear.rotate}deg)`,
      }
    : feedState === 'tearing'
      ? ({
          '--tear-start-x': `${tearLaunch.x}px`,
          '--tear-start-y': `${tearLaunch.y}px`,
          '--tear-start-rot': `${tearLaunch.rot}deg`,
        } as React.CSSProperties)
      : {};

  return (
    <section className="station-stage printer-stage" aria-label="活字热敏纪念票印制机">
      <div className="station-header-band">
        <div>
          <span className="section-code">STATION 03 // 活字印票与商务联络</span>
          <h2>亲手印一张联名纪念票，沿半圆齿孔撕下带走</h2>
          <p>
            不必留下冰冷的表单。挑一枚版画底纹，既可一键沿齿孔裁切保存，也可直接按住右侧纪念票向下手撕收藏。
          </p>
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
            <label>选择纪念票版画底纹</label>
            <div className="pattern-grid">
              {TICKET_PATTERNS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`pattern-card ${pattern === item.id ? 'is-active' : ''}`}
                  onClick={() => {
                    soundEngine.playDetent(0);
                    setPattern(item.id);
                  }}
                >
                  <strong>{item.name}</strong>
                  <span>{item.desc}</span>
                </button>
              ))}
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
                  {copiedField === 'email'
                    ? '邮箱已复制'
                    : DESIGNER_PROFILE.contact.email}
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

        {/* 右侧：实体金属热敏出纸机头 + 上下半圆齿孔热敏票与小剪刀虚线滑轨 */}
        <div className="printer-output-stage">
          <div className="printer-head-housing">
            <div className="printer-head-top">
              <div className="printer-head-status">
                <span className={`slot-led ${isBusy || dragTear.active ? 'is-busy' : ''}`} />
                <span>热敏精密出纸口 // NO.{meta.serialNo}</span>
              </div>
              <span className="printer-head-tag">支持按住下拉手撕</span>
            </div>

            {/* 实体深凹出纸狭缝与金属锯齿撕纸刀口 */}
            <div className="printer-paper-slit" aria-hidden="true">
              <div className="printer-tear-blade" />
            </div>
          </div>

          {/* 出纸轨道：存根底边半圆孔 + 中轴撕开虚线小剪刀滑轨 + 票体上下双边半圆孔 */}
          <div className={`ticket-chute ${feedState === 'printing' ? 'is-clip-feed' : ''}`}>
            <div className="ticket-stub-wrap">
              <div
                className={`ticket-stub-top ${dragTear.active || feedState === 'cutting' ? 'is-pulling' : ''} ${isTearReady ? 'is-ready' : ''}`}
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

            {/* 贯穿上下半圆孔正中央的虚线裁切轨道 + 从左向右滑动的小剪刀 */}
            <div
              className={`ticket-cut-rail ${feedState === 'cutting' ? 'is-auto-cutting' : ''} ${dragTear.active ? 'is-manual-cutting' : ''} ${isTearReady ? 'is-ready' : ''} ${feedState === 'printing' ? 'is-hidden' : ''}`}
              aria-hidden="true"
            >
              <span className="cut-rail-dashed" />
              <span
                className="cut-rail-progress"
                style={{ width: `${(cutRatio * 100).toFixed(1)}%` }}
              />
              <span
                className="cut-rail-scissors"
                style={{ left: `${(cutRatio * 100).toFixed(1)}%` }}
              >
                <Scissors size={13} />
              </span>
            </div>

            {/* 阴影外包层：配合 mask-image 让上下半圆齿孔轮廓自然投射立体阴影 */}
            <div
              key={printCount}
              className={`ticket-drop-wrapper is-${feedState} ${dragTear.active ? 'is-hand-pulling' : ''} ${isTearReady ? 'is-tear-ready' : ''}`}
              style={ticketInlineStyle}
              onPointerDown={handleTicketPointerDown}
              onPointerMove={handleTicketPointerMove}
              onPointerUp={(e) => finishTicketDrag(e, false)}
              onPointerCancel={(e) => finishTicketDrag(e, true)}
              title="按住票面向下拉动即可沿半圆齿孔手撕并下载高清纪念票"
            >
              <article className="thermal-ticket">
                <div className="ticket-inner-content">
                  <div className="ticket-head">
                    <div>
                      <h3>{DESIGNER_PROFILE.nameZh} · 秩序工坊</h3>
                      <span>LONGYU ORDER ATELIER // {meta.serialNo}</span>
                    </div>
                    <span className="ticket-edition">特展联名票</span>
                  </div>

                  <div className={`ticket-art-box pattern-${pattern}`}>
                    {pattern === 'grid' && (
                      <div className="art-grid-motif">
                        <span className="motif-circle" />
                        <span className="motif-frame">ORDER</span>
                      </div>
                    )}
                    {pattern === 'wave' && (
                      <div className="art-wave-motif">
                        <span className="wave-ring r1" />
                        <span className="wave-ring r2" />
                        <span className="wave-ring r3" />
                        <span className="wave-block">序</span>
                      </div>
                    )}
                    {pattern === 'bauhaus' && (
                      <div className="art-bauhaus-motif">
                        <span className="bh-tri" />
                        <span className="bh-dot" />
                        <span className="bh-bar">LONGYU // 10+ YEARS</span>
                      </div>
                    )}
                  </div>

                  <div className="ticket-guest-block">
                    <div className="ticket-field">
                      <label>致 联 名 访 客</label>
                      <strong>{visitorName.trim() || '有缘同行者'}</strong>
                    </div>
                    <div className="ticket-field">
                      <label>交 汇 议 题</label>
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

                  {/* 默认始终加盖龙御朱砂印信 */}
                  <div className="ticket-seal-stamp" aria-label="龙御印信朱砂印章">
                    <span>龙御</span>
                    <span>印信</span>
                  </div>
                </div>
              </article>

              {/* 悬停轻盈提示浮标（放在阴影外层避免被半圆 mask 裁切） */}
              <div className="ticket-pull-badge" aria-hidden="true">
                <Hand size={11} />
                <span>{isTearReady ? '松手撕下' : '按住下拉手撕'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
