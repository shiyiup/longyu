import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Eye, Grid3X3, Shuffle, Volume2, VolumeX } from 'lucide-react';
import { THEME_MODES, ThemeMode } from '../data/designerProfile';
import { soundEngine } from '../engines/soundEngine';

/** 自适应平滑伸缩文字组件：当开关文案长短变化时，实时测量像素宽并平滑过渡 */
const SmoothPaddleLabel: React.FC<{ text: string }> = ({ text }) => {
  const textRef = useRef<HTMLSpanElement | null>(null);
  const [width, setWidth] = useState<number | undefined>(undefined);

  useLayoutEffect(() => {
    if (textRef.current) {
      setWidth(Math.ceil(textRef.current.getBoundingClientRect().width));
    }
  }, [text]);

  useEffect(() => {
    if (!document.fonts?.ready) return;
    void document.fonts.ready.then(() => {
      if (textRef.current) {
        setWidth(Math.ceil(textRef.current.getBoundingClientRect().width));
      }
    });
  }, [text]);

  return (
    <span className="paddle-label-clip" style={width !== undefined ? { width: `${width}px` } : undefined}>
      <span ref={textRef} className="paddle-label-text">
        {text}
      </span>
    </span>
  );
};

interface ControlDeckProps {
  theme: ThemeMode;
  onChangeTheme: (next: ThemeMode) => void;
  cornerRadius: number;
  onChangeCornerRadius: (val: number) => void;
  gridStrength: number;
  onChangeGridStrength: (val: number) => void;
  loupeEnabled: boolean;
  onToggleLoupe: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  /** 当前工作台是否处于“已秩序归位”状态，用于切换“一键秩序归位 / 一键灵感散落”双向把玩 */
  isDeskTidy: boolean;
  onToggleDeskOrder: () => void;
}

/**
 * 底部实体工业操控台
 * 说明：集成风格校准旋钮（四套视觉系统切换）、设计系统韵律推子、职业之眼透视镜开关、机械音效开关与红色“一键秩序归位”实体键。
 */
export const ControlDeck: React.FC<ControlDeckProps> = ({
  theme,
  onChangeTheme,
  cornerRadius,
  onChangeCornerRadius,
  gridStrength,
  onChangeGridStrength,
  loupeEnabled,
  onToggleLoupe,
  soundEnabled,
  onToggleSound,
  isDeskTidy,
  onToggleDeskOrder,
}) => {
  const currentIndex = THEME_MODES.findIndex((item) => item.id === theme);
  const currentMeta = THEME_MODES[currentIndex] ?? THEME_MODES[0];

  /** 点击旋钮本体：顺时针切换下一视觉模态 */
  const handleSpinKnob = () => {
    const nextIdx = (currentIndex + 1) % THEME_MODES.length;
    soundEngine.playDetent(nextIdx);
    onChangeTheme(THEME_MODES[nextIdx].id);
  };

  return (
    <footer className="control-deck" aria-label="精密视觉操控台">
      {/* 区域一：风格校准实体旋钮 */}
      <div className="deck-module deck-knob-module">
        <button
          type="button"
          className="rotary-knob"
          onClick={handleSpinKnob}
          title="点击拧动切换全局视觉系统"
          aria-label={`风格校准旋钮，当前：${currentMeta.name}，点击切换`}
        >
          <span
            className="knob-cap"
            style={{ transform: `rotate(${currentMeta.angle}deg)` }}
          >
            <i className="knob-notch" />
          </span>
        </button>

        <div className="knob-readout">
          <span className="deck-label">风格校准旋钮</span>
          <div className="theme-step-dots">
            {THEME_MODES.map((mode, idx) => (
              <button
                key={mode.id}
                type="button"
                className={`theme-pill ${mode.id === theme ? 'is-active' : ''}`}
                onClick={() => {
                  soundEngine.playDetent(idx);
                  onChangeTheme(mode.id);
                }}
              >
                {mode.code} {mode.name}
              </button>
            ))}
          </div>
          {/* 移动端精简循环切换胶囊：单手点击即刻切换四套主题 */}
          <button
            type="button"
            className="mobile-theme-cycle"
            onClick={handleSpinKnob}
            title="点击切换下一套视觉主题"
          >
            <em>{currentMeta.code}</em>
            <span>{currentMeta.name}</span>
            <small>轻点切换</small>
          </button>
        </div>
      </div>

      {/* 区域二：设计系统实时韵律推子 */}
      <div className="deck-module deck-sliders-module">
        <div className="mini-slider-row">
          <label htmlFor="radius-fader">
            <span>曲率半径</span>
            <em>{cornerRadius}px</em>
          </label>
          <input
            id="radius-fader"
            type="range"
            min={0}
            max={20}
            value={cornerRadius}
            onChange={(e) => {
              const v = Number(e.target.value);
              onChangeCornerRadius(v);
              if (v % 4 === 0) soundEngine.playSliderTick(v / 20);
            }}
          />
        </div>

        <div className="mini-slider-row">
          <label htmlFor="grid-fader">
            <span>网格显影</span>
            <em>{Math.round(gridStrength * 100)}%</em>
          </label>
          <input
            id="grid-fader"
            type="range"
            min={0}
            max={100}
            value={Math.round(gridStrength * 100)}
            onChange={(e) => {
              const v = Number(e.target.value) / 100;
              onChangeGridStrength(v);
              if (Math.round(v * 100) % 15 === 0) soundEngine.playSliderTick(v);
            }}
          />
        </div>
      </div>

      {/* 区域三：光学透视镜与机械音效拨片开关（文案切换时宽度平滑伸缩无突兀跳动） */}
      <div className="deck-module deck-switches-module">
        <button
          type="button"
          className={`toggle-paddle is-desktop-only ${loupeEnabled ? 'is-on' : ''}`}
          onClick={() => {
            soundEngine.playSwitch(!loupeEnabled);
            onToggleLoupe();
          }}
        >
          <Eye size={15} />
          <SmoothPaddleLabel text={loupeEnabled ? '透视镜 · 开' : '职业透视镜'} />
        </button>

        <button
          type="button"
          className={`toggle-paddle is-sound-btn ${soundEnabled ? 'is-on' : ''}`}
          onClick={onToggleSound}
        >
          {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
          <SmoothPaddleLabel text={soundEnabled ? '机械音效 · 开' : '音效静音'} />
        </button>
      </div>

      {/* 区域四：双向把玩实体按钮 —— 一键秩序归位 ↔ 一键灵感散落 */}
      <div className="deck-module deck-action-module">
        <button
          type="button"
          className={`btn-tidy-snap ${isDeskTidy ? 'is-scatter-mode' : ''}`}
          onClick={() => {
            if (isDeskTidy) {
              soundEngine.playScatterWhoosh();
            } else {
              soundEngine.playTidySnap();
            }
            onToggleDeskOrder();
          }}
          title={isDeskTidy ? '把整齐排好的卡匣随机散落回松弛桌面态' : '将所有卡匣一键精准归位成瑞士网格队列'}
        >
          {isDeskTidy ? <Shuffle size={16} /> : <Grid3X3 size={16} />}
          <span>{isDeskTidy ? '一键灵感散落' : '一键秩序归位'}</span>
        </button>
      </div>
    </footer>
  );
};
