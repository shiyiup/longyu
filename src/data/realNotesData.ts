/**
 * 龙御（LongYu）个人站原创笔记类型定义与按需分包加载器
 * 说明：全量 61 篇笔记存放于独立的 allNotesPayload.ts 中，打开笔记视口时按需动态加载，
 *       既完整保留全部原创文章与高清配图，又不拖慢首页首屏渲染速度。
 */

export type NoteCategory =
  | '设计笔记'
  | '工具测评'
  | '创作实验'
  | '实操手记'
  | '观点随笔'
  | '设计快闪'
  | '实战案例'
  | '指南科普';

/** 全部 8 大笔记分类的展示顺序 */
export const NOTE_CATEGORY_ORDER: NoteCategory[] = [
  '设计笔记',
  '工具测评',
  '创作实验',
  '实操手记',
  '观点随笔',
  '设计快闪',
  '实战案例',
  '指南科普',
];

export interface AiNoteItem {
  id: string;
  date: string;
  tag: NoteCategory | string;
  title: string;
  excerpt: string;
  readTime: string;
  imageCount: number;
  html: string;
}

/** 按需动态加载全部 61 篇原创笔记（依托 ES 模块原生缓存，兼容开发热更新即时生效） */
export async function loadAllNotes(): Promise<AiNoteItem[]> {
  const mod = await import('./allNotesPayload');
  return mod.ALL_NOTES_DATA;
}
