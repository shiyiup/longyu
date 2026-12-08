/**
 * 声学波纹有机等高线几何引擎（供票面 SVG 实时预览与 760×1140 PNG 导出共享）
 * 设计风格：暗夜黑紫氛围场 × 28 层连续形变（Morphing）有机声波等高线 × 中层纯白粗轮廓锚点环
 * 特点：通过多阶谐波叠加与逐层偏心摇曳漂移，在平面上雕琢出疏密有致、带立体褶皱感的 3D 声波浮雕。
 */

export interface WavePoint {
  x: number;
  y: number;
}

export interface WaveContourRing {
  key: string;
  /** 0..1 由内到外的归一化层级 */
  t: number;
  /** 闭合曲线采样点（96 点高精度平滑） */
  points: WavePoint[];
  /** SVG 闭合路径字符串 */
  d: string;
  /** 描边宽度 */
  strokeWidth: number;
  /** 描边透明度 */
  opacity: number;
}

export interface AcousticWaveSpec {
  width: number;
  height: number;
  /** 全部 28 层渐变有机等高线（由外到内或由内到外） */
  rings: WaveContourRing[];
  /** 标志性中层纯白加粗闭合轮廓环 */
  whiteRing: WaveContourRing;
  /** 最内层深邃不规则暗核路径 */
  corePath: string;
  corePoints: WavePoint[];
}

/** 根据层级 t ∈ [0, 1] 生成一条平滑闭合的有机声波等高线 */
function generateOrganicRing(
  t: number,
  samples: number,
  options?: { extraOffsetX?: number; extraOffsetY?: number; scaleBoost?: number },
): WavePoint[] {
  // 主体视觉中心略偏右，给左侧瑞士冷调排印留出从容呼吸空间
  const baseCx = 204 + (options?.extraOffsetX ?? 0);
  const baseCy = 95 + (options?.extraOffsetY ?? 0);

  // 逐层轻微摇曳漂移（Swaying）：令右下与左下方线条自然聚拢出绸缎般的立体挤压褶皱
  const driftX = Math.sin(t * Math.PI * 1.15) * 9 - t * 6;
  const driftY = Math.pow(t, 1.35) * 8 - Math.sin(t * Math.PI) * 5;
  const cx = baseCx + driftX;
  const cy = baseCy + driftY;

  // 非线性半径扩张：内圈紧凑深邃，外圈舒展饱满且完整悬于 184px 画幅内不截断
  const easeR = 0.1 + 0.9 * Math.pow(t, 0.92);
  const scale = options?.scaleBoost ?? 1;
  const rx = (10 + 78 * easeR) * scale;
  const ry = (12 + 66 * easeR) * scale;

  // 轻微旋转角随层级渐变，营造扭转游离的声波空间感
  const rot = -0.34 + t * 0.28;
  const cosR = Math.cos(rot);
  const sinR = Math.sin(rot);

  // 多阶谐波振幅随层级平滑演化（外层波瓣舒展饱满，内层凝聚紧致）
  const amp2 = 0.13 + 0.08 * Math.sin(t * Math.PI);
  const amp3 = 0.11 + 0.09 * Math.pow(t, 0.8);
  const amp4 = 0.045 + 0.045 * Math.sin(t * Math.PI * 1.3);
  const amp5 = 0.028 * (0.4 + 0.6 * t);

  const ph2 = 0.55 + t * 0.42;
  const ph3 = -0.75 + t * 0.65;
  const ph4 = 1.1 - t * 0.55;
  const ph5 = 0.25 + t * 0.9;

  const pts: WavePoint[] = [];
  for (let i = 0; i < samples; i += 1) {
    const theta = (i / samples) * Math.PI * 2;
    const harmonic =
      1 +
      amp2 * Math.cos(2 * theta + ph2) +
      amp3 * Math.sin(3 * theta + ph3) +
      amp4 * Math.cos(4 * theta + ph4) +
      amp5 * Math.sin(5 * theta + ph5);

    // 局部方向微拉长：塑造参考图那种斜上凸峰与右下垂坠的雕塑剪影
    const lobeBias =
      1 +
      0.14 * Math.exp(-Math.pow(theta - 4.45, 2) / 0.55) * (0.35 + 0.65 * t) +
      0.13 * Math.exp(-Math.pow(theta - 1.15, 2) / 0.48) * Math.pow(t, 1.1);

    const lx = Math.cos(theta) * rx * harmonic * lobeBias;
    const ly = Math.sin(theta) * ry * harmonic * lobeBias;

    const wx = cx + lx * cosR - ly * sinR;
    const wy = cy + lx * sinR + ly * cosR;
    pts.push({
      x: Number(wx.toFixed(2)),
      y: Number(wy.toFixed(2)),
    });
  }

  return pts;
}

/** 将点列转换为闭合 SVG 路径 */
function pointsToSvgPath(points: WavePoint[]): string {
  if (points.length === 0) return '';
  const parts = points.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`);
  parts.push('Z');
  return parts.join(' ');
}

/** 生成 340 × 184 满版声学波纹有机等高线几何数据 */
export function buildAcousticWaveSpec(): AcousticWaveSpec {
  const width = 340;
  const height = 184;
  const totalRings = 28;
  const samples = 96;

  const rings: WaveContourRing[] = [];
  for (let i = 0; i < totalRings; i += 1) {
    const t = i / (totalRings - 1);
    const points = generateOrganicRing(t, samples);
    rings.push({
      key: `wave-ring-${i}`,
      t,
      points,
      d: pointsToSvgPath(points),
      // 内圈纤细精致，越往外越清晰舒展
      strokeWidth: Number((0.62 + 0.68 * Math.pow(t, 0.9)).toFixed(2)),
      opacity: Number((0.46 + 0.52 * Math.pow(t, 0.72)).toFixed(2)),
    });
  }

  // 标志性中层纯白加粗闭合轮廓环（呼应参考图正中偏上跃出的高反差白色轮廓线）
  const whitePts = generateOrganicRing(0.39, samples, {
    extraOffsetX: -2,
    extraOffsetY: -3,
    scaleBoost: 1.02,
  });
  const whiteRing: WaveContourRing = {
    key: 'wave-white-accent',
    t: 0.39,
    points: whitePts,
    d: pointsToSvgPath(whitePts),
    strokeWidth: 4.1,
    opacity: 0.98,
  };

  // 最内层不规则黑核空腔
  const corePoints = generateOrganicRing(0.02, 48, { scaleBoost: 0.84 });
  const corePath = pointsToSvgPath(corePoints);

  return {
    width,
    height,
    rings,
    whiteRing,
    corePath,
    corePoints,
  };
}
