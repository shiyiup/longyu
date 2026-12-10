import React, { useEffect, useRef } from 'react';
import { THEME_MODES, ThemeMode } from '../data/designerProfile';
import { getLatestPointer, subscribePointer } from '../utils/pointerTracker';

interface OpticalLoupeProps {
  active: boolean;
  theme: ThemeMode;
}

/**
 * 职业之眼：可开关的光学网格与四色套印透视镜
 * 说明：仅开启时订阅全局指针流，通过 DOM ref 直接驱动 transform 与坐标读数，全程零 React 重渲染。
 */
export const OpticalLoupe: React.FC<OpticalLoupeProps> = React.memo(({ active, theme }) => {
  const loupeRef = useRef<HTMLDivElement | null>(null);
  const colTagRef = useRef<HTMLSpanElement | null>(null);
  const xyTagRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!active) return;

    const applyPosition = (x: number, y: number) => {
      if (loupeRef.current) {
        loupeRef.current.style.transform = `translate3d(${x - 102}px, ${y - 102}px, 0)`;
      }
      if (colTagRef.current) {
        const gridCol = Math.max(
          1,
          Math.min(12, Math.ceil((x / Math.max(1, window.innerWidth)) * 12)),
        );
        colTagRef.current.textContent = `12栏·第${String(gridCol).padStart(2, '0')}栏`;
      }
      if (xyTagRef.current) {
        xyTagRef.current.textContent = `${Math.round(x)}×${Math.round(y)} · 8PX模数`;
      }
    };

    const initial = getLatestPointer();
    applyPosition(initial.x, initial.y);
    return subscribePointer(applyPosition);
  }, [active]);

  if (!active) return null;

  const themeMeta = THEME_MODES.find((t) => t.id === theme) ?? THEME_MODES[0];
  const initial = getLatestPointer();
  const initialCol = Math.max(
    1,
    Math.min(12, Math.ceil((initial.x / Math.max(1, window.innerWidth)) * 12)),
  );

  return (
    <div
      ref={loupeRef}
      className="optical-loupe"
      style={{
        transform: `translate3d(${initial.x - 102}px, ${initial.y - 102}px, 0)`,
      }}
      aria-hidden="true"
    >
      {/* 四色套印微偏移光环 */}
      <div className="loupe-cmyk-ring" />

      {/* 内部精密 8px 网格与十字准星 */}
      <div className="loupe-lens">
        <div className="loupe-micro-grid" />
        <div className="loupe-cross-h" />
        <div className="loupe-cross-v" />
        <span ref={colTagRef} className="loupe-tag-top">
          12栏·第{String(initialCol).padStart(2, '0')}栏
        </span>
        <span ref={xyTagRef} className="loupe-tag-bottom">
          {Math.round(initial.x)}×{Math.round(initial.y)} · 8PX模数
        </span>
      </div>

      {/* 底部金属铭牌浮标 */}
      <div className="loupe-badge">职业之眼 // {themeMeta.name}</div>
    </div>
  );
});
