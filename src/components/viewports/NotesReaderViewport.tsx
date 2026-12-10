import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUp,
  Clock,
  Image as ImageIcon,
  Search,
  X,
} from 'lucide-react';
import {
  AiNoteItem,
  loadAllNotes,
  NOTE_CATEGORY_ORDER,
} from '../../data/realNotesData';
import { soundEngine } from '../../engines/soundEngine';
import { ImageLightbox, LightboxOriginRect } from '../ImageLightbox';

/**
 * 视口 04：设计与 AI 实战笔记（61 篇全量原创 × 左右双栏独立滚动阅览室）
 * 说明：
 *   1. 完整迁入原始个人站全部 61 篇原创笔记与高清压缩配图，按需拆包加载不影响首屏；
 *   2. 桌面端采用左右分栏，左栏目录（带即时搜索）与右栏正文各自独立滚动、互不干扰；
 *   3. 全面支持小标题、对比表格、引用块、列表与文内实景配图点击放大灯箱预览。
 */
export const NotesReaderViewport: React.FC = () => {
  const [notes, setNotes] = useState<AiNoteItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeTag, setActiveTag] = useState<string>('全部');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedId, setSelectedId] = useState<string>('');
  const [showStickyTitle, setShowStickyTitle] = useState<boolean>(false);

  // 文内配图点击高清放大灯箱状态
  const [lightboxState, setLightboxState] = useState<{
    src: string | null;
    alt: string;
    caption: string;
    originRect: LightboxOriginRect | null;
  }>({
    src: null,
    alt: '',
    caption: '',
    originRect: null,
  });

  const readerScrollRef = useRef<HTMLDivElement | null>(null);
  const progressTextRef = useRef<HTMLSpanElement | null>(null);
  const progressFillRef = useRef<HTMLDivElement | null>(null);
  const stickyVisibleRef = useRef<boolean>(false);

  /** 按需加载 61 篇笔记独立分包 */
  useEffect(() => {
    let alive = true;
    loadAllNotes().then((list) => {
      if (!alive) return;
      setNotes(list);
      if (list.length > 0) {
        setSelectedId((prev) => prev || list[0].id);
      }
      setLoading(false);
    });

    return () => {
      alive = false;
    };
  }, []);

  /** 统计每个分类的真实篇数 */
  const categoryItems = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const item of notes) {
      counts[item.tag] = (counts[item.tag] || 0) + 1;
    }
    const ordered = NOTE_CATEGORY_ORDER.filter((c) => counts[c]);
    Object.keys(counts).forEach((c) => {
      if (!ordered.includes(c as (typeof NOTE_CATEGORY_ORDER)[number])) {
        ordered.push(c as (typeof NOTE_CATEGORY_ORDER)[number]);
      }
    });
    return [
      { label: '全部', count: notes.length },
      ...ordered.map((c) => ({ label: c, count: counts[c] })),
    ];
  }, [notes]);

  /** 结合分类筛选与关键词即时搜索 */
  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return notes.filter((n) => {
      if (activeTag !== '全部' && n.tag !== activeTag) return false;
      if (!q) return true;
      return (
        n.title.toLowerCase().includes(q) ||
        n.excerpt.toLowerCase().includes(q) ||
        n.tag.toLowerCase().includes(q) ||
        n.date.toLowerCase().includes(q)
      );
    });
  }, [notes, activeTag, searchQuery]);

  const activeIndex = useMemo(() => {
    const idx = filtered.findIndex((n) => n.id === selectedId);
    return idx >= 0 ? idx : 0;
  }, [filtered, selectedId]);

  const activeNote = filtered[activeIndex] ?? null;
  const nextNote = filtered.length > 1 ? filtered[(activeIndex + 1) % filtered.length] : null;

  /** 根据当前运行环境的 BASE_URL 规范化文内配图路径，同时兼容开发态根路径与构建态相对路径 */
  const resolvedNoteHtml = useMemo(() => {
    if (!activeNote) return '';
    const envBase = (import.meta as ImportMeta & { env?: { BASE_URL?: string } }).env?.BASE_URL;
    const base = envBase || './';
    const prefix = base.endsWith('/') ? base : `${base}/`;
    return activeNote.html.replace(/src="\.\/media\/notes\//g, `src="${prefix}media/notes/`);
  }, [activeNote]);

  /** 切换文章并复位右侧独立滚动条至顶部 */
  const handleSelectNote = (noteId: string, idx: number) => {
    soundEngine.playDetent(idx % 3);
    setSelectedId(noteId);
    if (progressTextRef.current) progressTextRef.current.textContent = '0%';
    if (progressFillRef.current) progressFillRef.current.style.width = '0%';
    if (stickyVisibleRef.current) {
      stickyVisibleRef.current = false;
      setShowStickyTitle(false);
    }
    if (readerScrollRef.current) {
      readerScrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  /** 监听右侧正文独立滚动容器：以 rAF 直写进度条 DOM，仅跨越吸顶阈值时触发状态更新，消除长文滚动重绘 */
  useEffect(() => {
    const el = readerScrollRef.current;
    if (!el || !activeNote) return;

    let scrollRaf: number | null = null;
    const syncScroll = () => {
      scrollRaf = null;
      const maxScroll = Math.max(1, el.scrollHeight - el.clientHeight);
      const pct = Math.min(100, Math.max(0, Math.round((el.scrollTop / maxScroll) * 100)));
      if (progressTextRef.current) progressTextRef.current.textContent = `${pct}%`;
      if (progressFillRef.current) progressFillRef.current.style.width = `${pct}%`;

      const nextSticky = el.scrollTop > 88;
      if (nextSticky !== stickyVisibleRef.current) {
        stickyVisibleRef.current = nextSticky;
        setShowStickyTitle(nextSticky);
      }
    };

    const handleScroll = () => {
      if (scrollRaf === null) {
        scrollRaf = window.requestAnimationFrame(syncScroll);
      }
    };

    syncScroll();
    el.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      el.removeEventListener('scroll', handleScroll);
      if (scrollRaf !== null) window.cancelAnimationFrame(scrollRaf);
    };
  }, [activeNote?.id]);

  /** 切换分类筛选标签 */
  const handleTagChange = (tag: string) => {
    soundEngine.playDetent(0);
    setActiveTag(tag);
    const q = searchQuery.trim().toLowerCase();
    const nextList = notes.filter((n) => {
      if (tag !== '全部' && n.tag !== tag) return false;
      if (!q) return true;
      return (
        n.title.toLowerCase().includes(q) ||
        n.excerpt.toLowerCase().includes(q) ||
        n.tag.toLowerCase().includes(q)
      );
    });
    if (nextList.length > 0 && !nextList.some((n) => n.id === selectedId)) {
      setSelectedId(nextList[0].id);
      if (readerScrollRef.current) {
        readerScrollRef.current.scrollTo({ top: 0, behavior: 'auto' });
      }
    }
  };

  /** 点击文章内任意配图触发全屏高清放大灯箱 */
  const handleRichBodyClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement | null;
    if (!target || target.tagName !== 'IMG') return;
    const imgEl = target as HTMLImageElement;
    const src = imgEl.getAttribute('src');
    if (!src) return;
    const rect = imgEl.getBoundingClientRect();
    soundEngine.playDetent(1);
    setLightboxState({
      src,
      alt: imgEl.alt || activeNote?.title || '笔记配图',
      caption: activeNote ? `${activeNote.title} · 配图预览` : '笔记配图预览',
      originRect: {
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
      },
    });
  };

  const scrollReaderToTop = () => {
    soundEngine.playDetent(0);
    readerScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="vp-notes">
      {/* 顶部固定刊头与 8 大分类筛选条 */}
      <header className="editorial-masthead">
        <div className="masthead-title">
          <h2>设计与 AI 编程实战笔记</h2>
          <p>
            完整收录 {notes.length || 61} 篇原创手记与测评 · 左右双栏独立滚动，文内配图支持点击放大
          </p>
        </div>

        <div className="note-filter-strip" role="tablist" aria-label="笔记分类筛选">
          {categoryItems.map((cat) => (
            <button
              key={cat.label}
              type="button"
              role="tab"
              aria-selected={activeTag === cat.label}
              className={`note-filter-btn ${activeTag === cat.label ? 'is-active' : ''}`}
              onClick={() => handleTagChange(cat.label)}
            >
              <span>{cat.label}</span>
              <em>{cat.count}</em>
            </button>
          ))}
        </div>
      </header>

      {/* 主体左右双栏独立滚动容器 */}
      <div className="notes-split-pane">
        {/* 左栏：文章目录列表（自带置顶搜索条 + 独立滚动条） */}
        <aside className="notes-list-pane" aria-label="全部笔记篇目目录">
          <div className="notes-search-bar">
            <Search size={13} className="notes-search-icon" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`搜索 ${notes.length || 61} 篇笔记标题或主题...`}
              aria-label="搜索笔记"
            />
            {searchQuery && (
              <button
                type="button"
                className="notes-search-clear"
                onClick={() => setSearchQuery('')}
                aria-label="清空搜索关键词"
              >
                <X size={12} />
              </button>
            )}
          </div>

          <div className="notes-list-scroll">
            {loading ? (
              <div className="notes-empty-tip">正在加载全部原创笔记……</div>
            ) : filtered.length === 0 ? (
              <div className="notes-empty-tip">
                未找到与「{searchQuery}」匹配的笔记，试试换个关键词或切回全部分类。
              </div>
            ) : (
              <div className="notes-list-inner">
                {filtered.map((note, idx) => {
                  const isSelected = activeNote?.id === note.id;
                  return (
                    <button
                      key={note.id}
                      type="button"
                      className={`notes-toc-card ${isSelected ? 'is-active' : ''}`}
                      aria-current={isSelected ? 'true' : undefined}
                      onClick={() => handleSelectNote(note.id, idx)}
                    >
                      <div className="notes-toc-top">
                        <span className="notes-toc-num">{String(idx + 1).padStart(2, '0')}</span>
                        <span className="notes-toc-tag">{note.tag}</span>
                        <span className="notes-toc-date">{note.date}</span>
                      </div>
                      <h3>{note.title}</h3>
                      <p>{note.excerpt}</p>
                      <div className="notes-toc-foot">
                        <span className="notes-toc-stats">
                          <span>
                            <Clock size={10} /> {note.readTime}
                          </span>
                          {note.imageCount > 0 && (
                            <span className="notes-img-badge">
                              <ImageIcon size={10} /> {note.imageCount} 图
                            </span>
                          )}
                        </span>
                        {isSelected && <em>阅读中</em>}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </aside>

        {/* 右栏：文章详情正文（独立滚动条 + 内部吸顶阅读进度栏） */}
        <section
          ref={readerScrollRef}
          className="notes-reader-pane"
          aria-label={activeNote ? `当前阅读：${activeNote.title}` : '笔记阅读区'}
        >
          {activeNote ? (
            <>
              <div className={`notes-reader-sticky ${showStickyTitle ? 'is-visible' : ''}`}>
                <div className="notes-sticky-info">
                  <span className="notes-sticky-tag">{activeNote.tag}</span>
                  <strong>{activeNote.title}</strong>
                </div>
                <div className="notes-sticky-tools">
                  <span ref={progressTextRef} className="notes-sticky-pct">
                    0%
                  </span>
                  <button
                    type="button"
                    className="notes-sticky-chip"
                    onClick={scrollReaderToTop}
                    title="回到本文顶部"
                  >
                    <ArrowUp size={12} /> 顶部
                  </button>
                  {nextNote && (
                    <button
                      type="button"
                      className="notes-sticky-chip is-accent"
                      onClick={() =>
                        handleSelectNote(nextNote.id, (activeIndex + 1) % filtered.length)
                      }
                    >
                      下一篇 <ArrowDownRight size={12} />
                    </button>
                  )}
                </div>
                <div className="notes-sticky-bar" aria-hidden="true">
                  <div ref={progressFillRef} style={{ width: '0%' }} />
                </div>
              </div>

              <article key={activeNote.id} className="notes-reader-article">
                <div className="notes-article-meta">
                  <span className="notes-meta-tag">{activeNote.tag}</span>
                  <span>刊发：{activeNote.date}</span>
                  <span>
                    <Clock size={11} /> {activeNote.readTime}
                  </span>
                  {activeNote.imageCount > 0 && (
                    <span>
                      <ImageIcon size={11} /> 含 {activeNote.imageCount} 张实景配图（点击可放大）
                    </span>
                  )}
                </div>

                <h1>{activeNote.title}</h1>

                {/* 完整富文本正文（支持小标题、对比表格、引用块、列表与配图灯箱） */}
                <div
                  className="note-rich-html"
                  onClick={handleRichBodyClick}
                  dangerouslySetInnerHTML={{ __html: resolvedNoteHtml }}
                />

                {/* 文末快捷流转栏 */}
                <div className="note-article-footer">
                  <button type="button" className="note-footer-btn" onClick={scrollReaderToTop}>
                    <ArrowUp size={13} />
                    <span>回到本文顶部</span>
                  </button>

                  {nextNote && (
                    <button
                      type="button"
                      className="note-footer-btn is-primary"
                      onClick={() =>
                        handleSelectNote(nextNote.id, (activeIndex + 1) % filtered.length)
                      }
                    >
                      <span>下一篇：{nextNote.title}</span>
                      <ArrowDownRight size={14} />
                    </button>
                  )}
                </div>
              </article>
            </>
          ) : (
            <div className="notes-reader-empty">
              {loading ? '正在载入全量原创笔记库……' : '请选择左侧任意一篇笔记开始阅读'}
            </div>
          )}
        </section>
      </div>

      {/* 文内配图点击高清看片灯箱 */}
      <ImageLightbox
        src={lightboxState.src}
        alt={lightboxState.alt}
        caption={lightboxState.caption}
        originRect={lightboxState.originRect}
        onClose={() => setLightboxState((prev) => ({ ...prev, src: null }))}
      />
    </div>
  );
};
