import React, { useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { PORTFOLIO_CATEGORIES } from '../../data/portfolioCatalog';
import { soundEngine } from '../../engines/soundEngine';
import { smartCenterHorizontalItem } from '../../utils/scrollCenter';

interface PortfolioViewportProps {
  onJumpToPrinter: () => void;
}

/**
 * 视口 01：作品档案库（8 大设计专业类型 × 单行 6 格紧凑项目封面条 × 右侧项目详述联动）
 * 交互与保密架构：
 *   1. 顶部横向单行标签条按设计专业分类（AI 设计 / Web 与 B 端 UI / 移动端 UI / 可视化大屏 / VI 与标志系统 / 平面与展陈 / 高定演示视觉 / 设计系统规范）；
 *   2. 左侧主画框与下方单行 6 格缩略封面条均采用完整等比收容展示（不裁剪移动端竖长界面），点击任意小封面实时联动主图、色板与右侧项目详情；
 *   3. 涉密政务与政企项目严格禁用大图灯箱放大、放大按钮及拖拽/右键保存交互。
 */
export const PortfolioViewport: React.FC<PortfolioViewportProps> = ({ onJumpToPrinter }) => {
  const stripRef = useRef<HTMLDivElement | null>(null);

  const [activeCatId, setActiveCatId] = useState(PORTFOLIO_CATEGORIES[0].id);
  const [activeProjectIdx, setActiveProjectIdx] = useState(0);
  const [catSlideDir, setCatSlideDir] = useState<'next' | 'prev'>('next');
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const activeCategory =
    PORTFOLIO_CATEGORIES.find((cat) => cat.id === activeCatId) ?? PORTFOLIO_CATEGORIES[0];
  const project = activeCategory.projects[activeProjectIdx] ?? activeCategory.projects[0];

  /** 切换一级设计专业类型：智能居中标签并默认聚焦该类型首个代表项目 */
  const handleSelectCategory = (catId: string, idx: number, el: HTMLButtonElement) => {
    soundEngine.playDetent(idx % 3);
    smartCenterHorizontalItem(stripRef.current, el);
    if (catId !== activeCatId) {
      const prevIdx = PORTFOLIO_CATEGORIES.findIndex((c) => c.id === activeCatId);
      setCatSlideDir(idx >= prevIdx ? 'next' : 'prev');
      setActiveCatId(catId);
      setActiveProjectIdx(0);
      setCopiedHex(null);
    }
  };

  /** 点击下方单行紧凑缩略封面：联动切换主画框、色板与右侧项目详述 */
  const handleSelectProject = (idx: number) => {
    if (idx === activeProjectIdx) return;
    soundEngine.playDetent(idx % 3);
    setActiveProjectIdx(idx);
    setCopiedHex(null);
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
      {/* 一级横向设计专业分类标签栏：智能平滑居中，首尾完整无裁剪 */}
      <div className="filmstrip-clean-wrap">
        <div
          className="filmstrip-single-row is-clean-strip"
          ref={stripRef}
          role="tablist"
          aria-label="点击切换8大设计专业分类"
        >
          {PORTFOLIO_CATEGORIES.map((cat, idx) => {
            const isActive = cat.id === activeCategory.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`filmstrip-chip ${isActive ? 'is-active' : ''}`}
                onClick={(e) => handleSelectCategory(cat.id, idx, e.currentTarget)}
              >
                <div className="cat-chip-top">
                  <em>{cat.code}</em>
                  <span className="cat-chip-count">{cat.projects.length} 项</span>
                </div>
                <strong>{cat.name}</strong>
                <span>{cat.tagline}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 主展示双栏：左侧完整无裁剪封面 + 单行 6 格项目封面条 + 色板；右侧随所选项目封面实时联动 */}
      <div
        key={activeCategory.id}
        className={`inspector-grid vp-stage-transition is-dir-${catSlideDir}`}
      >
        <div className="inspector-visual-col vp-stagger-media">
          <div className="mode-banner">
            <span>
              {activeCategory.name} · {project.domainTag}
            </span>
            <strong>
              项目 0{activeProjectIdx + 1} / 0{activeCategory.projects.length}
            </strong>
          </div>

          <div
            className="pure-gallery-stage"
            onContextMenu={(e) => e.preventDefault()}
          >
            <img
              key={project.id}
              src={project.cover}
              alt={project.title}
              draggable={false}
              decoding="async"
              className="pure-artwork-img is-photo-soft-in"
            />
          </div>

          {/* 单行 6 格超紧凑项目封面胶片条：完整等比呈现不截断，点击即可联动切换右侧作品详情 */}
          <div
            className="cat-project-strip"
            role="listbox"
            aria-label={`${activeCategory.name}精选项目封面`}
          >
            {activeCategory.projects.map((item, idx) => {
              const selected = idx === activeProjectIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  className={`cat-strip-thumb ${selected ? 'is-active' : ''}`}
                  onClick={() => handleSelectProject(idx)}
                  onContextMenu={(e) => e.preventDefault()}
                  title={`${item.title}（${item.year}）`}
                >
                  <img
                    src={item.cover}
                    alt={item.title}
                    draggable={false}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="cat-strip-idx">0{idx + 1}</span>
                </button>
              );
            })}
          </div>

          {/* 单行 4 枚精简项目色板（100% 源自当前封面真实像素，点击即复制色值） */}
          <div className="swatch-lab">
            <div className="swatch-lab-head">
              <strong>封面实测色板 · 点击复制</strong>
              <span>{copiedHex ? `已复制 ${copiedHex}` : '源自封面真实主辅色'}</span>
            </div>
            <div className="swatch-grid">
              {project.swatches.map((sw) => {
                const isCopied = copiedHex === sw.hex;
                return (
                  <button
                    key={sw.hex}
                    type="button"
                    className={`swatch-card ${isCopied ? 'is-copied' : ''}`}
                    onClick={() => handleCopySwatch(sw.hex)}
                    title={`点击复制 ${sw.name} ${sw.hex}（${sw.meta}）`}
                  >
                    <span className="swatch-chip" style={{ backgroundColor: sw.hex }} />
                    <div className="swatch-info">
                      <strong>{sw.name}</strong>
                      <em>{isCopied ? '已复制' : sw.hex}</em>
                    </div>
                    {isCopied && (
                      <span className="swatch-copy-icon">
                        <Check size={11} />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 右栏：随所选项目封面平滑联动的项目复盘详述 */}
        <div key={project.id} className="inspector-content-col is-detail-soft-in">
          <div className="case-meta-row">
            <span>{project.year}</span>
            <span>{activeCategory.name}</span>
            <span>{project.domainTag}</span>
          </div>
          <h2>{project.title}</h2>
          <p className="case-subtitle">
            {project.subtitle} · {project.role}
          </p>
          <p className="case-summary">{project.summary}</p>

          <div className="case-metrics">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="metric-box"
                title={`${metric.label}：${metric.value}`}
              >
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
    </div>
  );
};
