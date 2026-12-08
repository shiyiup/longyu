/**
 * 瑞士国际主义射线网格几何引擎（供票面 SVG 预览与 760×1140 PNG 导出共享）
 * 灵感源自 1974 年经典瑞士现代主义射线切割海报：
 *   - 严密的 10 列 × 6 行精密矩形网格，深午夜黑占主基调（~60%），朱橙红占锐利射线楔形（~40%）；
 *   - 每一格内的橙红斜切带由精确半平面算法裁剪，斜边直指偏心视觉黑洞焦点；
 *   - 越靠近焦点楔形越收尖、并在焦心处形成标志性的不对称深黑十字能量通道。
 */

export interface Point2D {
  x: number;
  y: number;
}

export interface SwissRayCell {
  key: string;
  points: Point2D[];
}

export interface SwissPosterSpec {
  /** 画幅总宽高（与三套票面统一为 340 × 184） */
  width: number;
  height: number;
  /** 下方射线网格区域起始纵坐标 */
  gridTop: number;
  /** 经典瑞士丝网印刷三色 */
  colors: {
    orange: string;
    ink: string;
    cream: string;
  };
  /** 全部经半平面裁剪的橙红几何多边形 */
  cells: SwissRayCell[];
}

/**
 * 使用 Sutherland-Hodgman 算法将多边形裁剪到半平面 a*x + b*y + c >= 0 内
 */
function clipPolygonByHalfPlane(
  poly: Point2D[],
  a: number,
  b: number,
  c: number,
): Point2D[] {
  if (poly.length === 0) return [];
  const out: Point2D[] = [];
  const evalFn = (p: Point2D) => a * p.x + b * p.y + c;

  for (let i = 0; i < poly.length; i += 1) {
    const curr = poly[i];
    const prev = poly[(i + poly.length - 1) % poly.length];
    const currVal = evalFn(curr);
    const prevVal = evalFn(prev);
    const currIn = currVal >= -1e-6;
    const prevIn = prevVal >= -1e-6;

    if (currIn !== prevIn) {
      const denom = prevVal - currVal;
      if (Math.abs(denom) > 1e-9) {
        const t = prevVal / denom;
        out.push({
          x: prev.x + t * (curr.x - prev.x),
          y: prev.y + t * (curr.y - prev.y),
        });
      }
    }
    if (currIn) {
      out.push(curr);
    }
  }
  return out;
}

/**
 * 生成满版 340 × 184 瑞士射线网格海报几何数据
 * 上段（0..58）：朱橙红满底 + 瑞士双栏微排 + 暖白跨栏粗体无衬线大标题
 * 下段（58..184）：10 列 × 6 行精密射线切割网格，100% 满铺左右下三边零留白
 */
export function buildSwissPosterSpec(): SwissPosterSpec {
  const width = 340;
  const height = 184;
  const gridTop = 58;
  const gridHeight = height - gridTop;

  const cols = 10;
  const rows = 6;
  const cellW = width / cols;
  const cellH = gridHeight / rows;

  // 偏心视觉汇聚焦点（略偏左下，精准复刻经典瑞士射线海报的非对称黑洞张力）
  const fx = cellW * 4.55;
  const fy = gridTop + cellH * 3.15;

  const cells: SwissRayCell[] = [];

  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const x0 = c * cellW;
      const y0 = gridTop + r * cellH;
      const x1 = x0 + cellW;
      const y1 = y0 + cellH;

      // 格子中心相对焦点的向量
      const mx = (x0 + x1) * 0.5;
      const my = (y0 + y1) * 0.5;
      const vx = mx - fx;
      const vy = my - fy;
      const dist = Math.hypot(vx, vy);

      // 焦点核心留出深黑静默黑洞
      if (dist < 14) continue;

      // 单位射线方向 u（由焦点向外）与法向 n
      const ux = vx / dist;
      const uy = vy / dist;
      const nx = -uy;
      const ny = ux;

      // 纤细锐利的刀锋楔形宽度：黑占 ~60%、橙红占 ~40%，向外适度舒展
      const distNorm = Math.min(1, dist / 170);
      const baseUnit = Math.min(cellW, cellH);
      const halfW = (0.14 + 0.13 * distNorm) * baseUnit;

      // 让每个格子的楔形贴向格子的外角侧偏移，产生类似百叶窗阶梯错列的锋利锯齿切角
      const quadSign = (mx < fx ? 1 : -1) * (my < fy ? -1 : 1);
      const shift = quadSign * 0.24 * baseUnit;

      let poly: Point2D[] = [
        { x: x0, y: y0 },
        { x: x1, y: y0 },
        { x: x1, y: y1 },
        { x: x0, y: y1 },
      ];

      // 两条直指焦点的微发散斜线（taper 决定从外侧向焦心的收尖锐度）
      const taper = 0.26;
      const a1 = nx + taper * ux;
      const b1 = ny + taper * uy;
      const c1 = -(a1 * mx + b1 * my) + halfW - shift;
      poly = clipPolygonByHalfPlane(poly, a1, b1, c1);

      const a2 = -nx + taper * ux;
      const b2 = -ny + taper * uy;
      const c2 = -(a2 * mx + b2 * my) + halfW + shift;
      poly = clipPolygonByHalfPlane(poly, a2, b2, c2);

      // 近焦心区域切出干脆的深黑十字汇聚通道
      if (dist < 44) {
        const c3 = -(ux * fx + uy * fy) - 19;
        poly = clipPolygonByHalfPlane(poly, ux, uy, c3);
      }

      if (poly.length >= 3) {
        cells.push({
          key: `cell-${r}-${c}`,
          points: poly.map((p) => ({
            x: Number(p.x.toFixed(2)),
            y: Number(p.y.toFixed(2)),
          })),
        });
      }
    }
  }

  return {
    width,
    height,
    gridTop,
    colors: {
      orange: '#EE5624',
      ink: '#090B16',
      cream: '#EDE7DA',
    },
    cells,
  };
}
