import React, { useRef, useState } from 'react';
import { Code2, Expand, ExternalLink, Github, Sparkles } from 'lucide-react';
import { AI_LAB_EXPERIMENTS } from '../../data/knowledgeBase';
import { soundEngine } from '../../engines/soundEngine';
import { smartCenterHorizontalItem } from '../../utils/scrollCenter';
import { ImageLightbox, LightboxOriginRect } from '../ImageLightbox';

interface AiLabViewportProps {
  onJumpToPrinter: () => void;
}

/**
 * 视口 02：AI 实验室（精选 9 个真实 Vibe Coding 项目 × 点击智能居中单行条）
 * 说明：
 *   - 去掉左右按钮与滚动条，点击任意实验项目卡自动平滑居中，首尾贴边不强行拉回；
 *   - 点击实景预览屏通过全局 Portal 灯箱完整无裁剪放大，返回路径严格逐层回退。
 */
export const AiLabViewport: React.FC<AiLabViewportProps> = ({ onJumpToPrinter }) => {
  const railRef = useRef<HTMLDivElement | null>(null);
  const mediaBoxRef = useRef<HTMLDivElement | null>(null);

  const [selectedId, setSelectedId] = useState(AI_LAB_EXPERIMENTS[0].id);
  const [slideDir, setSlideDir] = useState<'next' | 'prev'>('next');
  const [videoFailedIds, setVideoFailedIds] = useState<Record<string, boolean>>({});
  const [lightbox, setLightbox] = useState<{
    src: string;
    poster?: string;
    origin: LightboxOriginRect | null;
  } | null>(null);
  const [pendingNotice, setPendingNotice] = useState<string | null>(null);

  const activeExp = AI_LAB_EXPERIMENTS.find((e) => e.id === selectedId) ?? AI_LAB_EXPERIMENTS[0];
  const useLiveVideo = Boolean(activeExp.coverVideo && !videoFailedIds[activeExp.id]);

  const handleSelectExp = (id: string, idx: number, el: HTMLButtonElement) => {
    soundEngine.playDetent(idx % 3);
    smartCenterHorizontalItem(railRef.current, el);
    if (id !== selectedId) {
      const prevIdx = AI_LAB_EXPERIMENTS.findIndex((e) => e.id === selectedId);
      setSlideDir(idx >= prevIdx ? 'next' : 'prev');
      setSelectedId(id);
      setPendingNotice(null);
    }
  };

  /** 点击暂未配置地址的预留入口时给出优雅中文轻提示 */
  const handlePendingLinkClick = (label: string) => {
    soundEngine.playDetent(0);
    setPendingNotice(`${label}即将开放，敬请期待`);
    window.setTimeout(() => {
      setPendingNotice((prev) => (prev === `${label}即将开放，敬请期待` ? null : prev));
    }, 2000);
  };

  const handleOpenLightbox = () => {
    soundEngine.playDetent(1);
    const rect = mediaBoxRef.current?.getBoundingClientRect();
    setLightbox({
      src: useLiveVideo && activeExp.coverVideo ? activeExp.coverVideo : activeExp.cover,
      poster: activeExp.cover,
      origin: rect
        ? { left: rect.left, top: rect.top, width: rect.width, height: rect.height }
        : null,
    });
  };

  return (
    <div className="vp-ailab">
      <div className="lab-header-bar">
        <div className="lab-header-copy">
          <h2>用 AI 编程把每一个脑洞直接做成可运行的网页真品</h2>
          <p>收录互动艺术、视觉资料库、数据可视化、组件百科与品牌系统等 9 个可交互实验。</p>
        </div>
        <button type="button" className="btn-lab-accent" onClick={onJumpToPrinter}>
          <Sparkles size={14} /> 探讨 AI 产品共创
        </button>
      </div>

      {/* 纯净单行实验项目条：无左右按钮无滚动条，点击任意项智能居中滑行 */}
      <div className="lab-clean-wrap">
        <div
          className="lab-rail-row is-clean-strip"
          ref={railRef}
          role="tablist"
          aria-label="点击切换9个AI实验室项目"
        >
          {AI_LAB_EXPERIMENTS.map((exp, idx) => {
            const active = exp.id === activeExp.id;
            return (
              <button
                key={exp.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`lab-rail-chip ${active ? 'is-active' : ''}`}
                onClick={(e) => handleSelectExp(exp.id, idx, e.currentTarget)}
              >
                <div className="lab-chip-top">
                  <em>{exp.code}</em>
                  <span
                    className={`lab-dot status-${exp.status === '运行中' ? 'live' : exp.status === '开源探索' ? 'oss' : 'proto'}`}
                  />
                </div>
                <strong>{exp.name}</strong>
                <span>{exp.highlightMetric}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 主展示区：方向感知柔和渐进转场，左侧实景屏与右侧信息错落浮现 */}
      <div
        key={activeExp.id}
        className={`lab-showcase-grid vp-stage-transition is-dir-${slideDir}`}
      >
        <div className="lab-screen-col vp-stagger-media">
          <div className="lab-screen-bezel">
            <div className="lab-bezel-top">
              <div className="lab-bezel-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
              <span className="lab-bezel-title">
                {useLiveVideo && <i className="lab-live-pulse" aria-hidden="true" />}
                {activeExp.code} // {useLiveVideo ? '动态实景演示' : '实景界面截屏'}
              </span>
              <button
                type="button"
                className="lab-zoom-btn"
                onClick={handleOpenLightbox}
              >
                <Expand size={12} /> 放大
              </button>
            </div>

            <div
              ref={mediaBoxRef}
              className="lab-screen-frame"
              role="button"
              tabIndex={0}
              onClick={handleOpenLightbox}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') handleOpenLightbox();
              }}
              title="点击全屏查看项目动态实景"
            >
              {useLiveVideo ? (
                <video
                  key={activeExp.coverVideo}
                  src={activeExp.coverVideo}
                  poster={activeExp.cover}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="lab-cover-img"
                  onError={() =>
                    setVideoFailedIds((prev) => ({ ...prev, [activeExp.id]: true }))
                  }
                />
              ) : (
                <img
                  src={activeExp.cover}
                  alt={activeExp.name}
                  className="lab-cover-img"
                />
              )}
            </div>
          </div>
        </div>

        <div className="lab-info-col vp-stagger-copy">
          <div className="lab-info-meta">
            <span className="lab-exp-code">
              {activeExp.code} · {activeExp.year}
            </span>

            {/* 状态标签 + 双外部链接入口（在线预览 / GitHub 仓库，未填地址自动呈现预留态） */}
            <div className="lab-meta-right">
              <span
                className={`lab-status-badge status-${activeExp.status === '运行中' ? 'live' : activeExp.status === '开源探索' ? 'oss' : 'proto'}`}
              >
                <i /> {activeExp.status}
              </span>

              {activeExp.demoUrl ? (
                <a
                  href={activeExp.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lab-ext-btn is-ready"
                  title="在新标签页打开在线预览"
                  onClick={() => soundEngine.playDetent(2)}
                >
                  <span>预览</span>
                  <ExternalLink size={11} />
                </a>
              ) : (
                <button
                  type="button"
                  className="lab-ext-btn is-pending"
                  aria-disabled="true"
                  title="在线预览地址预留口，配置后即可跳转"
                  onClick={() => handlePendingLinkClick('在线预览地址')}
                >
                  <span>预览</span>
                  <ExternalLink size={11} />
                </button>
              )}

              {activeExp.repoUrl ? (
                <a
                  href={activeExp.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lab-ext-btn is-ready is-repo"
                  title="在新标签页打开 GitHub 开源仓库"
                  onClick={() => soundEngine.playDetent(2)}
                >
                  <Github size={11} />
                  <span>GitHub</span>
                  <ExternalLink size={10} />
                </a>
              ) : (
                <button
                  type="button"
                  className="lab-ext-btn is-pending is-repo"
                  aria-disabled="true"
                  title="GitHub 仓库地址预留口，开源后即可跳转"
                  onClick={() => handlePendingLinkClick('GitHub 开源仓库')}
                >
                  <Github size={11} />
                  <span>GitHub</span>
                  <ExternalLink size={10} />
                </button>
              )}
            </div>
          </div>

          {pendingNotice && <div className="lab-pending-toast">{pendingNotice}</div>}

          <h3>{activeExp.name}</h3>
          <p className="lab-summary-text">{activeExp.summary}</p>

          <div className="lab-metric-highlight">
            <span>实验核心里程碑</span>
            <strong>{activeExp.highlightMetric}</strong>
          </div>

          <div className="lab-active-panel">
            <div className="lab-panel-head">
              <strong>
                <Code2 size={15} /> 实验设计 & 工程思路
              </strong>
              <span className="lab-slot-reserved">本地 AI 实验室真品</span>
            </div>
            <p className="lab-code-note">{activeExp.codeNote}</p>
            <div className="lab-stack-tags">
              {activeExp.techStack.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 全局 Portal 无裁剪看片/播片灯箱（逐层返回） */}
      <ImageLightbox
        src={lightbox?.src ?? null}
        poster={lightbox?.poster}
        alt={activeExp.name}
        caption={`${activeExp.code} · ${activeExp.name}`}
        originRect={lightbox?.origin}
        onClose={() => setLightbox(null)}
      />
    </div>
  );
};
