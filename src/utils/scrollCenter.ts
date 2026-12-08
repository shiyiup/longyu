/**
 * 横向卡片条点击智能居中平滑滚动工具
 * 说明：
 *   - 采用 getBoundingClientRect 真实视口坐标差值计算，杜绝 offsetLeft 定位基准偏差；
 *   - 点击首张直接完整复位至 0，点击末张直接滚满至 maxScroll（不跳过容差），100% 避免最后一张被边缘裁剪；
 *   - 点击中间偏左或偏右卡片时自动平滑回正至容器中央，已在中央 ±14px 容差内则保持静止。
 */
export function smartCenterHorizontalItem(
  container: HTMLElement | null,
  itemEl: HTMLElement | null
): void {
  if (!container || !itemEl) return;

  const maxScroll = Math.max(0, container.scrollWidth - container.clientWidth);
  if (maxScroll <= 0) return;

  const isFirst = !itemEl.previousElementSibling;
  const isLast = !itemEl.nextElementSibling;

  let targetScroll: number;
  if (isFirst) {
    targetScroll = 0;
  } else if (isLast) {
    targetScroll = maxScroll;
  } else {
    const containerRect = container.getBoundingClientRect();
    const itemRect = itemEl.getBoundingClientRect();
    const itemLeftInScroll = itemRect.left - containerRect.left + container.scrollLeft;
    const itemCenter = itemLeftInScroll + itemRect.width / 2;
    const idealScroll = itemCenter - container.clientWidth / 2;
    targetScroll = Math.max(0, Math.min(maxScroll, idealScroll));

    // 中间卡片已在居中微小容差内时保持静止，避免轻微晃动
    if (Math.abs(targetScroll - container.scrollLeft) < 14) {
      return;
    }
  }

  container.scrollTo({
    left: targetScroll,
    behavior: 'smooth',
  });
}
