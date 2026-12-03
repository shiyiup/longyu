/**
 * 龙御（LongYu）个人站真实工具箱、技能沉淀与 AI 实验室数据层
 * 说明：精炼迁移自龙御旧站（tools.html、skills-data.js 与实战经历），保留真实官方外链与方法论精华。
 */

export interface AiLabExperiment {
  id: string;
  code: string;
  name: string;
  status: '运行中' | '实验真品' | '开源探索';
  year: string;
  cover: string;
  summary: string;
  techStack: string[];
  highlightMetric: string;
  /** 在线预览地址（留空时界面呈现预留态；填入 https:// 链接后自动点亮并支持新标签页打开） */
  demoUrl?: string;
  /** GitHub 开源仓库地址（留空时界面呈现预留态；填入仓库链接后自动点亮并支持新标签页打开） */
  repoUrl?: string;
  codeNote: string;
}

export interface OpenSkillItem {
  id: string;
  slug: string;
  name: string;
  category: '开源 Skill' | '方法思维' | 'AI 工作流';
  version: string;
  status: string;
  targetAgent: string;
  summary: string;
  installCmd: string;
  highlights: string[];
}

export interface AiToolItem {
  id: string;
  code: string;
  name: string;
  category: 'AI 设计平台' | 'AI 生成与编程' | '动效与前端组件' | '效率与知识流';
  status: string;
  summary: string;
  stack: string[];
  url?: string;
  snippet: string;
}

