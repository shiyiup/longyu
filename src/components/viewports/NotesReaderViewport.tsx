import React, { useMemo, useState } from 'react';
import { BookOpen } from 'lucide-react';
import { AI_NOTES, AiNoteItem } from '../../data/realNotesData';
import { soundEngine } from '../../engines/soundEngine';

const NOTE_TAGS: Array<'全部' | AiNoteItem['tag']> = [
  '全部',
  '设计笔记',
  '工具测评',
  'AI 编程实战',
  '观点随笔',
  '审美护城河',
];

/**
 * 视口 04：设计与 AI 笔记（龙御原创笔记季刊双栏阅览室）
 * 说明：完整接入旧站 6 篇高口碑原创真实笔记，智能排版章节小标题与要点列表，提供高定印刷杂志般的沉浸阅读体验。
 */
export const NotesReaderViewport: React.FC = () => {
  const [activeTag, setActiveTag] = useState<'全部' | AiNoteItem['tag']>('全部');
  const [selectedId, setSelectedId] = useState(AI_NOTES[0].id);

  const filtered = useMemo(() => {
    if (activeTag === '全部') return AI_NOTES;
    return AI_NOTES.filter((n) => n.tag === activeTag);
  }, [activeTag]);

  const activeNote = filtered.find((n) => n.id === selectedId) ?? filtered[0] ?? AI_NOTES[0];

  return (
    <div className="vp-notes">
      <div className="editorial-masthead">
        <div className="masthead-title">
          <span>
            <BookOpen size={13} /> LONGYU JOURNAL // 公众号「龙御2037」真实手记精选
          </span>
          <h2>设计与 AI 编程实战笔记</h2>
        </div>

        <div className="note-filter-strip">
          {NOTE_TAGS.map((tag) => (
            <button
              key={tag}
              type="button"
              className={`note-filter-btn ${activeTag === tag ? 'is-active' : ''}`}
              onClick={() => {
                soundEngine.playDetent(0);
                setActiveTag(tag);
              }}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      <div className="editorial-split">
        <aside className="editorial-toc" aria-label="真实笔记篇目目录">
          {filtered.map((note, idx) => {
            const isSelected = note.id === activeNote.id;
            return (
              <button
                key={note.id}
                type="button"
                className={`editorial-toc-item ${isSelected ? 'is-active' : ''}`}
                onClick={() => {
                  soundEngine.playDetent(idx % 3);
                  setSelectedId(note.id);
                }}
              >
                <div className="toc-meta">
                  <span>0{idx + 1} · {note.date}</span>
                  <em>{note.tag}</em>
                </div>
                <h4>{note.title}</h4>
                <p>{note.excerpt}</p>
              </button>
            );
          })}
        </aside>

        <article className="editorial-article">
          <div className="article-kicker-row">
            <span>{activeNote.tag}</span>
            <span>刊发：{activeNote.date}</span>
            <span>{activeNote.readTime}</span>
          </div>

          <h1>{activeNote.title}</h1>
          <p className="article-lead">{activeNote.excerpt}</p>

          <div className="article-body">
            {activeNote.paragraphs.map((para, i) => {
              if (para.startsWith('【') && para.endsWith('】')) {
                return (
                  <h3 key={i} className="article-subhead">
                    {para.slice(1, -1)}
                  </h3>
                );
              }
              if (para.startsWith('· ') || para.startsWith('- ')) {
                return (
                  <p key={i} className="article-bullet">
                    {para}
                  </p>
                );
              }
              return <p key={i}>{para}</p>;
            })}
          </div>

          <blockquote className="article-takeaway">{activeNote.takeaway}</blockquote>
        </article>
      </div>
    </div>
  );
};
