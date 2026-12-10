/**
 * 龙御（LongYu）个人站核心档案、五大入口卡匣与精简个人经历配置
 * 说明：
 *   - 8 大设计专业 × 46 件真实代表作已独立归档于 src/data/portfolioCatalog.ts（随作品档案库视口按需加载）；
 *   - 个人经历精炼浓缩 2007–2026 十九年真实职业演进；
 *   - 个人 IP 照片为旧站原图（手持瑞幸咖啡与佳能相机、全身贴满标签）。
 */

export type ThemeMode = 'swiss' | 'blueprint' | 'overprint' | 'wireframe';

export type PortalDeckType = 'portfolio' | 'ailab' | 'skills' | 'notes' | 'advisory';

export interface ThemeMeta {
  id: ThemeMode;
  code: string;
  name: string;
  subtitle: string;
  angle: number;
}

export interface InkSwatch {
  name: string;
  hex: string;
  meta: string;
}

/** 首页物理工作台大类入口卡匣定义 */
export interface PortalDeckItem {
  id: PortalDeckType;
  serial: string;
  badge: string;
  title: string;
  subtitle: string;
  countTag: string;
  viewportCode: string;
  viewportName: string;
  accentHex: string;
  swatches: string[];
  initialPose: { x: number; y: number; rotate: number };
  tidyIndex: number;
}

export interface ManagementPreset {
  id: string;
  name: string;
  values: [number, number, number, number];
}

export interface ExperienceMilestone {
  period: string;
  stage: string;
  focus: string;
  highlight: string;
}

export interface DesignerProfile {
  nameZh: string;
  nameEn: string;
  badgeTitle: string;
  tagline: string;
  yearsLabel: string;
  aiPracticeLabel: string;
  ipImageSrc: string;
  location: string;
  availability: string;
  dossierStats: { value: string; label: string }[];
  manifesto: string[];
  services: { title: string; desc: string; deliverable: string }[];
  contact: {
    email: string;
    wechat: string;
    city: string;
    studio: string;
  };
}

/** 四套可拧动切换的大师级视觉主题 */
export const THEME_MODES: ThemeMeta[] = [
  { id: 'swiss', code: '01', name: '瑞士秩序', subtitle: '特种棉纸 × 包豪斯精密刻度', angle: -135 },
  { id: 'blueprint', code: '02', name: '暗房蓝图', subtitle: '工程晒图 × 暗室校准荧光', angle: -45 },
  { id: 'overprint', code: '03', name: '实验套色', subtitle: '高饱和油墨叠印 × 海报张力', angle: 45 },
  { id: 'wireframe', code: '04', name: '极简骨架', subtitle: '纯粹界面线框 × 建筑剖面手稿', angle: 135 },
];

