import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Camera, ChevronRight, Coffee, Eye, EyeOff, Sparkles, Tag, X } from 'lucide-react';
import { DESIGNER_PROFILE, EXPERIENCE_TIMELINE } from '../data/designerProfile';
import { soundEngine } from '../engines/soundEngine';
import { useBodyScrollLock } from '../utils/useBodyScrollLock';

interface ExperienceDrawerProps {
  open: boolean;
  onClose: () => void;
  onJumpToPrinter: () => void;
}

/** 左侧画报舞台与 5 个经历阶段的联动视觉配置 */
interface StageChapterMeta {
  chapterNo: string;
  giantYear: string;
  sealLabel: string;
  stageCaption: string;
  anchorKey: 'coffee' | 'tags' | 'camera';
}

const STAGE_CHAPTER_META: StageChapterMeta[] = [
  {
    chapterNo: 'CH.01',
    giantYear: '24—26',
    sealLabel: 'AI 编程破局期',
    stageCaption: '用 AI 写下 100 万+ 行代码，把想法到落地的距离从一个月缩到一周。',
    anchorKey: 'coffee',
  },
  {
    chapterNo: 'CH.02',
    giantYear: '17—24',
    sealLabel: '系统深耕与带队',
    stageCaption: '核心高难度亲自定稿、常规页由规范体系赋能团队，兼顾质感与节奏。',
    anchorKey: 'tags',
  },
  {
    chapterNo: 'CH.03',
    giantYear: '2016',
    sealLabel: '冷静做减法拐点',
    stageCaption: '主动关停工作室回归设计本身——看似后退的一步，是跑得更快的起点。',
    anchorKey: 'tags',
  },
  {
    chapterNo: 'CH.04',
    giantYear: '12—16',
    sealLabel: '独立工作室四年',
    stageCaption: '主理古米视觉四年，从品牌识别、实体印刷到界面交互打磨全能底盘。',
    anchorKey: 'camera',
  },
  {
    chapterNo: 'CH.05',
    giantYear: '07—12',
    sealLabel: '平面与网页起步',
    stageCaption: '从厦门广告公司与合伙创业入行，沉淀贯穿整个生涯的平面审美底色。',
    anchorKey: 'camera',
  },
];

/** 悬浮在 IP 全身立绘周围的三枚精密工程引线锚点（与人物动作元素一一对应） */
const IP_STAGE_ANCHORS: {
  key: 'coffee' | 'camera' | 'tags';
  targetIndex: number;
  title: string;
  detail: string;
  positionClass: string;
}[] = [
  {
    key: 'coffee',
    targetIndex: 0,
    title: '续命燃料',
    detail: '100 万+ 行 AI 协作代码',
    positionClass: 'is-anchor-coffee',
  },
  {
    key: 'camera',
    targetIndex: 4,
    title: '影像基因',
    detail: '2007 平面与构图底色',
    positionClass: 'is-anchor-camera',
  },
  {
    key: 'tags',
    targetIndex: 2,
    title: '标签背后',
    detail: '先做加法，再敢做减法',
    positionClass: 'is-anchor-tags',
  },
];

/** 移动端人物特刊底部抽屉手指下拉关闭的距离阈值（像素） */
const DOSSIER_DISMISS_THRESHOLD = 92;

/**
 * 龙御个人经历特刊档案抽屉（桌面端宽幕右侧杂志跨页 × 移动端原生底部弹出抽屉）
 * 说明：
 *   - 左侧/上方将龙御手持咖啡与佳能相机的全身贴纸 IP 立绘置于 C 位摄影棚舞台，配巨型年代水印与联动展签；
 *   - 右侧/下方以瑞士高定人物志编排呈现 10 年+ 5 段核心历程，点击任意章节可双向联动；
 *   - 移动端自动切换为从底部向上弹出的原生抽屉，支持顶部手势条下拉关闭，并大幅提高人物画报高度让立绘更醒目。
 */
