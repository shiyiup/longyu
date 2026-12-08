import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { soundEngine } from '../engines/soundEngine';

export interface LightboxOriginRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

interface ImageLightboxProps {
  src: string | null;
  poster?: string;
  alt: string;
  caption?: string;
  originRect?: LightboxOriginRect | null;
  onClose: () => void;
}

/**
 * 全局级高清看片灯箱（通过 Portal 挂载至 document.body 顶层）
 * 说明：
 *   1. 彻底脱离弹窗内部 transform 与 overflow: hidden 的裁剪束缚，完整无损展示高清全图；
 *   2. 支持“来时路与去时路”共享位置缩放动效：从原预览图位置展开，关闭时优雅缩回原位；
 *   3. 严格分层返回：点击图片外空白区、点关闭按钮或按 ESC 仅退出灯箱返回下层视口弹窗，绝不穿透退回工作台。
 */
export const ImageLightbox: React.FC<ImageLightboxProps> = ({
  src,
  poster,
  alt,
  caption,
  originRect,
  onClose,
}) => {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const [phase, setPhase] = useState<'entering' | 'open' | 'closing'>('entering');
  const [settled, setSettled] = useState(false);
  const [transformStyle, setTransformStyle] = useState('scale(0.86)');

  /** 触发缩回原位置的退场动画，完成后仅关闭灯箱这一层 */
  const handleClose = () => {
    if (phase === 'closing') return;
    soundEngine.playSwitch(false);
    setSettled(false);
    setPhase('closing');

    if (originRect && frameRef.current) {
      const rect = frameRef.current.getBoundingClientRect();
      const dx = originRect.left + originRect.width / 2 - (rect.left + rect.width / 2);
      const dy = originRect.top + originRect.height / 2 - (rect.top + rect.height / 2);
      const sx = Math.max(0.18, originRect.width / Math.max(1, rect.width));
      const sy = Math.max(0.18, originRect.height / Math.max(1, rect.height));
      setTransformStyle(`translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`);
    } else {
      setTransformStyle('scale(0.84)');
    }

    window.setTimeout(() => {
      onClose();
    }, 240);
  };

  // 打开灯箱时置为 entering 并接管最高优先级 ESC 键（确保按一次 ESC 只关闭灯箱，不穿透关闭下层弹窗）
  useEffect(() => {
    if (!src) return;
    setPhase('entering');
    setSettled(false);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopImmediatePropagation();
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [src]);

  // 计算从原图位置丝滑展开的初始 FLIP 矩阵
  useLayoutEffect(() => {
    if (!src || !frameRef.current) return;

    const rect = frameRef.current.getBoundingClientRect();
    if (originRect && rect.width > 0 && rect.height > 0) {
      const dx = originRect.left + originRect.width / 2 - (rect.left + rect.width / 2);
      const dy = originRect.top + originRect.height / 2 - (rect.top + rect.height / 2);
      const sx = Math.max(0.18, originRect.width / rect.width);
      const sy = Math.max(0.18, originRect.height / rect.height);
      setTransformStyle(`translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`);
    } else {
      setTransformStyle('scale(0.84)');
    }

    let f2 = 0;
    const f1 = window.requestAnimationFrame(() => {
      f2 = window.requestAnimationFrame(() => {
        setPhase('open');
        setTransformStyle('translate3d(0, 0, 0) scale(1, 1)');
      });
    });

    const settleTimer = window.setTimeout(() => {
      setSettled(true);
    }, 360);

    return () => {
      window.cancelAnimationFrame(f1);
      if (f2) window.cancelAnimationFrame(f2);
      window.clearTimeout(settleTimer);
    };
  }, [src, originRect]);

  if (!src) return null;

  return createPortal(
    <div
      className={`global-lightbox is-${phase}`}
      role="dialog"
      aria-modal="true"
      aria-label={`高清大图预览：${alt}`}
      onClick={(e) => {
        e.stopPropagation();
        if (e.target === e.currentTarget) {
          handleClose();
        }
      }}
    >
      <div className="global-lightbox-bar" onClick={(e) => e.stopPropagation()}>
        <span className="global-lightbox-caption">{caption || alt}</span>
        <button
          type="button"
          className="global-lightbox-close"
          onClick={handleClose}
          aria-label="关闭大图返回上一层"
        >
          <span>返回</span>
          <X size={16} />
        </button>
      </div>

      <div
        ref={frameRef}
        className={`global-lightbox-stage is-${phase} ${settled ? 'is-settled' : 'is-animating'}`}
        style={settled ? undefined : { transform: transformStyle }}
        onClick={(e) => {
          e.stopPropagation();
          if (e.target === e.currentTarget) {
            handleClose();
          }
        }}
      >
        {/\.(mp4|webm)(\?.*)?$/i.test(src) ? (
          <video
            src={src}
            poster={poster}
            autoPlay
            loop
            muted
            playsInline
            controls
            className="global-lightbox-img"
          />
        ) : (
          <img src={src} alt={alt} className="global-lightbox-img" />
        )}
      </div>

      <p className="global-lightbox-hint" onClick={(e) => e.stopPropagation()}>
        点击空白处或按 ESC 返回上一层视口
      </p>
    </div>,
    document.body
  );
};
