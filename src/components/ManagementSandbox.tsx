import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AlertTriangle, CheckCircle2, Compass, RotateCcw, Sparkles } from 'lucide-react';
import {
  DESIGNER_PROFILE,
  MANAGEMENT_AXES,
  MANAGEMENT_PRESETS,
  evaluateManagementState,
} from '../data/designerProfile';
import { soundEngine } from '../engines/soundEngine';

interface ManagementSandboxProps {
  onJumpToPrinter: () => void;
}

const MAX_ENERGY_BUDGET = 276;
const MIN_AXIS = 10;
const MAX_AXIS = 100;

interface PrecisionFaderProps {
  label: string;
  value: number;
  color: string;
  danger: boolean;
  orientation?: 'vertical' | 'horizontal';
  onChange: (nextVal: number) => void;
}

/**
 * 像素级精准对齐精密推子组件（支持桌面端垂直调音台推子 & 移动端横向防抢手势推轨）
 * 说明：刻度线、内凹金属槽与推子帽中心线共享同一套线性坐标（0%~100%），实现零误差严丝合缝对齐。
 */
const PrecisionFader: React.FC<PrecisionFaderProps> = ({
  label,
  value,
  color,
  danger,
  orientation = 'vertical',
  onChange,
}) => {
  const railRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);
  const isHorizontal = orientation === 'horizontal';

  const ratio = Math.max(0, Math.min(1, (value - MIN_AXIS) / (MAX_AXIS - MIN_AXIS)));
  const percent = ratio * 100;

  const updateFromPointer = (clientX: number, clientY: number) => {
    const rail = railRef.current;
    if (!rail) return;
    const rect = rail.getBoundingClientRect();
    const rawRatio = isHorizontal
      ? (clientX - rect.left) / rect.width
      : (rect.bottom - clientY) / rect.height;
    const clamped = Math.max(0, Math.min(1, rawRatio));
    const nextVal = Math.round(MIN_AXIS + clamped * (MAX_AXIS - MIN_AXIS));
    if (nextVal !== value) {
      onChange(nextVal);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    draggingRef.current = true;
    updateFromPointer(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromPointer(e.clientX, e.clientY);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowUp' || e.key === 'ArrowRight') {
      e.preventDefault();
      onChange(Math.min(MAX_AXIS, value + 2));
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') {
      e.preventDefault();
      onChange(Math.max(MIN_AXIS, value - 2));
    }
  };

  const majorTicks = [100, 75, 50, 25, 0];
  const minorTicks = [87.5, 62.5, 37.5, 12.5];

  return (
    <div
      className={`pf-rail-host ${isHorizontal ? 'is-horizontal' : ''} ${danger ? 'is-danger' : ''}`}
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-orientation={orientation}
      aria-valuemin={MIN_AXIS}
      aria-valuemax={MAX_AXIS}
      aria-valuenow={value}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onKeyDown={handleKeyDown}
    >
      {/* 内部有效行程坐标系：所有刻度、滑槽与推子帽共享完全一致的线性边界 */}
      <div className="pf-inner-rail" ref={railRef}>
        {isHorizontal ? (
          <>
            {majorTicks.map((pct) => (
              <span key={`ht-${pct}`} className="pf-tick pf-tick-major pf-top" style={{ left: `${pct}%` }} />
            ))}
            {minorTicks.map((pct) => (
              <span key={`hst-${pct}`} className="pf-tick pf-tick-minor pf-top" style={{ left: `${pct}%` }} />
            ))}
            {majorTicks.map((pct) => (
              <span key={`hb-${pct}`} className="pf-tick pf-tick-major pf-bottom" style={{ left: `${pct}%` }} />
            ))}
            {minorTicks.map((pct) => (
              <span key={`hsb-${pct}`} className="pf-tick pf-tick-minor pf-bottom" style={{ left: `${pct}%` }} />
            ))}

            <div className="pf-groove">
              <div
                className="pf-groove-fill"
                style={{
                  width: `${percent}%`,
                  backgroundColor: danger ? 'var(--accent-red)' : color,
                }}
              />
            </div>

            <div className="pf-cap" style={{ left: `${percent}%` }}>
              <span className="pf-cap-line" style={{ backgroundColor: danger ? '#ff4d3d' : color }} />
            </div>
          </>
        ) : (
          <>
            {majorTicks.map((pct) => (
              <span key={`ml-${pct}`} className="pf-tick pf-tick-major pf-left" style={{ bottom: `${pct}%` }} />
            ))}
            {minorTicks.map((pct) => (
              <span key={`sl-${pct}`} className="pf-tick pf-tick-minor pf-left" style={{ bottom: `${pct}%` }} />
            ))}
            {majorTicks.map((pct) => (
              <span key={`mr-${pct}`} className="pf-tick pf-tick-major pf-right" style={{ bottom: `${pct}%` }} />
            ))}
            {minorTicks.map((pct) => (
              <span key={`sr-${pct}`} className="pf-tick pf-tick-minor pf-right" style={{ bottom: `${pct}%` }} />
            ))}

            <div className="pf-groove">
              <div
                className="pf-groove-fill"
                style={{
                  height: `${percent}%`,
                  backgroundColor: danger ? 'var(--accent-red)' : color,
                }}
              />
            </div>

            <div className="pf-cap" style={{ bottom: `${percent}%` }}>
              <span className="pf-cap-line" style={{ backgroundColor: danger ? '#ff4d3d' : color }} />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

/**
 * 十年带队实录 · 团队管理“不可能三角”平衡沙盘
 * 说明：
 *   1. 采用自研精密垂直推子与四色 LED 预算荷载仪表，彻底解决刻度对齐并可视化资源守恒博弈；
 *   2. 弱化空泛头衔，以真实一线带队沉淀与 AI 时代团队演进经验直接对话访客。
 */
export const ManagementSandbox: React.FC<ManagementSandboxProps> = ({ onJumpToPrinter }) => {
  const [values, setValues] = useState<[number, number, number, number]>([72, 66, 66, 70]);
  const [lastPreset, setLastPreset] = useState<string>('balanced');
  const [isMobileLayout, setIsMobileLayout] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 780 : false,
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 780px)');
    const sync = () => setIsMobileLayout(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const diagnosis = useMemo(() => evaluateManagementState(values), [values]);

  /** 调整单个推子并触发总资源预算物理联动牵制 */
  const handleAxisChange = (index: number, rawValue: number) => {
    const nextVal = Math.max(MIN_AXIS, Math.min(MAX_AXIS, rawValue));
    setLastPreset('custom');

    setValues((prev) => {
      const updated: [number, number, number, number] = [...prev] as [number, number, number, number];
      updated[index] = nextVal;

      const sum = updated.reduce((acc, item) => acc + item, 0);
      if (sum > MAX_ENERGY_BUDGET) {
        const excess = sum - MAX_ENERGY_BUDGET;
        const otherIndices = [0, 1, 2, 3].filter((idx) => idx !== index);
        const otherTotal = otherIndices.reduce((acc, idx) => acc + Math.max(0, updated[idx] - 12), 0);

        if (otherTotal > 0) {
          otherIndices.forEach((idx) => {
            const reducible = Math.max(0, updated[idx] - 12);
            const delta = Math.round((reducible / otherTotal) * excess);
            updated[idx] = Math.max(12, updated[idx] - delta);
          });
        }
      }

      if (updated[3] < 30 && prev[3] >= 30) {
        soundEngine.playAlertBeep();
      } else if (nextVal % 4 === 0) {
        soundEngine.playSliderTick(nextVal / 100);
      }

      return updated;
    });
  };

  const handleApplyPreset = (presetId: string, presetValues: [number, number, number, number]) => {
    soundEngine.playDetent(presetId === 'rush' ? 0 : 2);
    setLastPreset(presetId);
    setValues([...presetValues] as [number, number, number, number]);
    if (presetValues[3] < 30) {
      soundEngine.playAlertBeep();
    }
  };

  // 计算四象限矢量雷达图多边形顶点
  const radarPoints = useMemo(() => {
    const cx = 110;
    const cy = 110;
    const maxR = 82;
    const [craft, speed, system, health] = values;
    const p1 = `${cx},${cy - (craft / 100) * maxR}`;
    const p2 = `${cx + (speed / 100) * maxR},${cy}`;
    const p3 = `${cx},${cy + (system / 100) * maxR}`;
    const p4 = `${cx - (health / 100) * maxR},${cy}`;
    return `${p1} ${p2} ${p3} ${p4}`;
  }, [values]);

  const totalEnergy = values.reduce((a, b) => a + b, 0);
  const loadRatio = Math.min(1, totalEnergy / MAX_ENERGY_BUDGET);
  const remainingEnergy = Math.max(0, MAX_ENERGY_BUDGET - totalEnergy);
  const litSegments = Math.round(loadRatio * 24);
  const loadStatusText =
    loadRatio >= 0.96 ? '满载博弈 · 拉高将牵制他项' : loadRatio >= 0.85 ? '高能稳态区间' : '预算尚有调配裕度';

  return (
    <section className="station-stage management-stage" aria-label="团队管理力学平衡沙盘">
      <div className="station-header-band">
        <div>
          <span className="section-code">STATION 02 // 管理力学博弈仪</span>
          <h2>十年带队实录 · 团队管理“不可能三角”平衡仪</h2>
          <p>
            不靠空洞的职级头衔说话，亲手推拉这四根受总资源守恒约束的精密推杆——感受一线带队实战与 AI 提效背景下真实的取舍艺术。
          </p>
        </div>

        <div className="preset-strip">
          {MANAGEMENT_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              className={`preset-btn ${lastPreset === preset.id ? 'is-active' : ''}`}
              onClick={() => handleApplyPreset(preset.id, preset.values)}
            >
              {preset.name}
            </button>
          ))}
        </div>
      </div>

      <div className="management-grid">
        {/* 左侧：精密四轨调音台推子机箱 + 重新设计的资源预算荷载仪表 */}
        <div className="mixer-chassis">
          {/* 重新设计的高精度“总资源预算荷载”仪表盘 */}
          <div className="budget-telemetry-panel">
            <div className="budget-head-row">
              <div className="budget-title-group">
                <span className="chassis-label">总资源预算荷载</span>
                <span className={`budget-state-pill ${loadRatio >= 0.96 ? 'is-saturated' : ''}`}>
                  {loadStatusText}
                </span>
              </div>
              <div className="budget-digits">
                <strong>{totalEnergy}</strong>
                <span>/ {MAX_ENERGY_BUDGET}</span>
                <em>余量 {remainingEnergy}</em>
              </div>
            </div>

            {/* 四色动态构成比例能量条 */}
            <div className="budget-composition-bar" title="各维度在总预算中的实时配比">
              {MANAGEMENT_AXES.map((axis, idx) => (
                <div
                  key={axis.key}
                  className="budget-comp-seg"
                  style={{
                    width: `${(values[idx] / MAX_ENERGY_BUDGET) * 100}%`,
                    backgroundColor: axis.color,
                  }}
                />
              ))}
            </div>

            {/* 24 格分段式工业 VU LED 荷载刻度条 */}
            <div className="budget-vu-strip" aria-hidden="true">
              {Array.from({ length: 24 }).map((_, idx) => {
                const isLit = idx < litSegments;
                const zone = idx >= 21 ? 'red' : idx >= 16 ? 'amber' : 'green';
                return (
                  <i key={idx} className={`vu-cell zone-${zone} ${isLit ? 'is-lit' : ''}`} />
                );
              })}
            </div>

            <div className="budget-legend-row">
              {MANAGEMENT_AXES.map((axis, idx) => (
                <span key={axis.key} className="budget-legend-item">
                  <i style={{ backgroundColor: axis.color }} />
                  {axis.short} {values[idx]}
                </span>
              ))}
            </div>
          </div>

          {/* 像素级严丝合缝对齐的四轨精密推子组（移动端自动切为横轨防抢滚屏手势） */}
          <div className={`fader-bank ${isMobileLayout ? 'is-horizontal-bank' : ''}`}>
            {MANAGEMENT_AXES.map((axis, idx) => {
              const val = values[idx];
              const isDanger = (idx === 3 && val < 30) || val > 90;

              return (
                <div key={axis.key} className={`fader-channel ${isDanger ? 'is-danger' : ''}`}>
                  <div className="fader-readout">
                    <strong style={{ color: isDanger ? 'var(--accent-red)' : undefined }}>{val}</strong>
                    <span>%</span>
                  </div>

                  <PrecisionFader
                    label={axis.label}
                    value={val}
                    color={axis.color}
                    danger={isDanger}
                    orientation={isMobileLayout ? 'horizontal' : 'vertical'}
                    onChange={(next) => handleAxisChange(idx, next)}
                  />

                  <div className="fader-caption">
                    <strong>{axis.short}</strong>
                    <small>{axis.desc}</small>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="chassis-footer">
            <span>提示：总预算上限为 {MAX_ENERGY_BUDGET} 单位，单维度拉满将实时压缩他项，还原真实资源约束。</span>
            <button
              type="button"
              className="btn-reset-mini"
              onClick={() => handleApplyPreset('balanced', [72, 66, 66, 70])}
            >
              <RotateCcw size={13} /> 恢复黄金配比
            </button>
          </div>
        </div>

        {/* 右侧：工业示波诊断屏 + 雷达天平 + 服务卡片 */}
        <div className="diagnosis-column">
          <div className={`oscilloscope-screen is-${diagnosis.status}`}>
            <div className="screen-status-bar">
              <div className="lamp-cluster">
                <i className={`lamp lamp-green ${diagnosis.status === 'optimal' ? 'is-lit' : ''}`} />
                <i className={`lamp lamp-amber ${diagnosis.status === 'warning' ? 'is-lit' : ''}`} />
                <i className={`lamp lamp-red ${diagnosis.status === 'critical' ? 'is-lit' : ''}`} />
                <span>{diagnosis.badge}</span>
              </div>
              <span className="screen-serial">LONGYU-PRACTICE-OS v10.0</span>
            </div>

            <div className="screen-main-body">
              <div className="screen-radar-box">
                <svg viewBox="0 0 220 220" className="radar-svg" aria-hidden="true">
                  <circle cx="110" cy="110" r="82" fill="none" stroke="rgba(255,255,255,0.14)" />
                  <circle cx="110" cy="110" r="54" fill="none" stroke="rgba(255,255,255,0.12)" strokeDasharray="3 3" />
                  <circle cx="110" cy="110" r="28" fill="none" stroke="rgba(255,255,255,0.1)" />
                  <line x1="110" y1="20" x2="110" y2="200" stroke="rgba(255,255,255,0.16)" />
                  <line x1="20" y1="110" x2="200" y2="110" stroke="rgba(255,255,255,0.16)" />
                  <polygon
                    points={radarPoints}
                    fill="rgba(229, 62, 36, 0.28)"
                    stroke="#FF5B45"
                    strokeWidth="2"
                  />
                  <text x="110" y="15" textAnchor="middle" fill="#D4D2CA" fontSize="10">
                    视觉
                  </text>
                  <text x="206" y="114" textAnchor="middle" fill="#D4D2CA" fontSize="10">
                    速度
                  </text>
                  <text x="110" y="214" textAnchor="middle" fill="#D4D2CA" fontSize="10">
                    规范
                  </text>
                  <text x="14" y="114" textAnchor="middle" fill="#D4D2CA" fontSize="10">
                    生态
                  </text>
                </svg>
              </div>

              <div className="screen-text-box">
                <div className="screen-headline-tag">
                  {diagnosis.status === 'optimal' ? <CheckCircle2 size={15} /> : <AlertTriangle size={15} />}
                  <span>龙御十年一线带队洞察</span>
                </div>
                <h3>“{diagnosis.headline}”</h3>
                <p className="screen-insight">{diagnosis.insight}</p>
                <div className="screen-advice">{diagnosis.advice}</div>
              </div>
            </div>
          </div>

          {/* 商业咨询与团队赋能服务矩阵 */}
          <div className="consult-services-panel">
            <div className="consult-head">
              <strong>
                <Compass size={15} /> 商业咨询与产品共创范围
              </strong>
              <button type="button" className="btn-primary-stamp" onClick={onJumpToPrinter}>
                <Sparkles size={14} /> 预约交流 · 撕取联名票
              </button>
            </div>
            <div className="consult-cards">
              {DESIGNER_PROFILE.services.map((srv, idx) => (
                <div key={srv.title} className="consult-card">
                  <span>0{idx + 1}</span>
                  <h4>{srv.title}</h4>
                  <p>{srv.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