export const ExperienceDrawer: React.FC<ExperienceDrawerProps> = ({
  open,
  onClose,
  onJumpToPrinter,
}) => {
  const [isMobileSheet, setIsMobileSheet] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 880 : false,
  );
  const [mounted, setMounted] = useState(open);
  const [phase, setPhase] = useState<'entering' | 'open' | 'settled' | 'closing'>('entering');
  const [activeIndex, setActiveIndex] = useState(0);
  const [cleanStage, setCleanStage] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [dragOffsetY, setDragOffsetY] = useState(0);
  const [isDraggingSheet, setIsDraggingSheet] = useState(false);

  const closeTimerRef = useRef<number | null>(null);
  const settleTimerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const isClosingRef = useRef(false);
  const sheetDragRef = useRef<{ pointerId: number; startY: number } | null>(null);

  // 个人经历抽屉开启期间彻底锁定背景页面滚动（含滚动条宽度补偿防止页面抖动）
  useBodyScrollLock(mounted);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 880px)');
    const sync = () => setIsMobileSheet(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const clearMotionTimers = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (settleTimerRef.current !== null) {
      window.clearTimeout(settleTimerRef.current);
      settleTimerRef.current = null;
    }
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  /** 触发原路滑回右侧的退场动画，结束后再通知父组件关闭并卸载 */
  const requestClose = useCallback(
    (afterClose?: () => void) => {
      if (isClosingRef.current) return;
      isClosingRef.current = true;
      clearMotionTimers();
      setIsDraggingSheet(false);
      setDragOffsetY(0);
      setPhase('closing');

      closeTimerRef.current = window.setTimeout(() => {
        setMounted(false);
        setCleanStage(false);
        setParallax({ x: 0, y: 0 });
        setDragOffsetY(0);
        isClosingRef.current = false;
        onClose();
        afterClose?.();
      }, 290);
    },
    [clearMotionTimers, onClose],
  );

  // 监听外部 open 状态，驱动成对滑入与原路退场动效
  useEffect(() => {
    if (open) {
      clearMotionTimers();
      isClosingRef.current = false;
      setMounted(true);
      setPhase('entering');

      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = window.requestAnimationFrame(() => {
          setPhase('open');
          settleTimerRef.current = window.setTimeout(() => {
            setPhase('settled');
          }, 390);
        });
      });
    } else if (mounted && !isClosingRef.current) {
      isClosingRef.current = true;
      clearMotionTimers();
      setPhase('closing');
      closeTimerRef.current = window.setTimeout(() => {
        setMounted(false);
        setCleanStage(false);
        setParallax({ x: 0, y: 0 });
        isClosingRef.current = false;
      }, 290);
    }

    return () => {
      if (!open) return;
      clearMotionTimers();
    };
  }, [open, mounted, clearMotionTimers]);

  // 组件卸载时彻底清理所有异步计时器
  useEffect(() => clearMotionTimers, [clearMotionTimers]);

  // 按 ESC 快捷键触发原路滑回退场
  useEffect(() => {
    if (!mounted) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        soundEngine.playSwitch(false);
        requestClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mounted, requestClose]);

  if (!mounted) return null;

  const currentMeta = STAGE_CHAPTER_META[activeIndex] ?? STAGE_CHAPTER_META[0];
  const currentItem = EXPERIENCE_TIMELINE[activeIndex] ?? EXPERIENCE_TIMELINE[0];

  /** 切换聚焦章节并触发机械刻度音效 */
  const handleSelectChapter = (idx: number) => {
    if (idx === activeIndex) return;
    soundEngine.playDetent(idx % 3);
    setActiveIndex(idx);
  };

  /** 计算左侧画报舞台的轻量鼠标视差（整数级轻微偏移，避免发虚） */
  const handleStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({
      x: Math.round(nx * 14),
      y: Math.round(ny * 10),
    });
  };

  const handleStageLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  const handleClose = () => {
    soundEngine.playSwitch(false);
    requestClose();
  };

  /** 移动端顶部手势栏按下：支持手指向下拉动跟手关闭特刊抽屉 */
  const handleSheetPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isMobileSheet || isClosingRef.current) return;
    if ((e.target as HTMLElement).closest('button')) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    sheetDragRef.current = { pointerId: e.pointerId, startY: e.clientY };
    setIsDraggingSheet(true);
  };

  const handleSheetPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = sheetDragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    const dy = Math.max(0, e.clientY - drag.startY);
    setDragOffsetY(Math.round(dy));
  };

  const finishSheetDrag = (e: React.PointerEvent<HTMLDivElement>, cancelled = false) => {
    const drag = sheetDragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    sheetDragRef.current = null;
    setIsDraggingSheet(false);

    if (!cancelled && dragOffsetY >= DOSSIER_DISMISS_THRESHOLD) {
      soundEngine.playSwitch(false);
      requestClose();
    } else {
      setDragOffsetY(0);
    }
  };

  const renderAnchorIcon = (key: 'coffee' | 'camera' | 'tags') => {
    if (key === 'coffee') return <Coffee size={12} />;
    if (key === 'camera') return <Camera size={12} />;
    return <Tag size={12} />;
  };

  return (
    <div
      className={`dossier-backdrop is-${phase} ${isMobileSheet ? 'is-bottom-sheet' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="龙御个人经历特刊"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <aside
        className={`dossier-shell is-${phase} ${isMobileSheet ? 'is-bottom-sheet' : ''} ${isDraggingSheet ? 'is-sheet-dragging' : ''} ${cleanStage ? 'is-clean-stage' : ''}`}
        style={
          isMobileSheet && isDraggingSheet
            ? { transform: `translate3d(0, ${dragOffsetY}px, 0)` }
            : undefined
        }
      >
        {/* 移动端专属顶部固定手势栏（居中滑条 + 标题 + 一键收起，支持向下拉动关闭） */}
        {isMobileSheet && (
          <div
            className="dossier-mobile-topbar"
            onPointerDown={handleSheetPointerDown}
            onPointerMove={handleSheetPointerMove}
            onPointerUp={(e) => finishSheetDrag(e, false)}
            onPointerCancel={(e) => finishSheetDrag(e, true)}
          >
            <div className="sheet-grab-bar is-light-surface" aria-hidden="true">
              <span />
            </div>
            <div className="dossier-mobile-topbar-row">
              <span className="dossier-mobile-title">
                <Sparkles size={12} /> 龙御 LongYu · 人物特刊
              </span>
              <button
                type="button"
                className="dossier-close-btn"
                onClick={handleClose}
                aria-label="关闭个人经历特刊"
              >
                <X size={15} />
                <span>收起</span>
              </button>
            </div>
          </div>
        )}

        {/* 左栏 / 移动端上方：IP 实体人物画报摄影棚舞台 */}
        <section
          className="dossier-stage-col"
          onMouseMove={handleStageMove}
          onMouseLeave={handleStageLeave}
          aria-label="龙御个人 IP 视觉画报舞台"
        >
          {/* 精密工程坐标网格与圆环准星 */}
          <div className="dossier-stage-grid" aria-hidden="true" />
          <div className="dossier-stage-ring" aria-hidden="true" />

          {/* 顶部刊号标尺与纯净画报切换 */}
          <div className="dossier-stage-topbar">
            <span className="dossier-issue-tag">
              <Sparkles size={11} /> ISSUE 01 // 人物标本画报
            </span>
            <button
              type="button"
              className={`dossier-clean-btn ${cleanStage ? 'is-active' : ''}`}
              onClick={() => {
                soundEngine.playSwitch(!cleanStage);
                setCleanStage((v) => !v);
              }}
              title={cleanStage ? '恢复工程标注与字幕' : '隐藏标注，纯净欣赏个人 IP 全身立绘'}
            >
              {cleanStage ? <Eye size={12} /> : <EyeOff size={12} />}
              <span>{cleanStage ? '显示标注' : '纯净画报'}</span>
            </button>
          </div>

          {/* 联动超大背景年代水印（随右侧选中章节切换） */}
          <div
            className="dossier-giant-year-wrap"
            style={{
              transform: `translate3d(${-parallax.x}px, ${-parallax.y}px, 0)`,
            }}
            aria-hidden="true"
          >
            <span className="dossier-giant-kicker">LONGYU ARCHIVE</span>
            <strong key={currentMeta.giantYear} className="dossier-giant-year">
              {currentMeta.giantYear}
            </strong>
          </div>

          {/* 高清透明抠图全身 IP 立绘主角 */}
          <div className="dossier-ip-frame">
            <div className="dossier-ip-shadow" aria-hidden="true" />
            <img
              src={DESIGNER_PROFILE.ipImageSrc}
              alt="龙御原创全身 IP 形象：手持咖啡与佳能相机，全身贴满设计师标签"
              className="dossier-ip-portrait"
              style={{
                transform: `translate3d(${Math.round(parallax.x * 0.45)}px, ${Math.round(parallax.y * 0.35)}px, 0)`,
              }}
            />

            {/* 三枚与人物动作呼应的互动工程引线锚点 */}
            {!cleanStage &&
              IP_STAGE_ANCHORS.map((anchor) => {
                const isLinked = currentMeta.anchorKey === anchor.key;
                return (
                  <button
                    key={anchor.key}
                    type="button"
                    className={`dossier-ip-anchor ${anchor.positionClass} ${isLinked ? 'is-linked' : ''}`}
                    onClick={() => handleSelectChapter(anchor.targetIndex)}
                    title={`点击切换查看：${anchor.detail}`}
                  >
                    <span className="anchor-dot" aria-hidden="true" />
                    <span className="anchor-card">
                      <em className="anchor-title">
                        {renderAnchorIcon(anchor.key)}
                        {anchor.title}
                      </em>
                      <strong className="anchor-detail">{anchor.detail}</strong>
                    </span>
                  </button>
                );
              })}
          </div>

          {/* 底部人物阶段联动展品说明铭牌 */}
          <div className="dossier-stage-caption">
            <div className="stage-caption-meta">
              <span className="stage-chapter-pill">{currentMeta.chapterNo}</span>
              <span className="stage-seal-text">{currentMeta.sealLabel}</span>
              <span className="stage-period-code">{currentItem.period}</span>
            </div>
            <p key={currentMeta.stageCaption} className="stage-caption-copy">
              {currentMeta.stageCaption}
            </p>
          </div>
        </section>

        {/* 右栏：瑞士高定人物志叙事区 */}
        <section className="dossier-editorial-col">
          {/* 固定杂志刊头 */}
          <header className="dossier-masthead">
            <div className="dossier-masthead-left">
              <div className="dossier-kicker-row">
                <span className="dossier-archive-badge">ARCHIVE // 2007–2026</span>
                <span className="dossier-location-tag">{DESIGNER_PROFILE.location}</span>
              </div>
              <div className="dossier-name-line">
                <h2>{DESIGNER_PROFILE.nameZh}</h2>
                <span className="dossier-name-en">{DESIGNER_PROFILE.nameEn}</span>
              </div>
              <p className="dossier-role-line">{DESIGNER_PROFILE.badgeTitle}</p>
            </div>

            <button
              type="button"
              className="dossier-close-btn"
              onClick={handleClose}
              aria-label="关闭个人经历特刊"
              title="关闭（快捷键 ESC）"
            >
              <X size={16} />
              <span>收起</span>
            </button>
          </header>

          {/* 可独立滚动的人物志主体内容 */}
          <div className="dossier-body-scroll">
            {/* 主编导语引言 */}
            <blockquote className="dossier-lead-quote">
              “我用了十余年想清楚一件事：先什么都做，再学会放弃大部分，最后在对的方向上把所有积累用起来——从平面与网页起步，到政务系统带队，再到用 AI 写下 100 万+ 行代码。”
            </blockquote>

            {/* 精密工业标尺数据带 */}
            <div className="dossier-metrics-ribbon" aria-label="关键生涯里程碑数据">
              {DESIGNER_PROFILE.dossierStats.map((st, idx) => (
                <div key={st.label} className="dossier-metric-cell">
                  <span className="metric-seq">0{idx + 1}</span>
                  <strong className="metric-val">{st.value}</strong>
                  <span className="metric-desc">{st.label}</span>
                </div>
              ))}
            </div>

            {/* 五章互动编年目录（手风琴焦点特写 + 左侧联动） */}
            <div className="dossier-chronicle-block">
              <div className="chronicle-section-head">
                <span className="chronicle-title">10 年+ 演进编年</span>
                <span className="chronicle-hint">点击任意章节 · 同步联动左侧画报</span>
              </div>

              <div className="dossier-chapter-list" role="tablist" aria-label="个人经历五个阶段">
                {EXPERIENCE_TIMELINE.map((item, idx) => {
                  const meta = STAGE_CHAPTER_META[idx] ?? STAGE_CHAPTER_META[0];
                  const isActive = idx === activeIndex;
                  return (
                    <article
                      key={item.period}
                      className={`dossier-chapter-item ${isActive ? 'is-active' : ''}`}
                    >
                      <button
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        className="chapter-trigger"
                        onClick={() => handleSelectChapter(idx)}
                      >
                        <span className="chapter-index">{meta.chapterNo}</span>
                        <span className="chapter-period">{item.period}</span>
                        <strong className="chapter-stage-title">{item.stage}</strong>
                        <ChevronRight size={15} className="chapter-chevron" />
                      </button>

                      {isActive && (
                        <div className="chapter-detail-panel">
                          <div className="chapter-focus-row">
                            <span className="chapter-seal-chip">{meta.sealLabel}</span>
                            <span className="chapter-focus-text">{item.focus}</span>
                          </div>
                          <p className="chapter-highlight-copy">{item.highlight}</p>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </div>

            {/* 态度印签收尾 */}
            <div className="dossier-manifesto-strip">
              <span className="manifesto-stamp-mark">注记</span>
              <p className="manifesto-quote-text">“清楚自己是谁，比拼命努力更重要。”</p>
            </div>
          </div>

          {/* 固定底部联络栏（严格遵守全站设计系统按钮约束） */}
          <footer className="dossier-footer">
            <div className="dossier-contact-group">
              <strong className="dossier-contact-email">{DESIGNER_PROFILE.contact.email}</strong>
              <span className="dossier-contact-wechat">微信：{DESIGNER_PROFILE.contact.wechat}</span>
            </div>
            <button
              type="button"
              className="btn-primary-stamp"
              onClick={() => {
                soundEngine.playDetent(2);
                requestClose(onJumpToPrinter);
              }}
            >
              <span>前往印票台联络</span>
              <ArrowUpRight size={14} />
            </button>
          </footer>
        </section>
      </aside>
    </div>
  );
};