/** AI 实验室：精选自「.AI实验室」的 10 个核心真实实验项目（03 / 09 / 13 / 19 / 23 / 28 / 30 / 32 / 44 / 48） */
export const AI_LAB_EXPERIMENTS: AiLabExperiment[] = [
  {
    id: 'lab-03',
    code: 'LAB-03',
    name: '设计系统 DesignMD',
    status: '实验真品',
    year: '2026',
    cover: './media/lab/lab-03.png',
    summary:
      '探索面向 AI 可直接阅读与执行的设计系统文档（Design.md），将色彩规范、字号层级、组件用法以纯网页可视化手册直观呈现。',
    techStack: ['Design.md', '设计令牌', '单页规范站'],
    highlightMetric: 'AI 可读设计规范标准',
    demoUrl: '',
    repoUrl: '',
    codeNote: '把传统锁在 Figma 里的静态规范转译为 Markdown + 网页令牌，直接喂给 AI 精准生成界面。',
  },
  {
    id: 'lab-09',
    code: 'LAB-09',
    name: 'SUIK · UI 团队知识库管理系统',
    status: '运行中',
    year: '2026',
    cover: './media/lab/lab-09.png',
    summary:
      '专为 UI 设计团队打造的知识沉淀与资产管理系统，整合规范检索、案例归档与内部协作经验，解决团队设计资产散落难寻的痛点。',
    techStack: ['React', 'TypeScript', 'Vite', '知识检索'],
    highlightMetric: '团队知识资产一体化',
    demoUrl: '',
    repoUrl: '',
    codeNote: '以设计师视角重新定义 B 端知识管理台：强调高密度信息下的呼吸感与秒级检索体验。',
  },
  {
    id: 'lab-13',
    code: 'LAB-13',
    name: '小学操场预约小程序',
    status: '实验真品',
    year: '2026',
    cover: './media/lab/lab-13.png',
    summary:
      '贴近日常校园与社区开放场景的轻量级预约小程序，涵盖可视化日历排期、场地分时段一键预约与使用统计看板。',
    techStack: ['微信小程序', '日历交互', 'HTML 原型验证'],
    highlightMetric: '日历 · 预约 · 统计三端联动',
    demoUrl: '',
    repoUrl: '',
    codeNote: '先用 Web 高保真原型跑通日历排期与预约反馈，再无缝映射至小程序页面与自定义底栏。',
  },
  {
    id: 'lab-19',
    code: 'LAB-19',
    name: '大屏开发工作流实验',
    status: '实验真品',
    year: '2026',
    cover: './media/lab/lab-19.png',
    summary:
      '探索用 AI 编程直出高精度数据可视化大屏的完整工作流，包含逐区块视觉像素比对、Y 轴刻度精准矫正与动态数据渲染。',
    techStack: ['数据可视化', '像素级走查', 'AI 编排工作流'],
    highlightMetric: '视觉还原度像素级比对',
    demoUrl: '',
    repoUrl: '',
    codeNote: '将过去需要“设计师画图 + 前端手写 ECharts 调参一周”的大屏链路压缩进高效迭代闭环。',
  },
  {
    id: 'lab-23',
    code: 'LAB-23',
    name: 'HUD Studio · 科幻 HUD 视频合成器',
    status: '运行中',
    year: '2026',
    cover: './media/lab/lab-23.png',
    summary:
      '融合 Remotion 与科幻平视显示器（HUD）美学的现代视频合成工作台，支持实时参数调试、动态仪表图层叠印与高质量视频合成。',
    techStack: ['React', 'Remotion', 'HUD 动效', 'Vite'],
    highlightMetric: 'v1.1.2 · 代码驱动视频合成',
    demoUrl: '',
    repoUrl: '',
    codeNote: '跳出传统时间轴剪辑软件，用前端组件与数学曲线直接编写精密科幻 HUD 视觉画面。',
  },
  {
    id: 'lab-28',
    code: 'LAB-28',
    name: '3D 场景页面实验 · 智学星 AI',
    status: '实验真品',
    year: '2026',
    cover: './media/lab/lab-28.png',
    summary:
      '面向 AI 教育产品概念的沉浸式 3D 交互首屏实验，探索 WebGL 立体光影空间与中文产品叙事节奏的融合呈现。',
    techStack: ['WebGL / 3D', '空间光影', '交互首屏'],
    highlightMetric: '浏览器端实时 3D 渲染',
    demoUrl: '',
    repoUrl: '',
    codeNote: '验证在纯单页 HTML 环境下低门槛构建具备电影感景深与空间互动的 3D 品牌官网。',
  },
  {
    id: 'lab-30',
    code: 'LAB-30',
    name: 'Vibe Coding 急诊室',
    status: '开源探索',
    year: '2026',
    cover: './media/lab/lab-30.png',
    summary:
      '专治「说不出来的毛病」！面向有审美但不懂技术黑话的 AI 创作者，按 7 大科室整理 77 条视觉与交互“症状处方”，帮你精准给 AI 下指令。',
    techStack: ['7 科 77 条处方', 'AI 沟通词典', '症状诊断'],
    highlightMetric: '7 大科室 · 77 条精准处方',
    demoUrl: '',
    repoUrl: '',
    codeNote: '把设计师的隐性审美直觉翻译成 AI 一听就懂的专业术语，消除反复返工的沟通内耗。',
  },
  {
    id: 'lab-32',
    code: 'LAB-32',
    name: '痕迹 · Traces 全球三十年数据可视化',
    status: '运行中',
    year: '2026',
    cover: './media/lab/lab-32.png',
    summary:
      '“这个世界发生过的事，都会留下痕迹，而最诚实的是数字。”一座收录 48 条痕迹、5 大类别、跨越 1996—2026 三十年时间轴的量化数据艺术站。',
    techStack: ['数据叙事', '48 条三十年轴', '1196 节点可视化'],
    highlightMetric: '30 年时间轴 · 1196 数据节点',
    demoUrl: '',
    repoUrl: '',
    codeNote: '用极简克制的视觉韵律讲述人类三十年的技术与社会变迁，兼顾桌面端沉浸与移动端响应。',
  },
  {
    id: 'lab-44',
    code: 'LAB-44',
    name: 'B 端 UIUX 全景控制台 · 组件库全解',
    status: '运行中',
    year: '2026',
    cover: './media/lab/lab-44.png',
    summary:
      '面向 B 端研发与设计团队的一站式全景控制台，集成全局实时换肤、42 款核心组件全解百科、3D DOM 解剖与复合业务区块协同实验。',
    techStack: ['42 款组件全解', '3D DOM 解剖', '实时换肤引擎'],
    highlightMetric: '42 款核心组件 · 全景交互百科',
    demoUrl: '',
    repoUrl: '',
    codeNote: '打破枯燥静态组件文档，让设计师和前端能在同一控制台里解剖组件结构并实时换肤验证。',
  },
  {
    id: 'lab-48',
    code: 'LAB-48',
    name: '万象集 VANSHIO · LongYu 视觉库',
    status: '运行中',
    year: '2026',
    cover: './media/lab/lab-48.png',
    summary:
      '把看到的好东西变成能复制的能力——收录 1893 项视觉资产、62 个子画廊、9 大视觉语言类目（手绘/材料/摄影/设计/艺术/光照/镜头/字体/色彩），一键复制提示词。',
    techStack: ['1893 视觉资产', '62 个子画廊', '9 大美学类目'],
    highlightMetric: '1893 项资产 · 一键复制词典',
    demoUrl: '',
    repoUrl: '',
    codeNote: '为 AI 时代的视觉定向提供扎实参照系：好审美需要日积月累的视觉词典作为底气。',
  },
];

