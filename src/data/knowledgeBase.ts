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
  /** 动态实景循环封面视频路径（可选；配置后优先循环播放，并以 cover 静图作为首帧兜底） */
  coverVideo?: string;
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

/** AI 实验室：按从新到旧精选自「.AI实验室」的 9 个核心真实实验项目（56 / 53 / 51 / 48 / 44 / 37 / 34 / 32 / 30） */
export const AI_LAB_EXPERIMENTS: AiLabExperiment[] = [
  {
    id: 'lab-56',
    code: 'LAB-56',
    name: '万象格物（wxgw）· 数字互动艺术总馆',
    status: '运行中',
    year: '2026',
    cover: './media/lab/lab-56.png',
    coverVideo: './media/lab/lab-56.mp4',
    summary:
      '汇集《千峰青绿》《天工榫卯》《幽溟万米》《微芒擒纵》四座博物馆级中文互动艺术展馆——全站零外部重素材，纯算法实时渲染、物理互动与算法声景构筑四境气象，并支持高清典藏作品导出。',
    techStack: ['Three.js', 'WebGL 算法造境', '算法声景', 'Vite + TS'],
    highlightMetric: '四座互动展馆 · 零素材纯算法驱动',
    demoUrl: 'https://wxgw.longyu.icu/#/',
    repoUrl: '',
    codeNote: '从宋画分形青绿、三维爆炸拆解斗拱、11000m 深海生物到镂空陀飞轮机芯，验证 AI 编程触达数字艺术天花板的可能。',
  },
  {
    id: 'lab-53',
    code: 'LAB-53',
    name: '深海图志 · PELAGIC 交互式万米潜航',
    status: '运行中',
    year: '2026',
    cover: './media/lab/lab-53.png',
    coverVideo: './media/lab/lab-53.mp4',
    summary:
      '从海面鱼群潜入 11,000 米深海沟的交互式五层潜航档案站，完整覆盖日光、暮光、午夜、深渊与海沟五大海层；支持鼠标滚轮与滑杆自由下潜、海层直达跳转、本地潜航日志记录重访、Canvas 模拟声呐与浏览器合成环境音。',
    techStack: ['五层交互潜航舱', '潜航日志与重访', 'Canvas 模拟声呐', 'Web Audio 环境音'],
    highlightMetric: '0m → 11,000m 五大深海层沉浸潜航',
    demoUrl: 'https://shtz.longyu.icu/',
    repoUrl: 'https://github.com/shiyiup/longyu-shtz',
    codeNote: '纯原生 HTML/CSS/JS 零依赖构建：用极克制的暗海光学甲板、五层深度渐变与海月水母焦点，把枯燥的海洋深度科普做成电影级深潜观测体验。',
  },
  {
    id: 'lab-51',
    code: 'LAB-51',
    name: 'LONG STYLE 视觉库 · 策展白资产平台',
    status: '运行中',
    year: '2026',
    cover: './media/lab/lab-51.png',
    coverVideo: './media/lab/lab-51.mp4',
    summary:
      '面向 AI 原生创作者的策展白画廊级视觉资产平台，支持风格、主题、色彩、场景与热度多维组合筛选，每件收录作品自带精准色板解析与可复用的 AI 创作提示词。',
    techStack: ['策展白画廊', '多维色板检索', 'AI 提示词库', '单文件离线交付'],
    highlightMetric: '多维筛选 · 色板与提示词直出',
    demoUrl: '',
    repoUrl: '',
    codeNote: '强调「搜索即创作辅助」：用美术馆级留白与细腻排印承托视觉参考，让设计师秒速提炼可控的画面风格词。',
  },
  {
    id: 'lab-48',
    code: 'LAB-48',
    name: '万象集（VANSHIO）· 视觉风格资料库',
    status: '运行中',
    year: '2026',
    cover: './media/lab/lab-48.png',
    coverVideo: './media/lab/lab-48.mp4',
    summary:
      '“把看到的好东西，变成能复制的能力。”纯静态视觉风格资料库，收录手绘、材料、摄影、设计、艺术、光照、镜头、字体与色彩 9 大类、1,893 条词条与 62 个子画廊，支持全站联想搜索、多模型提示词一键复制、色彩五级阶调与深浅主题切换。',
    techStack: ['9 大类 1893 词条', '多模型即拷提示词', '色彩五级阶调', '零构建纯静态'],
    highlightMetric: '9 大类 · 1,893 项视觉资产 · 62 子画廊',
    demoUrl: 'https://wxj.longyu.icu',
    repoUrl: 'https://github.com/shiyiup/longyu-vanshio',
    codeNote: '全站无后端零构建依赖，双击 HTML 即可本地运行；提供桌面/移动端双向联动分类目录、本地收藏抽屉及 GPT Image / Midjourney / 即梦多套可直接复用的提示词。',
  },
  {
    id: 'lab-44',
    code: 'LAB-44',
    name: 'B 端 UIUX 全景控制台 · 组件库全解',
    status: '运行中',
    year: '2026',
    cover: './media/lab/lab-44.png',
    coverVideo: './media/lab/lab-44.mp4',
    summary:
      '面向 B 端研发与设计团队的一站式全景控制台，集成全局实时换肤、42 款核心组件全解百科、3D DOM 解剖与复合业务区块协同实验。',
    techStack: ['42 款组件全解', '3D DOM 解剖', '实时换肤引擎'],
    highlightMetric: '42 款核心组件 · 全景交互百科',
    demoUrl: '',
    repoUrl: '',
    codeNote: '打破枯燥静态组件文档，让设计师和前端能在同一控制台里解剖组件结构并实时换肤验证。',
  },
  {
    id: 'lab-37',
    code: 'LAB-37',
    name: '厦门图书馆智慧阅读驾驶舱 · 工作流实验',
    status: '实验真品',
    year: '2026',
    cover: './media/lab/lab-37.png',
    coverVideo: './media/lab/lab-37.mp4',
    summary:
      '从设计系统令牌（Design Tokens）、概念稿到 16:9 书香主题数据大屏的全链路 AI 工作流实验，支持多时间维度切换、ECharts 交互图表、两条业务下钻链及完整设计规范页。',
    techStack: ['ECharts 驾驶舱', 'Design Tokens', '多主题下钻分析', '设计→开发 SOP'],
    highlightMetric: '设计系统 + 书香大屏全链路落地',
    demoUrl: '',
    repoUrl: '',
    codeNote: '将设计规范文档、共享色彩变量与真实可下钻大屏沉淀为同一套工程底座，验证高质量大屏的可复用生产范式。',
  },
  {
    id: 'lab-34',
    code: 'LAB-34',
    name: '玖立国际控股 · 数字化互动品牌 VI 系统',
    status: '实验真品',
    year: '2026',
    cover: './media/lab/lab-34.png',
    coverVideo: './media/lab/lab-34.mp4',
    summary:
      '为全球能源咨询品牌打造的网页化互动 VI 视觉识别规范系统，完整涵盖标志结构网格、标准组合、禁用示例、品牌主辅色比例、字阶层级、办公衍生应用与 SVG 源文件下载中心。',
    techStack: ['数字化 VI 规范', '矢量制图网格', '色彩令牌体系', 'SVG 资源下载'],
    highlightMetric: '传统 PDF 手册 → 互动网页 VI 系统',
    demoUrl: '',
    repoUrl: '',
    codeNote: '打破品牌 VI 只能沉睡在厚重 PDF 里的惯例，用单页高质感静态站让客户随时在线查阅规范、一键复制色值与下载矢量标志。',
  },
  {
    id: 'lab-32',
    code: 'LAB-32',
    name: '痕迹 · Traces 全球三十年数据可视化',
    status: '运行中',
    year: '2026',
    cover: './media/lab/lab-32.png',
    coverVideo: './media/lab/lab-32.mp4',
    summary:
      '“这个世界发生过的事，都会留下痕迹，而最诚实的是数字。”一座收录 48 条痕迹、5 大类别、跨越 1996—2026 三十年时间轴的量化数据艺术站。',
    techStack: ['数据叙事', '48 条三十年轴', '1196 节点可视化'],
    highlightMetric: '30 年时间轴 · 1196 数据节点',
    demoUrl: 'https://trace.aidesignlab.cc/',
    repoUrl: '',
    codeNote: '用极简克制的视觉韵律讲述人类三十年的技术与社会变迁，兼顾桌面端沉浸与移动端响应。',
  },
  {
    id: 'lab-30',
    code: 'LAB-30',
    name: 'Vibe Coding 急诊室',
    status: '运行中',
    year: '2026',
    cover: './media/lab/lab-30.png',
    coverVideo: './media/lab/lab-30.mp4',
    summary:
      '专治「说不出来的毛病」！面向有审美但不懂技术黑话的 AI 创作者，按 7 大科室整理 77 条视觉与交互“症状处方”，帮你精准给 AI 下指令。',
    techStack: ['7 科 77 条处方', 'AI 沟通词典', '症状诊断'],
    highlightMetric: '7 大科室 · 77 条精准处方',
    demoUrl: 'https://vibe-er.aidesignlab.cc/',
    repoUrl: '',
    codeNote: '把设计师的隐性审美直觉翻译成 AI 一听就懂的专业术语，消除反复返工的沟通内耗。',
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
