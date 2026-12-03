import React from 'react';
import { Compass, Layers, Printer, Sliders } from 'lucide-react';
import { DESIGNER_PROFILE, THEME_MODES, ThemeMode } from '../data/designerProfile';
import { soundEngine } from '../engines/soundEngine';
import { BrandMark } from './BrandMark';

export type StationView = 'desk' | 'management' | 'printer';

interface TopTelemetryBarProps {
  activeStation: StationView;
  onChangeStation: (station: StationView) => void;
  theme: ThemeMode;
  pointerPos: { x: number; y: number };
}

/**
 * 顶部精密仪器遥测状态栏
 * 说明：回归极致纯净的三工位导航（物理工作台总入口 / 管理平衡仪 / 活字印票台），所有知识与作品大类统一收拢进桌面实体卡匣。
 */
export const TopTelemetryBar: React.FC<TopTelemetryBarProps> = ({
  activeStation,
  onChangeStation,
  theme,
  pointerPos,
}) => {
  const currentTheme = THEME_MODES.find((item) => item.id === theme) ?? THEME_MODES[0];

  const handleStationClick = (station: StationView, pitch: number) => {
    if (station === activeStation) return;
    soundEngine.playDetent(pitch);
    onChangeStation(station);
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

      {/* 中央三大纯粹可把玩工位 */}
      <nav className="station-tabs" aria-label="工坊功能工位切换">
        <button
          type="button"
          className={`station-tab ${activeStation === 'desk' ? 'is-active' : ''}`}
          onClick={() => handleStationClick('desk', 0)}
        >
          <Layers size={15} />
          <span>物理工作台</span>
          <em>01</em>
        </button>
        <button
          type="button"
          className={`station-tab ${activeStation === 'management' ? 'is-active' : ''}`}
          onClick={() => handleStationClick('management', 1)}
        >
          <Sliders size={15} />
          <span>管理平衡仪</span>
          <em>02</em>
        </button>
        <button
          type="button"
          className={`station-tab ${activeStation === 'printer' ? 'is-active' : ''}`}
          onClick={() => handleStationClick('printer', 2)}
        >
          <Printer size={15} />
          <span>活字印票台</span>
          <em>03</em>
        </button>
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
          <span className="readout-value">
            X:{String(Math.round(pointerPos.x)).padStart(4, '0')} Y:
            {String(Math.round(pointerPos.y)).padStart(4, '0')}
          </span>
        </div>
      </div>
    </header>
  );
};