/** 龙御个人品牌核心档案（融入 2007–2026 真实履历基调与 IP 照片） */
export const DESIGNER_PROFILE: DesignerProfile = {
  nameZh: '龙御',
  nameEn: 'LongYu',
  badgeTitle: '10 年+ 视觉与界面实践者 · 带队管理 · AI 编程产品创造者',
  tagline:
    '深耕平面视觉、系统界面与带队实践，以 AI 写下 100 万+ 行代码直达产品落地。',
  yearsLabel: '10 年+ 设计生涯',
  aiPracticeLabel: '100 万+ 行 AI 协作代码',
  ipImageSrc: './media/ip-longyu-coffee-camera.png',
  location: '中国 · 厦门 / 远程全球协作',
  availability: '开放高端咨询 / 产品全案共创',
  dossierStats: [
    { value: '10 年+', label: '设计与界面生涯' },
    { value: '100 万+', label: 'AI 协作代码行数' },
    { value: '100+', label: '真实落地页面' },
    { value: '1 周', label: '初版交付（原需 1 个月）' },
  ],
  manifesto: [
    '先做加法，再做减法——清楚自己擅长什么，比盲目全能更重要。',
    '平面底子不是过去式，而是让界面视觉与配色脱颖而出的底层筹码。',
    '我不写代码，但我用 AI 写了 100 万+ 行：把想法到落地的距离从一个月缩到一个星期。',
  ],
  services: [
    {
      title: '品牌视觉与平面体系重塑',
      desc: '覆盖标志 VI、线下大型展板、实体折页印刷与高规格主题演示视觉，打造扎实品牌资产。',
      deliverable: '交付：视觉识别规范 / 印制落地方案 / 主题展示视觉',
    },
    {
      title: '复杂系统界面与可视化大屏',
      desc: '擅长信用门户、数据大屏、多端 B 端工作台与民生 C 端 App，兼顾高密度信息清晰度与惊艳视觉。',
      deliverable: '交付：核心界面定稿 / 组件设计规范 / 走查验收标准',
    },
    {
      title: 'AI 编程高保真原型与前端共创',
      desc: '用 AI 编程直接产出可操作的交互真品用于竞标与上线验证，让客户从“看 PPT”变成“亲手操作系统”。',
      deliverable: '交付：可运行交互原型 / 互动独立站 / 前端项目源码',
    },
    {
      title: '设计团队带队咨询与 AI 工作流升级',
      desc: '基于多年一线带组实战，协助团队建立组件复用体系、评审节奏与 AI 提效工作流。',
      deliverable: '交付：团队流程诊断 / AI 提效 SOP / 核心骨干陪跑',
    },
  ],
  contact: {
    email: 'longyu2037@agent.qq.com',
    wechat: 'ItsLongYu',
    city: '厦门 · 远程全球协作',
    studio: '龙御 · 秩序工坊',
  },
};

/** 首页物理工作台五大核心入口卡匣 */
export const PORTAL_DECKS: PortalDeckItem[] = [
  {
    id: 'portfolio',
    serial: 'DECK-01',
    badge: '8 大设计类型精选',
    title: '作品档案库',
    subtitle: 'AI 设计 · Web/移动 UI · 大屏 · VI · 平面 · 规范',
    countTag: '8 大类型 · 46 件真品',
    viewportCode: 'OPTIC-ARCHIVE',
    viewportName: '全设计学科精选作品馆',
    accentHex: '#E53E24',
    swatches: ['#E53E24', '#1A4BFF', '#D49A3A', '#181816'],
    initialPose: { x: 4, y: 50, rotate: -6 },
    tidyIndex: 0,
  },
  {
    id: 'ailab',
    serial: 'DECK-02',
    badge: '实验项目舱',
    title: 'AI 实验室',
    subtitle: '精选 9 个 AI 编程独立项目与实景画廊',
    countTag: '8 项真实实验',
    viewportCode: 'VIBE-LAB-OS',
    viewportName: 'AI 网页编程实验发射台',
    accentHex: '#0EA5E9',
    swatches: ['#0F141C', '#38BDF8', '#10B981', '#F97316'],
    initialPose: { x: 23, y: 55, rotate: 4 },
    tidyIndex: 1,
  },
  {
    id: 'skills',
    serial: 'DECK-03',
    badge: '实测工具与技能',
    title: 'AI 工具 & Skill 库',
    subtitle: '开源 Skill 技能包 × 8 款亲测 AI 工具外链',
    countTag: '4 技能 · 8 实测工具',
    viewportCode: 'SKILL-VAULT',
    viewportName: '开源 Skill 与实测工具装配舱',
    accentHex: '#10B981',
    swatches: ['#10B981', '#181816', '#38BDF8', '#F59E0B'],
    initialPose: { x: 42, y: 50, rotate: -3 },
    tidyIndex: 2,
  },
  {
    id: 'notes',
    serial: 'DECK-04',
    badge: '真实手记与测评',
    title: '设计与 AI 笔记',
    subtitle: '工具测评 · 创作实验 · 设计笔记 · 实操手记',
    countTag: '61 篇原创笔记',
    viewportCode: 'ATELIER-PRESS',
    viewportName: '龙御原创笔记季刊阅览室',
    accentHex: '#E6005A',
    swatches: ['#F5EED2', '#E6005A', '#1A4BFF', '#181816'],
    initialPose: { x: 61, y: 55, rotate: 5 },
    tidyIndex: 3,
  },
  {
    id: 'advisory',
    serial: 'DECK-05',
    badge: '品牌与组织共创',
    title: '商业咨询与方法论',
    subtitle: '全案视觉 × AI 真品原型 × 团队实践陪跑',
    countTag: '4 类合作蓝图',
    viewportCode: 'CO-CREATE-MAP',
    viewportName: '高端商业共创与协作蓝图',
    accentHex: '#D49017',
    swatches: ['#2B2B28', '#D49017', '#E53E24', '#224488'],
    initialPose: { x: 78, y: 49, rotate: -5 },
    tidyIndex: 4,
  },
];

