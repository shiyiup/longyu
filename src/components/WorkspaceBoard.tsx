import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight, Move, RotateCw, Sparkles } from 'lucide-react';
import { DESIGNER_PROFILE, PORTAL_DECKS, PortalDeckItem } from '../data/designerProfile';
import { soundEngine } from '../engines/soundEngine';
import { PortalCoverArt } from './PortalCoverArt';

export interface InspectOriginRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

interface CardState {
  id: PortalDeckItem['id'];
  x: number;
  y: number;
  vx: number;
  vy: number;
  rotate: number;
  zIndex: number;
}

interface WorkspaceBoardProps {
  orderCommand: { type: 'tidy' | 'scatter'; seq: number };
  onDeskDisturbed: () => void;
  activeDeckId: PortalDeckItem['id'] | null;
  onOpenDeck: (deck: PortalDeckItem, originRect: InspectOriginRect) => void;
  onPreloadDeck?: (deckId: PortalDeckItem['id']) => void;
  onPreloadExperience?: () => void;
  onJumpToPrinter: () => void;
  onJumpToManagement: () => void;
  onOpenExperience: () => void;
}

const CARD_WIDTH = 248;
const CARD_HEIGHT = 258;

/**
 * 物理工作台主舞台（多维大类卡匣总入口）
 * 说明：
 *   1. 台面陈列五大核心入口卡匣：作品档案库、AI 实验室、AI 工具 & Skill 开源库、设计与 AI 笔记、商业咨询与方法论；
 *   2. 支持自由拖拽抛甩与一键瑞士网格归位；
 *   3. 拖入光学检视舱或点击「插入视口」后，卡匣先丝滑飞入检视舱正中并机械锁定，随后从槽位无缝放大展开成对应的专属异构视口。
 */
