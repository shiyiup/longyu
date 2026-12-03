/**
 * 横向卡片条点击智能居中平滑滚动工具
 * 说明：
 *   - 点击可视区偏左或偏右的卡片（含可视区最后一张）时，自动平滑回正到容器正中央；
 *   - 已处于中央容差范围内（±14px）则保持不动；
 *   - 首张与末张自动夹逼至 [0, maxScroll]，自然贴边停靠，不会强行拉回中间。
 */
export function smartCenterHorizontalItem(
  container: HTMLElement | null,
  itemEl: HTMLElement | null
): void {
  if (!container || !itemEl) return;

  const maxScroll = Math.max(0, container.scrollWidth - container.clientWidth);
  if (maxScroll <= 0) return;

  const itemCenter = itemEl.offsetLeft + itemEl.offsetWidth / 2;
  const idealScroll = itemCenter - container.clientWidth / 2;
  const targetScroll = Math.max(0, Math.min(maxScroll, idealScroll));

  // 若已在居中位置（或首尾贴边位）的微小容差内，保持静止
  if (Math.abs(targetScroll - container.scrollLeft) < 14) {
    return;
  }

  container.scrollTo({
    left: targetScroll,
    behavior: 'smooth',
  });
}
