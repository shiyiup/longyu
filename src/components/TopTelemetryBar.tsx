import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Compass, Layers, Printer, Sliders } from 'lucide-react';
import { DESIGNER_PROFILE, THEME_MODES, ThemeMode } from '../data/designerProfile';
import { soundEngine } from '../engines/soundEngine';
import { subscribePointer } from '../utils/pointerTracker';
import { BrandMark } from './BrandMark';

export type StationView = 'desk' | 'management' | 'printer';

interface TopTelemetryBarProps {
  activeStation: StationView;
  onChangeStation: (station: StationView) => void;
  onPreloadStation?: (station: StationView) => void;
  theme: ThemeMode;
}

const STATION_ITEMS: { id: StationView; label: string; code: string; pitch: number }[] = [
  { id: 'desk', label: '物理工作台', code: '01', pitch: 0 },
  { id: 'management', label: '管理平衡仪', code: '02', pitch: 1 },
  { id: 'printer', label: '活字印票台', code: '03', pitch: 2 },
];

/**
 * 顶部精密仪器遥测状态栏
 * 说明：三工位导航内嵌弹性滑动背景指示块，点击切换平滑滑移无硬切；
 *       右侧实时坐标通过 rAF 直写 DOM 文本节点，全程零 React 重渲染。
 */
export const TopTelemetryBar: React.FC<TopTelemetryBarProps> = React.memo(
  ({ activeStation, onChangeStation, onPreloadStation, theme }) => {
    const coordRef = useRef<HTMLSpanElement | null>(null);
    const tabsRef = useRef<HTMLElement | null>(null);
    const tabRefs = useRef<Record<StationView, HTMLButtonElement | null>>({
      desk: null,
      management: null,
      printer: null,
    });
    const hasPositionedRef = useRef(false);

    const [indicator, setIndicator] = useState({
      x: 0,
      y: 0,
      width: 0,
      height: 0,
      ready: false,
      animated: false,
    });

    const currentTheme = THEME_MODES.find((item) => item.id === theme) ?? THEME_MODES[0];

    /** 精确测量当前激活工位按钮的相对坐标与宽高，驱动背景滑块平滑移动 */
    const syncIndicator = useCallback(
      (animate: boolean) => {
        const activeBtn = tabRefs.current[activeStation];
        if (!activeBtn) return;
        const nextX = activeBtn.offsetLeft;
        const nextY = activeBtn.offsetTop;
        const nextW = activeBtn.offsetWidth;
        const nextH = activeBtn.offsetHeight;
        if (nextW === 0 || nextH === 0) return;

        setIndicator({
          x: nextX,
          y: nextY,
          width: nextW,
          height: nextH,
          ready: true,
          animated: animate && hasPositionedRef.current,
        });
        hasPositionedRef.current = true;
      },
      [activeStation],
    );

    useLayoutEffect(() => {
      syncIndicator(true);
    }, [syncIndicator]);

    // 监听窗口与导航条尺寸变化（如桌面 ↔ 移动端切换或字体异步加载完成）实时贴合滑块尺寸
    useEffect(() => {
      const navEl = tabsRef.current;
      if (!navEl) return;

      const handleResize = () => syncIndicator(false);
      const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(handleResize) : null;
      ro?.observe(navEl);
      window.addEventListener('resize', handleResize);

      // 外部字体异步就绪后微调滑块宽度避免轻微偏差
      if (document.fonts?.ready) {
        void document.fonts.ready.then(() => syncIndicator(false));
      }

      return () => {
        ro?.disconnect();
        window.removeEventListener('resize', handleResize);
      };
    }, [syncIndicator]);

    // 仅桌面细指针宽屏下订阅实时坐标并直接更新文本节点，不触发组件重绘
    useEffect(() => {
      if (typeof window === 'undefined') return;
      const mq = window.matchMedia('(max-width: 1080px)');
      let unsubscribe: (() => void) | null = null;

      const syncSubscription = () => {
        if (mq.matches) {
          unsubscribe?.();
          unsubscribe = null;
        } else if (!unsubscribe) {
          unsubscribe = subscribePointer((x, y) => {
            if (coordRef.current) {
              coordRef.current.textContent = `X:${String(Math.round(x)).padStart(4, '0')} Y:${String(Math.round(y)).padStart(4, '0')}`;
            }
          });
        }
      };

      syncSubscription();
      mq.addEventListener('change', syncSubscription);
      return () => {
        mq.removeEventListener('change', syncSubscription);
        unsubscribe?.();
      };
    }, []);

    const handleStationClick = (station: StationView, pitch: number) => {
      if (station === activeStation) return;
      soundEngine.playDetent(pitch);
      onChangeStation(station);
    };

    const renderIcon = (id: StationView) => {
      if (id === 'desk') return <Layers size={15} />;
      if (id === 'management') return <Sliders size={15} />;
      return <Printer size={15} />;
    };

    return (
      <header className="telemetry-bar">
        {/* 左侧设计师品牌铭牌 */}
        <div className="brand-plate">
          <div className="brand-seal" title="龙御 LongYu · 几何连字印">
            <BrandMark size={40} />
          </div>
          <div className="brand-titles">
            <div className="brand-name-row">
              <strong>{DESIGNER_PROFILE.nameZh}</strong>
              <span className="brand-en">{DESIGNER_PROFILE.nameEn}</span>
              <span className="status-pill">
                <i className="status-dot" />
                开放商业咨询
              </span>
            </div>
            <p className="brand-sub">{DESIGNER_PROFILE.badgeTitle}</p>
          </div>
        </div>

        {/* 中央三大纯粹可把玩工位（带平滑弹性滑块指示层 + 悬停静默预加载） */}
        <nav ref={tabsRef} className="station-tabs" aria-label="工坊功能工位切换">
          <span
            className={`station-tab-indicator ${indicator.ready ? 'is-ready' : ''} ${indicator.animated ? 'is-animated' : ''}`}
            style={{
              width: `${indicator.width}px`,
              height: `${indicator.height}px`,
              transform: `translate3d(${indicator.x}px, ${indicator.y}px, 0)`,
            }}
            aria-hidden="true"
          />
          {STATION_ITEMS.map((item) => (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[item.id] = el;
              }}
              type="button"
              className={`station-tab ${activeStation === item.id ? 'is-active' : ''}`}
              onMouseEnter={() => {
                if (item.id !== 'desk') onPreloadStation?.(item.id);
              }}
              onFocus={() => {
                if (item.id !== 'desk') onPreloadStation?.(item.id);
              }}
              onClick={() => handleStationClick(item.id, item.pitch)}
            >
              {renderIcon(item.id)}
              <span>{item.label}</span>
              <em>{item.code}</em>
            </button>
          ))}
        </nav>

        {/* 右侧精密实时坐标与视觉模态指示 */}
        <div className="telemetry-readout">
          <div className="readout-cell">
            <span className="readout-label">视觉模态</span>
            <span className="readout-value">
              {currentTheme.code} · {currentTheme.name}
            </span>
          </div>
          <div className="readout-cell readout-coords">
            <span className="readout-label">
              <Compass size={11} /> 坐标刻度
            </span>
            <span ref={coordRef} className="readout-value">
              X:0640 Y:0360
            </span>
          </div>
        </div>
      </header>
    );
  },
);
