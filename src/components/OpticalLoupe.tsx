import React from 'react';
import { THEME_MODES, ThemeMode } from '../data/designerProfile';

interface OpticalLoupeProps {
  active: boolean;
  pos: { x: number; y: number };
  theme: ThemeMode;
}

/**
 * 职业之眼：可开关的光学网格与四色套印透视镜
 * 说明：开启后跟随指针浮现，镜片内实时显现 8px 模数微网格、印刷套准十字线、青品黄黑套色边缘折射与实时像素坐标。
 */
export const OpticalLoupe: React.FC<OpticalLoupeProps> = ({ active, pos, theme }) => {
  if (!active) return null;

  const themeMeta = THEME_MODES.find((t) => t.id === theme) ?? THEME_MODES[0];
  const gridCol = Math.max(1, Math.min(12, Math.ceil((pos.x / Math.max(1, window.innerWidth)) * 12)));

  return (
    <div
      className="optical-loupe"
      style={{
        transform: `translate3d(${pos.x - 102}px, ${pos.y - 102}px, 0)`,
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
        <span className="loupe-tag-top">12栏·第{String(gridCol).padStart(2, '0')}栏</span>
        <span className="loupe-tag-bottom">
          {Math.round(pos.x)}×{Math.round(pos.y)} · 8PX模数
        </span>
      </div>

      {/* 底部金属铭牌浮标 */}
      <div className="loupe-badge">
        职业之眼 // {themeMeta.name}
      </div>
    </div>
  );
};