/** 真实设计方法沉淀 + 即将开源的 Skill 技能包库 */
export const OPEN_SKILLS: OpenSkillItem[] = [
  {
    id: 'skill-01',
    slug: 'longyu/anti-slop-ui',
    name: '反模板视觉约束 & 默会知识显性化 Skill',
    category: '开源 Skill',
    version: 'v1.0.0',
    status: '即将开源',
    targetAgent: '通用 AI 编程与设计代理',
    summary:
      '源自波兰尼“默会知识理论”与 10 年+ 视觉实战：把说不清道不明的“味道不对”拆解为可执行的材质、比例与反模板约束规则，拒绝廉价紫光套路。',
    installCmd: 'npx skills add longyu/anti-slop-ui',
    highlights: [
      '内置关键事件法 / 对比逼近法 / 反事实法追问模板',
      '强制 8px 基准模数与克制的专色比例控制',
      '让 AI 优先读取品牌与材质约束而非套用默认渐变',
    ],
  },
  {
    id: 'skill-02',
    slug: 'longyu/prompt-engineering-design',
    name: '设计师提示词工程黄金公式 Skill',
    category: '方法思维',
    version: 'v1.2.0',
    status: '可复制使用',
    targetAgent: 'GPT-Image-2 / Claude / Figma AI',
    summary:
      '提炼自真实商业改图与包装项目：Prompt = 角色 + 任务 + 背景 + 约束 + 格式。说“32px”不说“大一点”，用否定约束把控改图分寸感。',
    installCmd: 'Prompt = 角色 + 任务 + 背景 + 具体数值约束 + 输出格式',
    highlights: [
      '思维链分步拆解 + 少样本示例对齐视觉格式',
      '商业改图防跑偏规则（锁定主体只改指定区域）',
      '覆盖视觉层级 / 可访问性 / 品牌一致性四维走查模板',
    ],
  },
  {
    id: 'skill-03',
    slug: 'chuspeeism/dashi-ppt-skill',
    name: '大师 PPT Skill & AI 工作流三步法',
    category: 'AI 工作流',
    version: '开源推荐',
    status: '高频实战',
    targetAgent: 'Figma Make / Claude Design / v0.dev',
    summary:
      '收录实测好用的开源 dashi-ppt-skill 及三套互补 AI 工作流：已有画布用 Figma Make→Check→Motion，有规范走 Claude Design，纯文字走 v0.dev→Cursor。',
    installCmd: 'https://github.com/chuspeeism/dashiAI-ppt-skill',
    highlights: [
      'Figma Make 先 Plan 定骨架再分步填内容，成功率翻倍',
      'Check designs 交付前自动揪出硬编码色值与断链组件',
      '按组件级生成前端代码，再用真品截图反哺 AI 迭代',
    ],
  },
  {
    id: 'skill-04',
    slug: 'longyu/ai-designer-roadmap',
    name: 'L0→L4 AI 原生设计师升级路线图 Skill',
    category: '方法思维',
    version: 'v1.0.0',
    status: '即将开源',
    targetAgent: '个人转型与设计团队内训',
    summary:
      '从“软件操作”转向“工具编排”，从“像素执行”转向“质量判断”。把品味变成标准、把工作流变成管线、用经验守住 AI 产出底线。',
    installCmd: 'npx skills add longyu/ai-designer-roadmap',
    highlights: [
      'L1 尝鲜 → L2 真实项目走通 → L3 规范 AI 化 → L4 团队 SOP',
      '1-2 周建立个人 Prompt 模板库，1-3 月沉淀对比实验',
      '配套真实政务与商业项目 AI 提效验收清单',
    ],
  },
];

