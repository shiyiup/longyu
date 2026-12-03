import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { PortalDeckItem } from '../data/designerProfile';
import { soundEngine } from '../engines/soundEngine';
import { InspectOriginRect } from './WorkspaceBoard';

interface ViewportModalProps {
  deck: PortalDeckItem | null;
  originRect: InspectOriginRect | null;
  onClose: () => void;
  children: React.ReactNode;
}

/**
 * 通用精密光学视口弹窗壳体
 * 说明：
 *   1. 承接从物理桌面读卡舱放大的 FLIP 共享位置形变动画与退匣缩回闭环；
 *   2. 展开动画落定后彻底卸除 transform 与 will-change 合成层，确保弹窗内部所有文字与图片以 100% 原生物理像素清晰渲染。
 */
export const ViewportModal: React.FC<ViewportModalProps> = ({
  deck,
  originRect,
  onClose,
  children,
}) => {
  const shellRef = useRef<HTMLDivElement | null>(null);
  const [phase, setPhase] = useState<'entering' | 'open' | 'closing'>('entering');
  const [settled, setSettled] = useState(false);
  const [shellTransform, setShellTransform] = useState<string>('scale(0.84)');

  useEffect(() => {
    if (deck) {
      setPhase('entering');
      setSettled(false);
    }
  }, [deck]);

  /** 根据检视舱卡匣位置计算 FLIP 初始形变，展开落定后彻底卸除合成层以防文字与图片发虚 */
  useLayoutEffect(() => {
    if (!deck || !shellRef.current) return;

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

    let f2 = 0;
    const f1 = window.requestAnimationFrame(() => {
      f2 = window.requestAnimationFrame(() => {
        setPhase('open');
        setShellTransform('translate3d(0, 0, 0) scale(1, 1)');
      });
    });

    const settleTimer = window.setTimeout(() => {
      setSettled(true);
    }, 440);

    return () => {
      window.cancelAnimationFrame(f1);
      if (f2) window.cancelAnimationFrame(f2);
      window.clearTimeout(settleTimer);
    };
  }, [deck, originRect]);

  if (!deck) return null;

  /** 退匣缩小回读卡舱坐标后卸载视口 */
  const handleAnimatedClose = () => {
    if (phase === 'closing') return;
    soundEngine.playSwitch(false);
    setSettled(false);
    setPhase('closing');

    if (originRect && shellRef.current) {
      const shellRect = shellRef.current.getBoundingClientRect();
      const dx = Math.round(originRect.left + originRect.width / 2 - (shellRect.left + shellRect.width / 2));
      const dy = Math.round(originRect.top + originRect.height / 2 - (shellRect.top + shellRect.height / 2));
      const sx = Math.max(0.18, originRect.width / shellRect.width);
      const sy = Math.max(0.18, originRect.height / shellRect.height);
      setShellTransform(`translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`);
    } else {
      setShellTransform('scale(0.78)');
    }

    window.setTimeout(() => {
      onClose();
    }, 260);
  };

  return (
    <div
      className={`inspector-backdrop is-${phase}`}
      role="dialog"
      aria-modal="true"
      aria-label={`光学视口：${deck.title}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) handleAnimatedClose();
      }}
    >
      <div
        ref={shellRef}
        className={`inspector-shell viewport-type-${deck.id} is-${phase} ${settled ? 'is-settled' : 'is-animating'}`}
        style={settled ? undefined : { transform: shellTransform }}
      >
        <div className="inspector-topbar">
          <div className="inspector-id">
            <span
              className="inspector-dot"
              style={{ background: deck.accentHex, boxShadow: `0 0 10px ${deck.accentHex}` }}
            />
            <strong>
              {deck.viewportCode} // {deck.viewportName}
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

        <div className="viewport-body">{children}</div>
      </div>
    </div>
  );
};