export const EXPERIENCE_TIMELINE: ExperienceMilestone[] = [
  {
    period: '2024 — 2026',
    stage: '入局 AI Coding · 全面体系化交付',
    focus: 'AI + 设计全流程实践 · 公众号「龙御2037」',
    highlight:
      '从好奇试水到真实商业破局：用 AI 高保真交互原型拿下「信用北京」竞标，累计产出 100 万+ 行协作代码、100+ 落地页面，将原需 1 个月的初版周期压缩至 1 周，并沉淀个人知识与数字分身框架。',
  },
  {
    period: '2017 — 2024',
    stage: '政务与企业级系统深耕 · 带队管理实战',
    focus: '高级设计师 → 设计组组长（复杂系统 & 可视化大屏）',
    highlight:
      '将多年平面视觉与配色底子转化为界面核心壁垒，操刀全国较早落地的在线居住证、大型信用观摩会与政务可视化大屏；搭建多端设计规范体系，确立“核心高难度亲自定稿、常规页体系赋能团队”的带队节奏。',
  },
  {
    period: '2016',
    stage: '关键转折 · 冷静做减法',
    focus: '主动关掉工作室，专注软件系统 UI/UX',
    highlight:
      '看清“我擅长的是设计，不是经营公司”后主动关停独立工作室，入职软件公司「畅享」专攻政务体验设计，首年获评年度优秀设计师——这一步看似“后退”，却是后来跑得更快的关键拐点。',
  },
  {
    period: '2012 — 2016',
    stage: '独立创业 · 古米设计工作室',
    focus: '工作室主理人（品牌全案 / 平面印刷 / 网页 / UI）',
    highlight:
      '独立主理视觉工作室四年，服务企业年框客户与酒店品牌全案，完整打磨了从品牌识别、实体印刷到界面设计的全能功底，也切身体会到“什么都接”的天花板。',
  },
  {
    period: '2007 — 2012',
    stage: '入行起步与合伙创业',
    focus: '雅提斯广告（厦门） → 合伙创办天创世纪广告',
    highlight:
      '2007 年于厦门入行网页与平面广告设计，早年实操 Flash 动态交互，后合伙创业拓展至平面、网站与早期移动 App 设计，打下伴随整个职业生涯的平面审美底子。',
  },
];

/** 管理平衡沙盘四维定义 */
export const MANAGEMENT_AXES = [
  { key: 'craft', label: '视觉惊艳度', short: '视觉品质', desc: '审美突破与品牌溢价', color: '#E53E24' },
  { key: 'speed', label: '商业交付速度', short: '上线效率', desc: 'AI 提效与快速验证', color: '#1A4BFF' },
  { key: 'system', label: '系统规范严谨度', short: '体系规范', desc: '一致性与资产复用', color: '#D49017' },
  { key: 'health', label: '团队可持续度', short: '团队生态', desc: '成员进化与拒绝内耗', color: '#0F9D68' },
] as const;

/** 管理沙盘快捷经典工况预设 */
export const MANAGEMENT_PRESETS: ManagementPreset[] = [
  { id: 'balanced', name: '龙御黄金配比', values: [72, 66, 66, 70] },
  { id: 'rush', name: '盲目赶工模式', values: [34, 96, 28, 18] },
  { id: 'art', name: '纯艺术理想国', values: [98, 22, 42, 74] },
  { id: 'bureaucracy', name: '过度规范僵化', values: [40, 44, 96, 52] },
];

