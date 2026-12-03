import React, { useRef, useState } from 'react';
import { Check, Copy, Expand } from 'lucide-react';
import { PROJECT_CASES } from '../../data/designerProfile';
import { soundEngine } from '../../engines/soundEngine';
import { smartCenterHorizontalItem } from '../../utils/scrollCenter';
import { ImageLightbox, LightboxOriginRect } from '../ImageLightbox';

interface PortfolioViewportProps {
  onJumpToPrinter: () => void;
}

/**
 * 视口 01：作品档案库（10 个跨行业真实代表作 × 点击智能居中单行条 × 纯净高清画廊）
 * 说明：
 *   - 去掉冗余左右按钮与滚动条，仅需点击任意作品卡即智能平滑居中；首尾卡片自然贴边停靠；
 *   - 点击预览图通过全局 Portal 灯箱完整无裁剪放大，点击空白或返回先退回本视口弹窗，层级清晰。
 */
export const PortfolioViewport: React.FC<PortfolioViewportProps> = ({ onJumpToPrinter }) => {
  const stripRef = useRef<HTMLDivElement | null>(null);
  const stageImgRef = useRef<HTMLImageElement | null>(null);

  const [activeId, setActiveId] = useState(PROJECT_CASES[0].id);
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [slideDir, setSlideDir] = useState<'next' | 'prev'>('next');
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<{ src: string; origin: LightboxOriginRect | null } | null>(null);

  const project = PROJECT_CASES.find((item) => item.id === activeId) ?? PROJECT_CASES[0];
  const currentImgSrc = project.gallery[activeImgIdx] ?? project.gallery[0];

  const handleSelectCase = (id: string, idx: number, el: HTMLButtonElement) => {
    soundEngine.playDetent(idx % 3);
    smartCenterHorizontalItem(stripRef.current, el);
    if (id !== activeId) {
      const prevIdx = PROJECT_CASES.findIndex((item) => item.id === activeId);
      setSlideDir(idx >= prevIdx ? 'next' : 'prev');
      setActiveId(id);
      setActiveImgIdx(0);
    }
  };

  const handleOpenLightbox = () => {
    soundEngine.playDetent(1);
    const rect = stageImgRef.current?.getBoundingClientRect();
    setLightbox({
      src: currentImgSrc,
      origin: rect
        ? { left: rect.left, top: rect.top, width: rect.width, height: rect.height }
        : null,
    });
  };

  const handleCopySwatch = (hex: string) => {
    soundEngine.playDetent(2);
    navigator.clipboard?.writeText(hex).catch(() => {
      // 忽略剪贴板权限异常
    });
    setCopiedHex(hex);
    window.setTimeout(() => setCopiedHex(null), 1500);
  };

  return (
    <div className="vp-portfolio">
      {/* 顶部纯净单行卡片条：无按钮无丑陋滚动条，点击任意卡片自动智能居中 */}
      <div className="filmstrip-clean-wrap">
        <div
          className="filmstrip-single-row is-clean-strip"
          ref={stripRef}
          role="tablist"
          aria-label="点击切换10个跨行业代表作"
        >
          {PROJECT_CASES.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={item.id === activeId}
              className={`filmstrip-chip ${item.id === activeId ? 'is-active' : ''}`}
              onClick={(e) => handleSelectCase(item.id, idx, e.currentTarget)}
            >
              <em>{item.serial}</em>
              <strong>{item.industry}</strong>
              <span>{item.title.split('·')[0]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 下方双栏：方向感知渐进淡入转场，告别生硬硬切 */}
      <div
        key={project.id}
        className={`inspector-grid vp-stage-transition is-dir-${slideDir}`}
      >
        <div className="inspector-visual-col vp-stagger-media">
          <div className="mode-banner">
            <span>
              {project.industry} · {project.category}
            </span>
            <strong>
              视图 0{activeImgIdx + 1} / 0{project.gallery.length}
            </strong>
            <button
              type="button"
              className="btn-zoom-photo"
              onClick={handleOpenLightbox}
              title="全屏查看高清原图"
            >
              <Expand size={12} /> 放大原图
            </button>
          </div>

          <div
            className="pure-gallery-stage"
            role="button"
            tabIndex={0}
            onClick={handleOpenLightbox}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') handleOpenLightbox();
            }}
            title="点击全屏完整查看高清原图"
          >
            <img
              key={currentImgSrc}
              ref={stageImgRef}
              src={currentImgSrc}
              alt={project.title}
              className="pure-artwork-img is-photo-soft-in"
            />
            <span className="pure-stage-hint">点击全屏看原图</span>
          </div>

          {project.gallery.length > 1 && (
            <div className="gallery-thumb-strip">
              {project.gallery.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  className={`gallery-thumb-btn ${i === activeImgIdx ? 'is-active' : ''}`}
                  onClick={() => {
                    soundEngine.playDetent(i);
                    setActiveImgIdx(i);
                  }}
                >
                  <img src={src} alt={`${project.title} 视图 ${i + 1}`} />
                  <span>0{i + 1}</span>
                </button>
              ))}
            </div>
          )}

          <div className="swatch-lab">
            <div className="swatch-lab-head">
              <strong>{project.inspection.swatchTitle}</strong>
              <span>{copiedHex ? `已复制 ${copiedHex}` : project.inspection.swatchSub}</span>
            </div>
            <div className="swatch-grid">
              {project.swatches.map((sw) => (
                <button
                  key={sw.hex}
                  type="button"
                  className="swatch-card"
                  onClick={() => handleCopySwatch(sw.hex)}
                >
                  <span className="swatch-chip" style={{ backgroundColor: sw.hex }} />
                  <div className="swatch-info">
                    <strong>{sw.name}</strong>
                    <em>{sw.hex}</em>
                    <small>{sw.meta}</small>
                  </div>
                  <span className="swatch-copy-icon">
                    {copiedHex === sw.hex ? <Check size={13} /> : <Copy size={13} />}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="inspector-content-col vp-stagger-copy">
          <div className="case-meta-row">
            <span>{project.year}</span>
            <span>{project.industry}</span>
            <span>{project.category}</span>
          </div>
          <h2>{project.title}</h2>
          <p className="case-subtitle">
            {project.subtitle} · {project.role}
          </p>
          <p className="case-summary">{project.summary}</p>

          <div className="case-metrics">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="metric-box">
                <span>{metric.label}</span>
                <strong>{metric.value}</strong>
              </div>
            ))}
          </div>

          <div className="case-breakdown">
            <div className="breakdown-block">
              <h4>业务背景与核心挑战</h4>
              <p>{project.challenge}</p>
            </div>
            <div className="breakdown-block">
              <h4>龙御设计破局与落地解法</h4>
              <p>{project.solution}</p>
            </div>
          </div>

          <div className="inspector-cta">
            <p>需要类似领域的视觉升级、大屏设计或 AI 原型共创？</p>
            <button type="button" className="btn-primary-stamp" onClick={onJumpToPrinter}>
              前往活字印票台 · 撕票约谈
            </button>
          </div>
        </div>
      </div>

      {/* 全局 Portal 无裁剪看片灯箱（逐层返回，绝不误退工作台） */}
      <ImageLightbox
        src={lightbox?.src ?? null}
        alt={project.title}
        caption={`${project.serial} · ${project.title}（视图 0${activeImgIdx + 1} / 0${project.gallery.length}）`}
        originRect={lightbox?.origin}
        onClose={() => setLightbox(null)}
      />
    </div>
  );
};
