import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { PortalDeckItem } from '../data/designerProfile';
import { soundEngine } from '../engines/soundEngine';
import { useBodyScrollLock } from '../utils/useBodyScrollLock';
import { InspectOriginRect } from './WorkspaceBoard';

interface ViewportModalProps {
  deck: PortalDeckItem | null;
  originRect: InspectOriginRect | null;
  onClose: () => void;
  children: React.ReactNode;
}

/** 移动端手指下拉关闭抽屉的有效触发距离阈值（像素） */
const SHEET_DISMISS_THRESHOLD = 92;

/**
 * 通用精密光学视口弹窗壳体
 * 说明：
 *   1. 桌面端承接从物理桌面读卡舱放大的 FLIP 共享位置形变动画与退匣缩回闭环；
 *   2. 移动端（<= 780px）自动切换为原生底部弹出抽屉（Bottom Sheet），支持顶部栏手指下拉跟手关闭；
 *   3. 展开动画落定后彻底卸除 transform 与 will-change 合成层，确保文字与图片 100% 原生清晰。
 */
export const ViewportModal: React.FC<ViewportModalProps> = ({
  deck,
  originRect,
  onClose,
  children,
}) => {
  const shellRef = useRef<HTMLDivElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const dragRef = useRef<{ pointerId: number; startY: number } | null>(null);

  const [isMobileSheet, setIsMobileSheet] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 780 : false,
  );
  const [phase, setPhase] = useState<'entering' | 'open' | 'closing'>('entering');
  const [settled, setSettled] = useState(false);
  const [shellTransform, setShellTransform] = useState<string>('scale(0.84)');
  const [dragOffsetY, setDragOffsetY] = useState<number>(0);
  const [isDraggingSheet, setIsDraggingSheet] = useState<boolean>(false);

  // 光学视口打开期间同样锁定背景页面滚动，杜绝滚动穿透
  useBodyScrollLock(Boolean(deck));

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 780px)');
    const sync = () => setIsMobileSheet(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (deck) {
      setPhase('entering');
      setSettled(false);
      setDragOffsetY(0);
      setIsDraggingSheet(false);
    }
  }, [deck]);

  /** 桌面端执行 FLIP 共享位置形变，移动端执行从底部平滑向上升起的原生抽屉动效 */
  useLayoutEffect(() => {
    if (!deck || !shellRef.current) return;

    if (isMobileSheet) {
      setShellTransform('translate3d(0, 100%, 0)');
    } else {
      const shellRect = shellRef.current.getBoundingClientRect();
      if (originRect && shellRect.width > 0 && shellRect.height > 0) {
        const originCx = originRect.left + originRect.width / 2;
        const originCy = originRect.top + originRect.height / 2;
        const targetCx = shellRect.left + shellRect.width / 2;
        const targetCy = shellRect.top + shellRect.height / 2;
        const dx = Math.round(originCx - targetCx);
        const dy = Math.round(originCy - targetCy);
        const sx = Math.max(0.18, originRect.width / shellRect.width);
        const sy = Math.max(0.18, originRect.height / shellRect.height);

        setShellTransform(`translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`);
      } else {
        setShellTransform('translate3d(0, 32px, 0) scale(0.72)');
      }
    }

    let f2 = 0;
    const f1 = window.requestAnimationFrame(() => {
      f2 = window.requestAnimationFrame(() => {
        setPhase('open');
        setShellTransform('translate3d(0, 0, 0)');
      });
    });

    const settleTimer = window.setTimeout(() => {
      setSettled(true);
    }, isMobileSheet ? 380 : 440);

    return () => {
      window.cancelAnimationFrame(f1);
      if (f2) window.cancelAnimationFrame(f2);
      window.clearTimeout(settleTimer);
    };
  }, [deck, originRect, isMobileSheet]);

  if (!deck) return null;

  /** 退匣关闭：移动端顺滑滑回底部，桌面端缩回读卡舱坐标 */
  const handleAnimatedClose = () => {
    if (phase === 'closing') return;
    soundEngine.playSwitch(false);
    setSettled(false);
    setIsDraggingSheet(false);
    setDragOffsetY(0);
    setPhase('closing');

    if (isMobileSheet) {
      setShellTransform('translate3d(0, 100%, 0)');
    } else if (originRect && shellRef.current) {
      const shellRect = shellRef.current.getBoundingClientRect();
      const dx = Math.round(
        originRect.left + originRect.width / 2 - (shellRect.left + shellRect.width / 2),
      );
      const dy = Math.round(
        originRect.top + originRect.height / 2 - (shellRect.top + shellRect.height / 2),
      );
      const sx = Math.max(0.18, originRect.width / shellRect.width);
      const sy = Math.max(0.18, originRect.height / shellRect.height);
      setShellTransform(`translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`);
    } else {
      setShellTransform('scale(0.78)');
    }

    closeTimerRef.current = window.setTimeout(() => {
      onClose();
    }, isMobileSheet ? 280 : 260);
  };

  /** 移动端顶部拖拽栏按下：开启手指下拉跟手交互 */
  const handleSheetPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isMobileSheet || phase === 'closing') return;
    if ((e.target as HTMLElement).closest('button')) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { pointerId: e.pointerId, startY: e.clientY };
    setSettled(false);
    setIsDraggingSheet(true);
  };

  const handleSheetPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    const dy = Math.max(0, e.clientY - drag.startY);
    setDragOffsetY(Math.round(dy));
  };

  const finishSheetDrag = (e: React.PointerEvent<HTMLDivElement>, cancelled = false) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    dragRef.current = null;
    setIsDraggingSheet(false);

    if (!cancelled && dragOffsetY >= SHEET_DISMISS_THRESHOLD) {
      handleAnimatedClose();
    } else {
      setDragOffsetY(0);
      setShellTransform('translate3d(0, 0, 0)');
      window.setTimeout(() => {
        setSettled(true);
      }, 240);
    }
  };

  const computedInlineStyle: React.CSSProperties | undefined = isDraggingSheet
    ? { transform: `translate3d(0, ${dragOffsetY}px, 0)` }
    : settled
      ? undefined
      : { transform: shellTransform };

  return (
    <div
      className={`inspector-backdrop is-${phase} ${isMobileSheet ? 'is-bottom-sheet' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label={`光学视口：${deck.title}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) handleAnimatedClose();
      }}
    >
      <div
        ref={shellRef}
        className={`inspector-shell viewport-type-${deck.id} is-${phase} ${isMobileSheet ? 'is-bottom-sheet' : ''} ${isDraggingSheet ? 'is-sheet-dragging' : ''} ${settled && !isDraggingSheet ? 'is-settled' : 'is-animating'}`}
        style={computedInlineStyle}
      >
        <div
          className="inspector-topbar"
          onPointerDown={handleSheetPointerDown}
          onPointerMove={handleSheetPointerMove}
          onPointerUp={(e) => finishSheetDrag(e, false)}
          onPointerCancel={(e) => finishSheetDrag(e, true)}
        >
          {/* 移动端专属顶部拖拽手势滑条（提示可下拉关闭抽屉） */}
          {isMobileSheet && (
            <div className="sheet-grab-bar" aria-hidden="true">
              <span />
            </div>
          )}

          <div className="inspector-topbar-row">
            <div className="inspector-id">
              <span
                className="inspector-dot"
                style={{ background: deck.accentHex, boxShadow: `0 0 10px ${deck.accentHex}` }}
              />
              <strong>
                {isMobileSheet ? deck.title : `${deck.viewportCode} // ${deck.viewportName}`}
              </strong>
              <span className="inspector-serial-chip">{deck.serial}</span>
            </div>

            <button
              type="button"
              className="inspector-close"
              onClick={handleAnimatedClose}
              aria-label="退匣关闭当前视口"
            >
              <span>退匣</span>
              <X size={15} />
            </button>
          </div>
        </div>

        <div className="viewport-body">{children}</div>
      </div>
    </div>
  );
};
