/**
 * 全局轻量指针坐标追踪器（零 React 状态、单监听器、按帧合并）
 * 说明：替代原先在根组件 <App> 通过 useState 高频更新 pointerPos 的做法，
 *       仅在有订阅者时挂载唯一一个 passive pointermove 监听器，并通过 rAF 合并回调直写 DOM，
 *       彻底消除鼠标移动引发的全站 60~144Hz React 重渲染开销。
 */

export type PointerListener = (x: number, y: number) => void;

let latestX = 640;
let latestY = 360;
let rafId: number | null = null;
let attached = false;
const listeners = new Set<PointerListener>();

function flushPointer() {
  rafId = null;
  listeners.forEach((fn) => fn(latestX, latestY));
}

function handlePointerMove(e: PointerEvent) {
  latestX = e.clientX;
  latestY = e.clientY;
  if (rafId === null) {
    rafId = window.requestAnimationFrame(flushPointer);
  }
}

/** 获取最近一次记录的指针坐标（供透视镜开启首帧瞬时定位） */
export function getLatestPointer(): { x: number; y: number } {
  return { x: latestX, y: latestY };
}

/** 订阅按帧合并的指针坐标流，返回取消订阅函数 */
export function subscribePointer(listener: PointerListener): () => void {
  listeners.add(listener);
  if (!attached && typeof window !== 'undefined') {
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    attached = true;
  }
  listener(latestX, latestY);

  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && attached && typeof window !== 'undefined') {
      window.removeEventListener('pointermove', handlePointerMove);
      attached = false;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }
  };
}