export const WorkspaceBoard: React.FC<WorkspaceBoardProps> = ({
  orderCommand,
  onDeskDisturbed,
  activeDeckId,
  onOpenDeck,
  onPreloadDeck,
  onPreloadExperience,
  onJumpToPrinter,
  onJumpToManagement,
  onOpenExperience,
}) => {
  const boardRef = useRef<HTMLDivElement | null>(null);
  const slotRef = useRef<HTMLDivElement | null>(null);
  const topZRef = useRef(24);
  const animFrameRef = useRef<number | null>(null);
  const dockingTimersRef = useRef<number[]>([]);

  // 记录卡匣进入检视舱前的桌面位姿，以便退匣返回时自然弹回原位
  const savedPoseRef = useRef<{ id: PortalDeckItem['id']; x: number; y: number; rotate: number } | null>(null);

  const [isMobileLayout, setIsMobileLayout] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 780 : false,
  );
  const [badgeFlipped, setBadgeFlipped] = useState(false);
  const [draggingId, setDraggingId] = useState<PortalDeckItem['id'] | null>(null);
  const [slotHovering, setSlotHovering] = useState(false);
  const [slotLocked, setSlotLocked] = useState(false);
  const [flyingCardId, setFlyingCardId] = useState<PortalDeckItem['id'] | null>(null);
  const [isTidying, setIsTidying] = useState(false);
  /** 首屏中轴发牌入场阶段：hidden(未测) -> center(叠于读卡舱正中下方) -> dealing(向两侧下方优雅发牌) -> settled(自由交互态) */
  const [dealStage, setDealStage] = useState<'hidden' | 'center' | 'dealing' | 'settled'>('hidden');

  const [cards, setCards] = useState<CardState[]>(() =>
    PORTAL_DECKS.map((item, idx) => ({
      id: item.id,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      rotate: 0,
      zIndex: 10 + idx,
    }))
  );

  const dragSessionRef = useRef<{
    id: PortalDeckItem['id'];
    offsetX: number;
    offsetY: number;
    lastX: number;
    lastY: number;
    lastTime: number;
    vx: number;
    vy: number;
    startX: number;
    startY: number;
    startRotate: number;
    smoothRotate: number;
    inSlot: boolean;
    boardRect: DOMRect;
    slotRect: DOMRect | null;
  } | null>(null);

  const clearDockingTimers = () => {
    dockingTimersRef.current.forEach((id) => window.clearTimeout(id));
    dockingTimersRef.current = [];
  };

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 780px)');
    const sync = () => setIsMobileLayout(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    return () => clearDockingTimers();
  }, []);

  /** 根据读卡槽真实底边精确计算五张卡匣的初始扇形错落位姿，100% 杜绝遮挡读卡槽及其文字 */
  const computeInitialLayout = () => {
    const board = boardRef.current;
    if (!board) return null;
    const boardRect = board.getBoundingClientRect();
    const slotRect = slotRef.current?.getBoundingClientRect();
    const slotBottom = slotRect ? slotRect.bottom - boardRect.top : 430;
    // 严格保证所有卡片起点在读卡槽底部下方至少 24px 呼吸留白处
    const safeBaseY = Math.round(slotBottom + 24);

    // 5 张卡片呈柔和弧形扇面错落，左右总宽精准对齐三大工位统一的 1320px 版心
    const arcOffsetsY = [6, 22, 16, 26, 8];
    const gap = 20;
    const totalW = Math.min(
      boardRect.width - 68,
      PORTAL_DECKS.length * CARD_WIDTH + (PORTAL_DECKS.length - 1) * gap
    );
    const stepX = PORTAL_DECKS.length > 1 ? (totalW - CARD_WIDTH) / (PORTAL_DECKS.length - 1) : 0;
    const startX = Math.max(34, (boardRect.width - totalW) / 2);

    return PORTAL_DECKS.map((item, idx) => ({
      id: item.id,
      x: Math.round(startX + idx * stepX),
      y: Math.round(safeBaseY + (arcOffsetsY[idx] ?? 12)),
      vx: 0,
      vy: 0,
      rotate: item.initialPose.rotate,
      zIndex: 10 + idx,
    }));
  };

  /** 首屏及切回工作台时：先在首帧前将五张卡匣精准定位于读卡舱正中下方，再向左右下方对称舒展发牌，彻底消除左上角闪现 */
  useLayoutEffect(() => {
    if (isMobileLayout) return;
    const board = boardRef.current;
    const targetCards = computeInitialLayout();
    if (!board || !targetCards) return;

    const boardRect = board.getBoundingClientRect();
    const slotRect = slotRef.current?.getBoundingClientRect();
    const slotBottom = slotRect ? slotRect.bottom - boardRect.top : 430;
    const centerX = Math.round(boardRect.width / 2 - CARD_WIDTH / 2);
    const centerY = Math.round(slotBottom - 10);

    // 1. 首帧绘制前无过渡叠放于正中顶部（读卡舱下方中轴）
    setDealStage('center');
    setCards(
      PORTAL_DECKS.map((item, idx) => ({
        id: item.id,
        x: centerX,
        y: centerY,
        vx: 0,
        vy: 0,
        rotate: (idx - 2) * 1.6,
        zIndex: 10 + idx,
      })),
    );

    let raf2 = 0;
    let settleTimer = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        const freshTargets = computeInitialLayout() ?? targetCards;
        setDealStage('dealing');
        setCards(freshTargets);
        settleTimer = window.setTimeout(() => {
          setDealStage('settled');
        }, 620);
      });
    });

    const handleResize = () => {
      const next = computeInitialLayout();
      if (next) {
        setDealStage('settled');
        setCards(next);
      }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.cancelAnimationFrame(raf1);
      if (raf2) window.cancelAnimationFrame(raf2);
      if (settleTimer) window.clearTimeout(settleTimer);
      window.removeEventListener('resize', handleResize);
    };
  }, [isMobileLayout]);

  /** 视口退匣关闭时，将卡匣从光学检视舱平滑弹回原本桌面位姿（恢复原有自然倾角） */
  useEffect(() => {
    if (activeDeckId !== null) return;
    const saved = savedPoseRef.current;
    if (!saved) return;

    savedPoseRef.current = null;
    setSlotLocked(false);
    setIsTidying(true);
    setCards((prev) =>
      prev.map((item) =>
        item.id === saved.id
          ? { ...item, x: Math.round(saved.x), y: Math.round(saved.y), rotate: saved.rotate, vx: 0, vy: 0 }
          : item
      )
    );
    const t = window.setTimeout(() => {
      setIsTidying(false);
      setFlyingCardId(null);
    }, 520);
    return () => window.clearTimeout(t);
  }, [activeDeckId]);

  /** 响应底部控制台“一键秩序归位 ↔ 一键灵感散落”双向把玩命令 */
  useEffect(() => {
    if (orderCommand.seq === 0) return;
    const board = boardRef.current;
    if (!board) return;
    const rect = board.getBoundingClientRect();
    const slotRect = slotRef.current?.getBoundingClientRect();
    const slotBottom = slotRect ? slotRect.bottom - rect.top : 430;
    const gap = 16;
    const totalW = Math.min(rect.width - 40, PORTAL_DECKS.length * CARD_WIDTH + (PORTAL_DECKS.length - 1) * gap);
    const stepX = PORTAL_DECKS.length > 1 ? (totalW - CARD_WIDTH) / (PORTAL_DECKS.length - 1) : 0;
    const startX = Math.max(18, (rect.width - totalW) / 2);

    setIsTidying(true);

    if (orderCommand.type === 'tidy') {
      const targetY = Math.round(slotBottom + 28);
      setCards((prev) =>
        prev.map((card) => {
          const meta = PORTAL_DECKS.find((p) => p.id === card.id);
          const col = meta ? meta.tidyIndex : 0;
          return {
            ...card,
            x: Math.round(startX + col * stepX),
            y: targetY,
            vx: 0,
            vy: 0,
            rotate: 0,
            zIndex: 10 + col,
          };
        })
      );
    } else {
      // 灵感散落：在读卡槽底边下方安全区内随机生成富有松弛感的倾角、位置微偏与随机叠放次序
      const safeMinY = Math.round(slotBottom + 24);
      const safeMaxY = Math.max(safeMinY + 28, Math.round(rect.height - CARD_HEIGHT - 28));
      const ySpan = Math.min(72, Math.max(24, safeMaxY - safeMinY));
      const maxX = Math.max(24, rect.width - CARD_WIDTH - 20);
      const randomOrder = PORTAL_DECKS.map((_, i) => i).sort(() => Math.random() - 0.5);

      setCards((prev) =>
        prev.map((card, idx) => {
          const meta = PORTAL_DECKS.find((p) => p.id === card.id);
          const col = meta ? meta.tidyIndex : idx;
          const jitterX = (Math.random() - 0.5) * 46;
          const baseX = startX + col * stepX + jitterX;
          const clampedX = Math.round(Math.max(16, Math.min(maxX, baseX)));
          const scatteredY = Math.round(safeMinY + Math.random() * ySpan);
          // 刻意避开 0° 附近，生成自然有角度的倾斜（-10°~-3° 或 +3°~+10°）
          const sign = (idx + Math.round(Math.random())) % 2 === 0 ? -1 : 1;
          const angle = Number((sign * (3 + Math.random() * 7)).toFixed(1));
          return {
            ...card,
            x: clampedX,
            y: scatteredY,
            vx: 0,
            vy: 0,
            rotate: angle,
            zIndex: 10 + (randomOrder[idx] ?? idx),
          };
        })
      );
    }

    const timer = window.setTimeout(() => setIsTidying(false), 620);
    return () => window.clearTimeout(timer);
  }, [orderCommand]);

  /** 物理惯性抛甩与桌沿弹性回弹循环（静止时对齐整数像素，保留自然倾角姿态） */
  useEffect(() => {
    const stepPhysics = () => {
      const board = boardRef.current;
      if (board) {
        const maxX = Math.max(20, board.clientWidth - CARD_WIDTH - 16);
        const maxY = Math.max(20, board.clientHeight - CARD_HEIGHT - 16);

        setCards((prev) => {
          let anyMoving = false;
          const next = prev.map((card) => {
            if (dragSessionRef.current?.id === card.id || flyingCardId === card.id) return card;
            if (Math.abs(card.vx) < 0.14 && Math.abs(card.vy) < 0.14) {
              const rx = Math.round(card.x);
              const ry = Math.round(card.y);
              if (card.vx === 0 && card.vy === 0 && card.x === rx && card.y === ry) {
                return card;
              }
              anyMoving = true;
              return { ...card, x: rx, y: ry, vx: 0, vy: 0 };
            }
            anyMoving = true;
            let nx = card.x + card.vx;
            let ny = card.y + card.vy;
            let nvx = card.vx * 0.9;
            let nvy = card.vy * 0.9;

            if (nx < 14) {
              nx = 14;
              nvx = Math.abs(nvx) * 0.45;
            } else if (nx > maxX) {
              nx = maxX;
              nvx = -Math.abs(nvx) * 0.45;
            }

            if (ny < 14) {
              ny = 14;
              nvy = Math.abs(nvy) * 0.45;
            } else if (ny > maxY) {
              ny = maxY;
              nvy = -Math.abs(nvy) * 0.45;
            }

            return { ...card, x: nx, y: ny, vx: nvx, vy: nvy };
          });
          return anyMoving ? next : prev;
        });
      }
      animFrameRef.current = window.requestAnimationFrame(stepPhysics);
    };

    animFrameRef.current = window.requestAnimationFrame(stepPhysics);
    return () => {
      if (animFrameRef.current) window.cancelAnimationFrame(animFrameRef.current);
    };
  }, [flyingCardId]);

  /** 计算精密检视舱中央的桌面坐标与视口矩形 */
  const getSlotCenterMetrics = (): { deskX: number; deskY: number; viewportRect: InspectOriginRect } | null => {
    const board = boardRef.current;
    const slot = slotRef.current;
    if (!board || !slot) return null;
    const boardRect = board.getBoundingClientRect();
    const slotRect = slot.getBoundingClientRect();

    const centerX = slotRect.left + slotRect.width / 2;
    const centerY = slotRect.top + slotRect.height / 2;

    return {
      deskX: centerX - boardRect.left - CARD_WIDTH / 2,
      deskY: centerY - boardRect.top - CARD_HEIGHT / 2,
      viewportRect: {
        left: centerX - CARD_WIDTH / 2,
        top: centerY - CARD_HEIGHT / 2,
        width: CARD_WIDTH,
        height: CARD_HEIGHT,
      },
    };
  };

  /** 启动两段式物理入槽动画：飞入检视舱摆正锁定 → 从检视舱位置放大展开成对应大类专属视口 */
  const launchDeckIntoSlot = (
    deck: PortalDeckItem,
    mode: 'click' | 'drop',
    fallbackPose?: { x: number; y: number; rotate: number }
  ) => {
    const metrics = getSlotCenterMetrics();
    if (!metrics) {
      onOpenDeck(deck, {
        left: window.innerWidth / 2 - 124,
        top: window.innerHeight / 2 - 124,
        width: 248,
        height: 248,
      });
      return;
    }

    clearDockingTimers();
    const currentCard = cards.find((c) => c.id === deck.id);
    if (fallbackPose) {
      savedPoseRef.current = { id: deck.id, ...fallbackPose };
    } else if (currentCard) {
      savedPoseRef.current = {
        id: deck.id,
        x: currentCard.x,
        y: currentCard.y,
        rotate: currentCard.rotate,
      };
    }

    topZRef.current += 2;
    const nextZ = topZRef.current;
    setFlyingCardId(deck.id);

    if (mode === 'click') {
      soundEngine.playCardTap(true);
    }

    setCards((prev) =>
      prev.map((item) =>
        item.id === deck.id
          ? { ...item, x: metrics.deskX, y: metrics.deskY, rotate: 0, vx: 0, vy: 0, zIndex: nextZ }
          : item
      )
    );

    const arrivalDelay = mode === 'click' ? 400 : 120;
    const expandDelay = mode === 'click' ? 580 : 280;

    const lockTimer = window.setTimeout(() => {
      setSlotLocked(true);
      soundEngine.playSlotLock();
    }, arrivalDelay);

    const openTimer = window.setTimeout(() => {
      const freshMetrics = getSlotCenterMetrics();
      onOpenDeck(deck, freshMetrics ? freshMetrics.viewportRect : metrics.viewportRect);
    }, expandDelay);

    dockingTimersRef.current = [lockTimer, openTimer];
  };

  const isPointInRect = (clientX: number, clientY: number, r: DOMRect | null): boolean => {
    if (!r) return false;
    return clientX >= r.left - 24 && clientX <= r.right + 24 && clientY >= r.top - 24 && clientY <= r.bottom + 24;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>, card: CardState) => {
    if ((e.target as HTMLElement).closest('button')) return;
    if (flyingCardId) return;
    const board = boardRef.current;
    if (!board) return;

    e.currentTarget.setPointerCapture(e.pointerId);
    soundEngine.playCardTap(true);
    setIsTidying(false);
    setDraggingId(card.id);

    const boardRect = board.getBoundingClientRect();
    const slotRect = slotRef.current ? slotRef.current.getBoundingClientRect() : null;
    topZRef.current += 1;
    const nextZ = topZRef.current;

    dragSessionRef.current = {
      id: card.id,
      offsetX: e.clientX - boardRect.left - card.x,
      offsetY: e.clientY - boardRect.top - card.y,
      lastX: e.clientX,
      lastY: e.clientY,
      lastTime: performance.now(),
      vx: 0,
      vy: 0,
      startX: card.x,
      startY: card.y,
      startRotate: card.rotate,
      smoothRotate: card.rotate,
      inSlot: false,
      boardRect,
      slotRect,
    };

    setCards((prev) =>
      prev.map((item) => (item.id === card.id ? { ...item, zIndex: nextZ, vx: 0, vy: 0 } : item))
    );
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const session = dragSessionRef.current;
    if (!session) return;

    const now = performance.now();
    const dt = Math.max(12, now - session.lastTime);
    const dx = e.clientX - session.lastX;
    const dy = e.clientY - session.lastY;

    // 对松手抛甩速度与拖动倾角做指数平滑滤波，彻底消除高频帧间抖动
    const rawVx = Math.max(-22, Math.min(22, (dx / dt) * 16));
    const rawVy = Math.max(-22, Math.min(22, (dy / dt) * 16));
    session.vx = session.vx * 0.6 + rawVx * 0.4;
    session.vy = session.vy * 0.6 + rawVy * 0.4;

    const targetTilt = Math.max(-5.5, Math.min(5.5, dx * 0.22));
    session.smoothRotate = session.smoothRotate * 0.8 + targetTilt * 0.2;

    session.lastX = e.clientX;
    session.lastY = e.clientY;
    session.lastTime = now;

    const nextX = e.clientX - session.boardRect.left - session.offsetX;
    const nextY = e.clientY - session.boardRect.top - session.offsetY;

    const nowInSlot = isPointInRect(e.clientX, e.clientY, session.slotRect);
    if (nowInSlot !== session.inSlot) {
      session.inSlot = nowInSlot;
      setSlotHovering(nowInSlot);
    }

    const nextRotate = Number(session.smoothRotate.toFixed(2));
    setCards((prev) =>
      prev.map((item) =>
        item.id === session.id
          ? {
              ...item,
              x: nextX,
              y: nextY,
              rotate: nextRotate,
            }
          : item
      )
    );
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLElement>) => {
    const session = dragSessionRef.current;
    if (!session) return;

    const inSlot = isPointInRect(e.clientX, e.clientY, session.slotRect);
    const targetDeck = PORTAL_DECKS.find((item) => item.id === session.id);

    dragSessionRef.current = null;
    setDraggingId(null);
    setSlotHovering(false);

    if (inSlot && targetDeck) {
      launchDeckIntoSlot(targetDeck, 'drop', {
        x: session.startX,
        y: session.startY,
        rotate: session.startRotate,
      });
      return;
    }

    soundEngine.playCardTap(false);
    onDeskDisturbed();
    setCards((prev) =>
      prev.map((item) =>
        item.id === session.id ? { ...item, vx: session.vx * 0.85, vy: session.vy * 0.85 } : item
      )
    );
  };

  const handleToggleBadge = () => {
    soundEngine.playSwitch(!badgeFlipped);
    setBadgeFlipped((prev) => !prev);
  };

  /** 移动端轻点卡匣：以卡匣当前视口坐标为起点直接平滑放大展开对应视口 */
  const handleMobileOpenDeck = (deck: PortalDeckItem, el: HTMLElement) => {
    soundEngine.playSlotLock();
    const rect = el.getBoundingClientRect();
    onOpenDeck(deck, {
      left: rect.left,
      top: rect.top,
      width: rect.width,
      height: rect.height,
    });
  };

  const draggingDeck = draggingId ? PORTAL_DECKS.find((d) => d.id === draggingId) : null;

  return (
    <section
      className={`workspace-board ${isMobileLayout ? 'is-mobile-pocket' : ''}`}
      ref={boardRef}
      aria-label="多维大类实体设计工作台"
    >
      <span className="crop-mark crop-tl" aria-hidden="true" />
      <span className="crop-mark crop-tr" aria-hidden="true" />
      <span className="crop-mark crop-bl" aria-hidden="true" />
      <span className="crop-mark crop-br" aria-hidden="true" />

      {/* 顶部大标题与全息工牌 */}
      <div className="desk-hero-layer">
        <div className="desk-hero-copy">
          <div className="hero-kicker">
            <span>ORDER ATELIER // 秩序工坊</span>
            <span>平面视觉 × 界面管理 × AI 氛围编程</span>
          </div>
          <h1 className="hero-title">
            插匣启境，
            <br />
            触摸设计的<em>精密宇宙</em>。
          </h1>
          <p className="hero-desc">{DESIGNER_PROFILE.tagline}</p>

          <div className="hero-quick-actions">
            <button type="button" className="btn-primary-stamp" onClick={onJumpToPrinter}>
              <Sparkles size={15} />
              <span>撕取联名纪念票 · 商务联络</span>
            </button>
            <button type="button" className="btn-outline-tech" onClick={onJumpToManagement}>
              <span>把玩十年管理平衡仪</span>
              <ArrowUpRight size={15} />
            </button>
          </div>
        </div>

        {/* 右上角：可 3D 翻转龙御全息工牌 */}
        <div
          className={`holo-badge-wrap ${badgeFlipped ? 'is-flipped' : ''}`}
          onClick={handleToggleBadge}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') handleToggleBadge();
          }}
          aria-label="点击翻转查看龙御设计师档案背面"
        >
          <div className="holo-badge-inner">
            <div className="holo-face holo-front">
              <div className="badge-lanyard-hole" />
              <div className="badge-head">
                <span className="badge-code">ID // LY-2026</span>
                <span className="badge-flip-hint">
                  <RotateCw size={12} /> 点击翻转
                </span>
              </div>
              <div className="badge-main-name">
                <h2>{DESIGNER_PROFILE.nameZh}</h2>
                <span>{DESIGNER_PROFILE.nameEn}</span>
              </div>
              <p className="badge-role">{DESIGNER_PROFILE.badgeTitle}</p>
              <div className="badge-meta-grid">
                <div>
                  <label>实干积淀</label>
                  <strong>{DESIGNER_PROFILE.yearsLabel}</strong>
                </div>
                <div>
                  <label>前沿形态</label>
                  <strong className="badge-ai-highlight">{DESIGNER_PROFILE.aiPracticeLabel}</strong>
                </div>
              </div>
              <div className="badge-footer-strip">
                <span>作品馆 · AI 实验室 · Skill 开源 · 设计笔记</span>
              </div>
            </div>

            <div className="holo-face holo-back">
              <div className="badge-head">
                <span className="badge-code">MANIFESTO // 创造者宣言</span>
                <span className="badge-flip-hint">
                  <RotateCw size={12} /> 翻回正面
                </span>
              </div>
              <ul className="badge-manifesto-list">
                {DESIGNER_PROFILE.manifesto.map((line, index) => (
                  <li key={index}>
                    <span>0{index + 1}</span>
                    <p>{line}</p>
                  </li>
                ))}
              </ul>
              <div className="badge-services-mini">
                {DESIGNER_PROFILE.services.slice(0, 2).map((srv) => (
                  <span key={srv.title} className="service-chip">
                    {srv.title}
                  </span>
                ))}
                <button
                  type="button"
                  className="badge-archive-link"
                  onClick={(e) => {
                    e.stopPropagation();
                    soundEngine.playDetent(1);
                    onOpenExperience();
                  }}
                >
                  个人经历档案 ↗
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 移动端：掌上卡匣陈列架（流式无重叠，点击直接全屏展开专属视口） */}
      {isMobileLayout ? (
        <>
          <div className="mobile-bay-banner" aria-hidden="true">
            <span className="mobile-bay-dot" />
            <strong>LY-DECK-BAY // 掌上卡匣视口舱</strong>
            <span>轻点任意卡匣开启</span>
          </div>

          <div className="mobile-deck-rack">
            {PORTAL_DECKS.map((deck) => (
              <article
                key={deck.id}
                className="mobile-deck-card"
                role="button"
                tabIndex={0}
                onClick={(e) => handleMobileOpenDeck(deck, e.currentTarget)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleMobileOpenDeck(deck, e.currentTarget);
                  }
                }}
              >
                <div className="cartridge-accent-bar" style={{ backgroundColor: deck.accentHex }} />

                <div className="mobile-deck-top">
                  <span className="mobile-deck-serial">{deck.serial}</span>
                  <span className="mobile-deck-count" style={{ color: deck.accentHex }}>
                    {deck.countTag}
                  </span>
                </div>

                <div className="mobile-deck-content">
                  <div className="mobile-deck-thumb">
                    <PortalCoverArt deckId={deck.id} />
                  </div>
                  <div className="mobile-deck-info">
                    <h3>{deck.title}</h3>
                    <p>{deck.subtitle}</p>
                    <div className="mobile-deck-foot">
                      <div className="mobile-deck-swatches">
                        {deck.swatches.map((hex) => (
                          <span
                            key={hex}
                            className="mini-swatch"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                      <span className="mobile-open-pill">
                        进入视口 <ArrowUpRight size={12} />
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <button
            type="button"
            className="mobile-archive-btn"
            onClick={() => {
              soundEngine.playDetent(1);
              onOpenExperience();
            }}
          >
            <span>ARCHIVE // 2007–2026 展开龙御个人经历特刊</span>
            <ArrowUpRight size={14} />
          </button>
        </>
      ) : (
        <>
          {/* 桌面端：中央精密 CNC 多维视口读卡舱（插入不同大类卡匣展开截然不同的专属视口） */}
          <div
            ref={slotRef}
            className={`optical-bay ${slotHovering ? 'is-armed' : ''} ${draggingId ? 'is-guiding' : ''} ${slotLocked ? 'is-locked' : ''}`}
          >
            <span className="bay-screw screw-tl" aria-hidden="true" />
            <span className="bay-screw screw-tr" aria-hidden="true" />
            <span className="bay-screw screw-bl" aria-hidden="true" />
            <span className="bay-screw screw-br" aria-hidden="true" />

            <div className="bay-telemetry-strip">
              <div className="bay-leds">
                <i className={`bay-led led-standby ${!slotHovering && !slotLocked ? 'is-on' : ''}`} />
                <i className={`bay-led led-armed ${slotHovering ? 'is-on' : ''}`} />
                <i className={`bay-led led-locked ${slotLocked ? 'is-on' : ''}`} />
                <span>
                  {slotLocked
                    ? '正在展开视口'
                    : slotHovering && draggingDeck
                      ? `松手载入【${draggingDeck.title}】`
                      : '光学读卡舱'}
                </span>
              </div>
              <span className="bay-spec">NO.01 — 05</span>
            </div>

            <div className="bay-recessed-well">
              <div className="bay-ruler bay-ruler-top" aria-hidden="true" />
              <div className="bay-ruler bay-ruler-bottom" aria-hidden="true" />

              <div className="bay-reticle" aria-hidden="true">
                <span className="reticle-corner rc-tl" />
                <span className="reticle-corner rc-tr" />
                <span className="reticle-corner rc-bl" />
                <span className="reticle-corner rc-br" />
                <span className="reticle-center-cross" />
              </div>

              <div className="bay-scan-beam" aria-hidden="true" />

              <div className="bay-well-copy">
                <strong>
                  {slotLocked
                    ? '视口载入中…'
                    : slotHovering && draggingDeck
                      ? `松手展开「${draggingDeck.title}」`
                      : '拖入下方卡匣，或点击卡片开启'}
                </strong>
              </div>
            </div>
          </div>

          {/* 桌面五大核心入口实体卡匣 */}
          <div className="draggable-stage">
            {cards.map((card, cardIdx) => {
              const deck = PORTAL_DECKS.find((d) => d.id === card.id);
              if (!deck) return null;
              const isDragging = draggingId === card.id;
              const isFlying = flyingCardId === card.id;
              const isHiddenInModal = activeDeckId === card.id;
              // 从中央第 3 张向两侧对称错峰发牌（中: 0ms，次中: 45ms，外侧: 90ms）
              const dealDelayMs = Math.abs(cardIdx - 2) * 45;

              const cardStyle: React.CSSProperties = {
                left: `${Math.round(card.x)}px`,
                top: `${Math.round(card.y)}px`,
                ['--card-rotate' as string]: `${card.rotate}deg`,
                ...(dealStage === 'dealing' ? { transitionDelay: `${dealDelayMs}ms` } : {}),
                transform: isFlying
                  ? 'rotate(0deg) scale(0.92)'
                  : dealStage === 'center' || dealStage === 'hidden'
                    ? `rotate(${card.rotate}deg) scale(0.88)`
                    : card.rotate !== 0
                      ? `rotate(${card.rotate}deg)`
                      : undefined,
                zIndex: card.zIndex,
              };

              return (
                <article
                  key={card.id}
                  className={`specimen-card deck-cartridge ${dealStage === 'hidden' || dealStage === 'center' ? 'is-deal-origin' : ''} ${dealStage === 'dealing' ? 'is-dealing' : ''} ${isDragging ? 'is-dragging' : ''} ${isTidying ? 'is-tidying' : ''} ${isFlying ? 'is-flying-to-slot' : ''} ${isHiddenInModal ? 'is-expanded-modal' : ''}`}
                  style={cardStyle}
                  onMouseEnter={() => onPreloadDeck?.(card.id)}
                  onPointerDown={(e) => {
                    onPreloadDeck?.(card.id);
                    handlePointerDown(e, card);
                  }}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                >
                  {/* 顶部卡匣专属色彩识别条 */}
                  <div className="cartridge-accent-bar" style={{ backgroundColor: deck.accentHex }} />

                  <div className="specimen-header">
                    <span className="specimen-serial">
                      <Move size={11} />
                      {deck.serial}
                    </span>
                    <button
                      type="button"
                      className="specimen-inspect-btn"
                      onClick={() => launchDeckIntoSlot(deck, 'click')}
                    >
                      插入视口
                    </button>
                  </div>

                  <div className="specimen-poster-frame">
                    <PortalCoverArt deckId={deck.id} />
                  </div>

                  <div className="specimen-body">
                    <h3>{deck.title}</h3>
                    <p className="cartridge-subtitle">{deck.subtitle}</p>
                    <div className="specimen-swatches">
                      {deck.swatches.map((hex) => (
                        <span
                          key={hex}
                          className="mini-swatch"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                      <span className="specimen-metric-tag" style={{ color: deck.accentHex }}>
                        {deck.countTag}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* 不起眼角落的静谧个人经历档案印记 */}
          <button
            type="button"
            className="corner-archive-trigger"
            onMouseEnter={() => onPreloadExperience?.()}
            onFocus={() => onPreloadExperience?.()}
            onClick={() => {
              soundEngine.playDetent(1);
              onOpenExperience();
            }}
            title="查看龙御 2007–2026 个人经历档案"
          >
            <span>ARCHIVE // 2007–2026 个人经历</span>
            <ArrowUpRight size={11} />
          </button>
        </>
      )}
    </section>
  );
};
