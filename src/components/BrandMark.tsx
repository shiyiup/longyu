import React from 'react';

interface BrandMarkProps {
  size?: number;
  className?: string;
}

/**
 * 龙御（LongYu）专属个人品牌图形标识组件 —— 几何体块负形印（L · Y 龙翼切块）
 * 说明：
 *   - 摒弃细线描边，采用三枚严格按瑞士模数对齐的实心几何体块与等宽负形切缝构成；
 *   - 左下稳固 L 象征平面与界面秩序底盘，右侧折笔与朱砂红斜切飞翼合构 Y 字与昂扬龙翼；
 *   - 自动绑定全局四套主题色令牌，悬停时朱砂飞翼轻微向右上舒展跃动。
 */
export const BrandMark: React.FC<BrandMarkProps> = ({ size = 40, className = '' }) => {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={`brand-mark-svg ${className}`.trim()}
      role="img"
      aria-label="龙御 LongYu 个人品牌图形标识"
    >
      {/* 纯净圆角方印底板 */}
      <rect className="bm-plate" x="2" y="2" width="60" height="60" rx="12" />

      {/* 秩序底座 L 体块 */}
      <path className="bm-block" d="M11 13 H20 V42 H30 V51 H11 Z" />

      {/* 折笔立柱 Y 主体块 */}
      <path className="bm-block" d="M25 13 H34 L44 30 V51 H35 V30 Z" />

      {/* 朱砂专色右上几何飞翼切块 */}
      <path className="bm-wing" d="M44.2 13 H54 L46 27 L41 18.6 Z" />
    </svg>
  );
};