/** 龙御常年亲测好用的真实 AI 设计与编程工具箱（含真实官方入口） */
export const AI_TOOLS: AiToolItem[] = [
  {
    id: 'tool-01',
    code: 'AI-01',
    name: 'v0.dev',
    category: 'AI 生成与编程',
    status: '主力推荐',
    summary: 'Vercel 出品的 AI UI 生成器：用一句话或截图 5 分钟拿到可运行的 React + Tailwind 组件代码，按组件级生成最稳。',
    stack: ['React', 'Tailwind', '截图转代码'],
    url: 'https://v0.dev',
    snippet: '按组件级描述精确圆角、字号与状态，拿到初版后再交由代码代理接手业务逻辑。',
  },
  {
    id: 'tool-02',
    code: 'AI-02',
    name: '星流 Xingliu.art',
    category: 'AI 设计平台',
    status: '国内直连',
    summary: 'LiblibAI 一站式 AI 设计平台，Image-2 中文渲染精准，支持元素一键拆透明 PNG、样机预览与点选对话修图。',
    stack: ['Image-2', '元素拆分', '中文优化'],
    url: 'https://www.xingliu.art/',
    snippet: '批量出运营素材与多语言版本极快，元素拆分直接解救 PPT 与海报二次排版。',
  },
  {
    id: 'tool-03',
    code: 'AI-03',
    name: 'RunningHub',
    category: 'AI 设计平台',
    status: '云端工作流',
    summary: '云端 ComfyUI 全链路创作平台，9000+ 预置节点，打开网页即可跑 LOGO→VI→海报→包装→视频，免本地部署。',
    stack: ['ComfyUI', '品牌全链路', '无需显卡'],
    url: 'https://www.runninghub.cn/',
    snippet: '推荐“RunningHub 批量出概念与材质素材 + 专业设计工具精修”的黄金组合。',
  },
  {
    id: 'tool-04',
    code: 'AI-04',
    name: '堆友 D.Design',
    category: 'AI 设计平台',
    status: '高频参考',
    summary: '阿里设计团队打造的 AI 设计生产力平台，覆盖品质、效率、技能与商业变现，服务设计师全成长周期。',
    stack: ['3D 资产', 'AI 创作', '电商视觉'],
    url: 'https://d.design/',
    snippet: '日常找高质感 3D 图标素材与快速验证视觉风格方向的顺手入口。',
  },
  {
    id: 'tool-05',
    code: 'DEV-01',
    name: 'TRAE Solo / Codex',
    category: 'AI 生成与编程',
    status: '日常主力',
    summary: 'AI 原生编程工作台与代码智能体，直接读写本地文件、跑构建命令、预览交互界面，一句话推动设计稿变真品。',
    stack: ['全栈编程', '本地调度', '自动部署'],
    url: 'https://www.trae.com',
    snippet: '复杂任务先切 Plan 模式核对拆解方案，确认结构无误后再放行编码，省一半返工。',
  },
  {
    id: 'tool-06',
    code: 'UI-01',
    name: 'OriginUI / ReactBits',
    category: '动效与前端组件',
    status: '动效宝库',
    summary: '基于 React 与 Tailwind 的高颜值开源动效组件库，内置上百种流动背景、粒子光效、文字与鼠标交互，复制即集成。',
    stack: ['微交互', 'SVG 动效', '开箱即用'],
    url: 'https://www.reactbits.dev/showcase',
    snippet: '搭配 Anime.js 轻量动效引擎，把平面设计师对节奏的直觉低成本落进前端代码。',
  },
  {
    id: 'tool-07',
    code: 'SYS-01',
    name: 'Figma AI / Claude Design',
    category: 'AI 设计平台',
    status: '核心协作',
    summary: '将品牌规范写成 Variables 与 Markdown 文档，配合 Figma Make、Check designs 与代码同步打通设计系统 AI 化。',
    stack: ['设计令牌', '规范检查', '设计转代码'],
    url: 'https://www.figma.com',
    snippet: '把品牌规范写进 AI 读得懂的结构化变量里，是 AI 原生设计师的基本功。',
  },
  {
    id: 'tool-08',
    code: 'OPS-01',
    name: 'QtScrcpy & 公众号导出助手',
    category: '效率与知识流',
    status: '开源神器',
    summary: '免费开源低延迟安卓投屏演示神器 QtScrcpy，搭配 WeChatArticleExporter 三步将文章转为 AI 可读的永久 Markdown 资产。',
    stack: ['低延迟投屏', '知识沉淀', '开源免费'],
    url: 'https://github.com/barry-ran/QtScrcpy',
    snippet: '移动端作品演示录屏零延迟无水印，内容沉淀一键喂给个人知识库长期复利。',
  },
];