/** 根据四个维度推杆组合，实时生成龙御多年一线带队与 AI 时代破局诊断金句 */
export function evaluateManagementState(values: [number, number, number, number]): {
  status: 'optimal' | 'warning' | 'critical';
  badge: string;
  headline: string;
  insight: string;
  advice: string;
} {
  const [craft, speed, system, health] = values;

  if (health < 30) {
    return {
      status: 'critical',
      badge: '团队过载告警',
      headline: '透支设计师灵气换来的速度，下个季度就会连本带利还回去。',
      insight:
        '当团队长期深陷救火与通宵改稿，最优秀的设计师会先丧失好奇心，接着递交辞呈，留下的只有平庸的妥协。',
      advice:
        '龙御处方：用设计系统承接 70% 常规业务，并引入 AI 编程快速出原型，把团队珍贵的精力还给关键创意战役。',
    };
  }

  if (speed > 86 && craft < 45) {
    return {
      status: 'warning',
      badge: '平庸化风险',
      headline: '快到没有灵魂的产品，本质上是在高速制造数字垃圾。',
      insight:
        'AI 让“快”变得前所未有的廉价，但审美判断力与交互手感反而更加稀缺。用户绝不会因为早发两天就原谅粗糙体验。',
      advice: '龙御处方：用 AI 省下机械执行时间，把省出来的每一小时投入到核心触点的审美打磨与体验细节中。',
    };
  }

  if (craft > 88 && speed < 35) {
    return {
      status: 'warning',
      badge: '落地脱节提示',
      headline: '只活在静态画布里的惊艳，不是商业设计，是自嗨。',
      insight:
        '10 年+ 实战叠加近一年亲手用 AI 写下 100 万+ 行前端代码，让我更确信：能够真实运行、经得起客户指尖操作验证的方案才是好设计。',
      advice: '龙御处方：缩短画稿到代码的距离，把“惊艳”聚焦在 20% 关键记忆点上，直接用可运行真品验证市场。',
    };
  }

  if (system > 86 && craft < 48) {
    return {
      status: 'warning',
      badge: '规范僵化警报',
      headline: '规范是起跑线，不是用来锁死创意的牢笼。',
      insight:
        '见过太多团队沉迷写几百页死板规范，结果全线产品长得像同一份表格，彻底丢掉了让人心动的品牌锐气。',
      advice: '龙御处方：用 70% 刚性秩序托住下限，永远在体系里预留 30% 允许打破规则的“实验特区”。',
    };
  }

  if (craft >= 64 && speed >= 54 && system >= 58 && health >= 60) {
    return {
      status: 'optimal',
      badge: '高阶秩序稳态',
      headline: '核心高难度亲自定稿、常规页面体系流转、AI 加速真品验证——这正是理想节奏。',
      insight:
        '底层规范稳住一致性，AI 编程打通高速验证闭环，核心创意拉高品牌溢价。这是我带队与企业咨询始终追求的黄金平衡。',
      advice: '龙御注记：若你的品牌或产品团队正面临视觉升级或 AI 工作流转型，欢迎前往印票台撕票约谈。',
    };
  }

  return {
    status: 'optimal',
    badge: '动态权衡区间',
    headline: '知道该放弃什么，往往比拼命学什么更重要。',
    insight:
      '管理实践者的核心价值不在于头衔，而是在资源有限时，清楚地告诉团队此刻该死守什么审美底线、又该借助什么工具撬动效率。',
    advice: '龙御注记：试着把某个推子拉向极限，观察其余维度的物理反噬——这正是真实职场每天都在发生的力学博弈。',
  };
}

/** 活字纪念票印制机配置 */
export const TICKET_PATTERNS = [
  { id: 'grid', name: '瑞士网格', desc: '黄金比例坐标纹' },
  { id: 'wave', name: '声学波纹', desc: '等距同心律动纹' },
  { id: 'bauhaus', name: '包豪斯几何', desc: '三原色构图版画' },
] as const;

export const COOPERATION_TOPICS = [
  '高端品牌视觉与全案重塑',
  '复杂系统界面与可视化大屏',
  'AI 编程高保真原型与前端共创',
  '设计团队管理与 AI 提效陪跑',
] as const;
