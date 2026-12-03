/**
 * 龙御（LongYu）个人站核心档案、五大入口卡匣、10 个跨行业真实代表作与精简个人经历配置
 * 说明：
 *   - 作品数据严格精选自旧站 282 个项目中的 10 个不同行业、不同领域、不同类型的王牌案例；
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

/** 作品档案库内每个作品对应的专属光学剖析配置 */
export interface InspectionProfile {
  modeCode: string;
  modeName: string;
  leftTag: string;
  rightTag: string;
  sliderHint: string;
  swatchTitle: string;
  swatchSub: string;
}

export interface ProjectCase {
  id: string;
  serial: string;
  title: string;
  subtitle: string;
  year: string;
  industry: string;
  category: string;
  role: string;
  /** 对应学科专属光学剖析叠加层类型 */
  posterVariant: 'bauhaus' | 'system' | 'kinetic' | 'luxury' | 'org' | 'vibecoding';
  /** 真实精选作品高清图片路径列表（主图 + 精选内页） */
  gallery: string[];
  inspection: InspectionProfile;
  summary: string;
  challenge: string;
  solution: string;
  metrics: { label: string; value: string }[];
  swatches: InkSwatch[];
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
    '深耕平面视觉、系统界面与带队实践，以 AI 写下 100 万+ 行代码直达产品落地。拖入下方卡匣，开启专属视口。',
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
    badge: '10 行业精选真品',
    title: '作品档案库',
    subtitle: '信用门户 · AI 应用 · 大屏 · 移动端 · 品牌印刷',
    countTag: '10 件跨行业代表作',
    viewportCode: 'OPTIC-ARCHIVE',
    viewportName: '跨行业真实作品与光学剖析馆',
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
    subtitle: '精选 10 个 AI 编程独立项目与实景画廊',
    countTag: '10 项真实实验',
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
    subtitle: '手工皂改版 · 3 款 AI 改图横评 · 范式转移',
    countTag: '6 篇原创长文',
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

/**
 * 精选 10 个不同行业、不同领域、不同类型的真实代表作品（严选自原站 282 个项目）
 * 涵盖：信用门户、AI 治理应用、公卫大屏、民生移动端、招商看板、设计系统、品牌 VI、教育印刷折页、线下大型展板、海洋生态演示视觉
 */
export const PROJECT_CASES: ProjectCase[] = [
  {
    id: 'real-01',
    serial: '01 / 门户',
    title: '信用北京网站升级 · AI 交互原型竞标代表作',
    subtitle: '公共信用体系 × PC 旗舰门户 × 信用画像交互升级',
    year: '2026',
    industry: '公共信用',
    category: '大型 PC 门户',
    role: '主创视觉 & AI 交互原型实践',
    posterVariant: 'system',
    gallery: [
      './media/portfolio/p01-credit-beijing/v01.jpg',
      './media/portfolio/p01-credit-beijing/v02.jpg',
      './media/portfolio/p01-credit-beijing/v03.jpg',
    ],
    inspection: {
      modeCode: 'UI-TOKENS',
      modeName: '门户栅格红线与组件令牌解剖',
      leftTag: '12 栏栅格与组件令牌红线',
      rightTag: '信用北京真实作品画面',
      sliderHint: '左右拉动对比真实作品图与界面栅格红线解剖视图',
      swatchTitle: '政务门户核心色板 · 点击复制',
      swatchSub: '公信力蓝红主色体系',
    },
    summary:
      '首都级公共信用服务门户全面升级，打破传统政务网站沉闷堆砌的旧貌。项目竞标阶段首次采用 AI 编程直接交付可交互「信用画像」真品原型，最终助力成功中标。',
    challenge:
      '信息体量庞大、政务规范严谨，以往静态效果图很难在汇报现场让评委直观感受到“信用查询—信用画像—惠企服务”的流畅体验。',
    solution:
      '建立高辨识度的首屏聚焦检索架构，并以 AI 编写高保真前端交互原型现场演示动效与状态反馈，将交付周期从 1 个月压缩至 1 周。',
    metrics: [
      { label: 'AI 编码承担率', value: '80%' },
      { label: '初版交付提速', value: '4 倍' },
      { label: '商业成果', value: '成功中标' },
    ],
    swatches: [
      { name: '公信深蓝', hex: '#1B4B9C', meta: '主导航与品牌底色' },
      { name: '京城朱红', hex: '#C92A2A', meta: '重点政策与警示标识' },
      { name: '宣纸灰白', hex: '#F4F6FA', meta: '内容阅读承托面' },
      { name: '数据青蓝', hex: '#1677FF', meta: '交互按钮与高亮态' },
    ],
  },
  {
    id: 'real-02',
    serial: '02 / AI应用',
    title: '九小政 AI 项目 · 基层社会治理智能助手',
    subtitle: 'AI 智能体对话工作台 × 基层业务场景落地',
    year: '2025',
    industry: 'AI 智慧治理',
    category: 'AI 应用界面',
    role: '主责交互与界面架构',
    posterVariant: 'vibecoding',
    gallery: [
      './media/portfolio/p02-jiuxiaozheng-ai/v01.jpg',
      './media/portfolio/p02-jiuxiaozheng-ai/v02.jpg',
      './media/portfolio/p02-jiuxiaozheng-ai/v03.jpg',
    ],
    inspection: {
      modeCode: 'AI-CODE-XRAY',
      modeName: 'AI 意图链路与组件骨架透视',
      leftTag: '自然语言意图与组件骨架',
      rightTag: '九小政 AI 真实产品画面',
      sliderHint: '左右拉动透视对话流如何直连基层业务卡片与组件实现',
      swatchTitle: 'AI 应用交互色标 · 点击复制',
      swatchSub: '智能体状态与反馈体系',
    },
    summary:
      '面向基层网格员与政务一线人员的 AI 业务协同应用，将繁琐的政策检索、事件填报与台账汇总转化为清晰直观的对话式与卡片式交互体验。',
    challenge:
      '一线使用者年龄跨度大、习惯传统表单，纯聊天框式的 AI 界面学习成本高，难以直接嵌入真实业务审批流。',
    solution:
      '采用“自然语言引导 + 结构化业务结果卡片”的混合交互范式，既降低提问门槛，又确保生成数据可直接回写系统台账。',
    metrics: [
      { label: '覆盖场景', value: '10+ 业务流' },
      { label: '交互范式', value: '对话+卡片' },
      { label: '设计年份', value: '2025' },
    ],
    swatches: [
      { name: '智能靛蓝', hex: '#2B59FF', meta: 'AI 触发与聚焦态' },
      { name: '脉冲青光', hex: '#38BDF8', meta: '思考流与高亮提示' },
      { name: '纯净卡片', hex: '#FFFFFF', meta: '结构化结果载体' },
      { name: '深墨标题', hex: '#141B29', meta: '高对比信息层级' },
    ],
  },
  {
    id: 'real-03',
    serial: '03 / 大屏',
    title: '校园聚集性疫情态势 · 公共卫生大数据大屏',
    subtitle: '数智康育 × 空间地理态势感知 × 预警决策看板',
    year: '2025',
    industry: '公共卫生',
    category: '大数据可视化大屏',
    role: '大屏视觉总操刀',
    posterVariant: 'luxury',
    gallery: [
      './media/portfolio/p03-campus-dashboard/v01.jpg',
      './media/portfolio/p03-campus-dashboard/v02.jpg',
    ],
    inspection: {
      modeCode: 'MOTION-MAP',
      modeName: '大屏视觉动线与预警热区剖析',
      leftTag: '中心热区与视觉动线曲线',
      rightTag: '公卫大屏真实视觉画面',
      sliderHint: '左右拉动查看大屏中心地理焦点、预警热区与层级节奏',
      swatchTitle: '暗色态势大屏色系 · 点击复制',
      swatchSub: '长时值守低疲劳发光色板',
    },
    summary:
      '服务教育与疾控联动指挥中心的校园健康监测大屏，以高精度地图态势为核心，整合病例分布、趋势研判与重点校预警，兼顾视觉震撼与一秒读懂的决策效率。',
    challenge:
      '传统大屏容易沦为炫光图表堆砌，在应急指挥场景下关键预警指标反而被杂乱装饰淹没。',
    solution:
      '运用平面视觉的构图留白与克制荧光层级：正常数据压暗入背景，异常聚集态以高饱和警示色瞬时跳出，确保指挥大屏一目了然。',
    metrics: [
      { label: '整套大屏画面', value: '18 张深化' },
      { label: '适配分辨率', value: '超宽拼接屏' },
      { label: '核心价值', value: '秒级态势定位' },
    ],
    swatches: [
      { name: '指挥深空', hex: '#091529', meta: '大屏底层景深' },
      { name: '态势青蓝', hex: '#00D2FF', meta: '常规图表与地图边界' },
      { name: '预警琥珀', hex: '#FFB020', meta: '中级波动提示' },
      { name: '高危赤红', hex: '#FF4D4F', meta: '聚集性异常告警' },
    ],
  },
  {
    id: 'real-04',
    serial: '04 / 移动端',
    title: '2025 厦门全民医保 · C 端民生服务移动端',
    subtitle: '市民高频掌上办理 × 极简办事路径 × 适老化友好',
    year: '2025',
    industry: '民生医保',
    category: '移动端 App / 小程序',
    role: '核心界面与交互设计',
    posterVariant: 'luxury',
    gallery: [
      './media/portfolio/p04-medicare-app/v01.jpg',
      './media/portfolio/p04-medicare-app/v02.jpg',
      './media/portfolio/p04-medicare-app/v03.jpg',
    ],
    inspection: {
      modeCode: 'MOBILE-UX',
      modeName: '移动端触控热区与流程路径剖析',
      leftTag: '拇指热区与动效阻尼曲线',
      rightTag: '全民医保移动端真实界面',
      sliderHint: '左右拉动查看移动端高频触控热区与交互反馈设计',
      swatchTitle: '民生移动端暖意色板 · 点击复制',
      swatchSub: '高亲和力清晰阅读配色',
    },
    summary:
      '面向百万参保市民的掌上医保服务终端，围绕参保登记、待遇查询与家庭共济等高频刚需重构信息层级，让普通市民与长辈也能零障碍轻松办结。',
    challenge:
      '医保政策术语晦涩、业务入口繁杂，市民在手机端常因找不到入口或看不懂状态而中途放弃。',
    solution:
      '提炼“一屏直达核心办事”的大卡片布局，放大关键操作热区与清晰图标隐喻，以温暖通透的视觉消解政务办事的距离感。',
    metrics: [
      { label: '服务人群', value: '全年龄市民' },
      { label: '核心诉求', value: '高频零障碍' },
      { label: '项目年份', value: '2025' },
    ],
    swatches: [
      { name: '医保清蓝', hex: '#1677FF', meta: '主品牌与核心按钮' },
      { name: '安心碧绿', hex: '#10B981', meta: '参保正常状态标识' },
      { name: '暖橙关怀', hex: '#FA8C16', meta: '待办提醒与引导' },
      { name: '柔光浅底', hex: '#F5F7FA', meta: '舒适卡片底色' },
    ],
  },
  {
    id: 'real-05',
    serial: '05 / 招商看板',
    title: '数智宜商 · 重点招商项目主题决策看板',
    subtitle: '产业招商全周期追踪 × 复杂多维 B 端协同平台',
    year: '2025',
    industry: '产业经济招商',
    category: 'B 端业务看板',
    role: '核心页面定稿 & 视觉把关',
    posterVariant: 'system',
    gallery: [
      './media/portfolio/p05-investment-board/v01.jpg',
      './media/portfolio/p05-investment-board/v02.jpg',
      './media/portfolio/p05-investment-board/v03.jpg',
    ],
    inspection: {
      modeCode: 'B2B-GRID',
      modeName: '复杂业务看板信息密度与红线剖析',
      leftTag: '8pt 间距红线与数据卡片规范',
      rightTag: '重点招商看板真实画面',
      sliderHint: '左右拉动对比招商多维看板的真实界面与间距规范红线',
      swatchTitle: '商业数据看板色阶 · 点击复制',
      swatchSub: '高密度业务清晰区分色板',
    },
    summary:
      '聚焦城市重点产业招商落地全链路，打通线索储备、签约转化、拿地开工与投产达效等节点，为招商部门提供全景透视与项目督办工作台。',
    challenge:
      '业务字段极度密集，既有宏观金额统计又有微观项目进度卡点，极易排成令人窒息的传统表格后台。',
    solution:
      '将抽象报表重塑为模块化主题卡片与阶段进度仪表，严格执行 8pt 间距体系与数据对齐规则，在超高信息密度下保持呼吸感。',
    metrics: [
      { label: '输出页面', value: '20 张完整视图' },
      { label: '业务覆盖', value: '招商全生命周期' },
      { label: '设计聚焦', value: '数据一目了然' },
    ],
    swatches: [
      { name: '商务藏青', hex: '#1E3A8A', meta: '决策主视觉色' },
      { name: '增长翡翠', hex: '#059669', meta: '签约达标与正向增长' },
      { name: '金琥珀', hex: '#D97706', meta: '重点关注与督办态' },
      { name: '中性石板', hex: '#475569', meta: '辅助刻度与标签文字' },
    ],
  },
  {
    id: 'real-06',
    serial: '06 / 设计系统',
    title: 'ShareUI 3.0 · 企业级多端设计规范体系',
    subtitle: '原子组件库 × 研发协同规范 × 团队提效底盘',
    year: '2023',
    industry: '企业设计基建',
    category: '设计系统 / 规范',
    role: '设计组长 & 规范主导建设',
    posterVariant: 'org',
    gallery: [
      './media/portfolio/p06-shareui-system/v01.jpg',
      './media/portfolio/p06-shareui-system/v02.jpg',
      './media/portfolio/p06-shareui-system/v03.jpg',
    ],
    inspection: {
      modeCode: 'SYS-ARCH',
      modeName: '设计系统资产架构与产研协同拓扑',
      leftTag: '组件复用拓扑与研发协同流',
      rightTag: 'ShareUI 3.0 真实规范文档',
      sliderHint: '左右拉动观察设计规范如何支撑多业务线协同与研发复用',
      swatchTitle: 'ShareUI 核心令牌 · 点击复制',
      swatchSub: '跨产品线标准语义色',
    },
    summary:
      '历经 1.0 到 3.0 持续演进的企业级多端 UI 设计规范体系，统一色彩、字体、间距、表单、复杂列表与数据可视化标准，是带领团队高效交付多条产品线的核心底盘。',
    challenge:
      '几十个并行交付的政务与企业项目风格散乱、前端反复造轮子，新人设计师上手慢且走查成本极高。',
    solution:
      '建立从设计原则、基础令牌到高频业务模板的完整组件库，并与前端代码一一映射，让常规页面交给体系高效流转，把设计精力聚焦在关键创新页面。',
    metrics: [
      { label: '体系迭代', value: '1.0 → 3.0' },
      { label: '规范覆盖', value: 'Web + 移动端' },
      { label: '核心价值', value: '产研同源提效' },
    ],
    swatches: [
      { name: '体系主蓝', hex: '#1A5CFF', meta: '--brand-primary' },
      { name: '成功语义', hex: '#00B578', meta: '--color-success' },
      { name: '警示语义', hex: '#FF8F1F', meta: '--color-warning' },
      { name: '危险语义', hex: '#FA5151', meta: '--color-danger' },
    ],
  },
  {
    id: 'real-07',
    serial: '07 / 品牌VI',
    title: '大数据安全开放平台 · 完整品牌 VI 视觉识别',
    subtitle: '标志图形构型 × 色彩系统 × 导视与衍生应用规范',
    year: '2020',
    industry: '数据安全科技',
    category: '品牌 VI 视觉系统',
    role: '平面与品牌视觉主创',
    posterVariant: 'bauhaus',
    gallery: [
      './media/portfolio/p07-bigdata-vi/v01.jpg',
      './media/portfolio/p07-bigdata-vi/v02.jpg',
      './media/portfolio/p07-bigdata-vi/v03.jpg',
    ],
    inspection: {
      modeCode: 'BRAND-VI',
      modeName: '标志网格比例与印刷分色规范透视',
      leftTag: '四色分版与规范网格剖面',
      rightTag: '大数据平台 VI 真实手册页',
      sliderHint: '左右拉动查看品牌视觉系统的印刷工艺线与分色控制视角',
      swatchTitle: '品牌识别专色体系 · 点击复制',
      swatchSub: '科技感与安全感专色配比',
    },
    summary:
      '为政务大数据安全开放平台构建从 0 到 1 的品牌视觉识别系统，完整覆盖核心标志制图比例、中英文字体组合、辅助图形与办公/画册衍生应用。',
    challenge:
      '“数据安全开放”属于抽象技术概念，容易落入俗套的盾牌与锁头拼凑，缺乏大气现代的平台品牌记忆度。',
    solution:
      '运用严谨的几何模数重构数据流动与安全守护的视觉符号，输出 18 页完整 VI 应用规范，线上平台与线下印刷画册视觉高度统一。',
    metrics: [
      { label: 'VI 规范体量', value: '18 页完整手册' },
      { label: '应用范围', value: '线上+线下全覆盖' },
      { label: '底蕴体现', value: '深厚平面基因' },
    ],
    swatches: [
      { name: '数据深蓝', hex: '#0F3D91', meta: '品牌主识别色' },
      { name: '安全青绿', hex: '#00A896', meta: '开放流通辅助色' },
      { name: '精密银灰', hex: '#E2E8F0', meta: '物料留白基色' },
      { name: '炭墨黑', hex: '#181816', meta: '规范排印正文色' },
    ],
  },
  {
    id: 'real-08',
    serial: '08 / 印刷折页',
    title: '教育入学一件事 · 实体三折页印刷物料设计',
    subtitle: '民生教育服务 × 清晰办事流程信息图 × 印制规范',
    year: '2024',
    industry: '民生教育',
    category: '平面印刷 / 折页',
    role: '平面视觉与印前设计',
    posterVariant: 'bauhaus',
    gallery: [
      './media/portfolio/p08-edu-brochure/v01.jpg',
      './media/portfolio/p08-edu-brochure/v02.jpg',
    ],
    inspection: {
      modeCode: 'PRINT-FOLD',
      modeName: '3mm 出血线、折痕刀版与四色分版',
      leftTag: '出血刀版与四色套准标线',
      rightTag: '教育三折页真实平面成品',
      sliderHint: '左右拉动检视实体印刷折页的出血线、折痕结构与四色校准视角',
      swatchTitle: '印刷折页油墨色板 · 点击复制',
      swatchSub: 'CMYK 印前友好配色',
    },
    summary:
      '面向新生家长的“教育入学一件事”线下宣传指南三折页，将复杂的报名条件、线上操作步骤与时间节点转化为清晰亲切的图解版式，兼顾高颜值与家长一分钟看懂。',
    challenge:
      '线下发放给家长的政务折页通常密密麻麻全是红头文件文字，拿到手没人愿意细看，反而增加窗口咨询压力。',
    solution:
      '充分发挥多年平面排印与信息架构双修优势：按折叠阅读顺序编排“三步办理路径”，辅以清爽插画与高可读字号体系，实现美学与实用双赢。',
    metrics: [
      { label: '版面形式', value: '正反六面三折页' },
      { label: '阅读效率', value: '一分钟看懂流程' },
      { label: '交付标准', value: '300DPI 印前成品' },
    ],
    swatches: [
      { name: '晴空教育蓝', hex: '#2563EB', meta: '主版面亲和色调' },
      { name: '活力阳光黄', hex: '#F59E0B', meta: '重点时间节点标亮' },
      { name: '校园青绿', hex: '#10B981', meta: '流程步骤引导色' },
      { name: '纸面暖白', hex: '#FAF8F5', meta: '大面积清爽留白' },
    ],
  },
  {
    id: 'real-09',
    serial: '09 / 线下展陈',
    title: '公共信用专题展板 · 线下大型展陈排印视觉',
    subtitle: '大尺幅空间导览 × 巨幅数据信息排印 × 观摩会现场',
    year: '2024',
    industry: '大型会议展陈',
    category: '空间展板 / 海报',
    role: '主视觉与展陈排印设计',
    posterVariant: 'kinetic',
    gallery: [
      './media/portfolio/p09-credit-board/v01.jpg',
      './media/portfolio/p09-credit-board/v02.jpg',
      './media/portfolio/p09-credit-board/v03.jpg',
    ],
    inspection: {
      modeCode: 'TYPE-LAYOUT',
      modeName: '大尺幅排印骨骼、重心与字距透视',
      leftTag: '字形骨骼重心与版式网格',
      rightTag: '信用展板真实成品视觉',
      sliderHint: '左右拉动观察大尺幅展板的标题字形张力与远近阅读层级',
      swatchTitle: '展陈现场视觉色板 · 点击复制',
      swatchSub: '灯光环境下高反差喷绘色',
    },
    summary:
      '服务全国及省市级信用观摩会现场的系列大型专题展板，在真实展厅空间中兼顾 5 米外远观气势与 1 米内近读数据细节，展现扎实的平面大画面把控能力。',
    challenge:
      '展板内容涵盖多年建设成果与多维指标，文字多、数据杂，在现场灯光下若对比度和排版节奏失衡会显得杂乱廉价。',
    solution:
      '构建统一的顶部视觉眉题、醒目数据大字锚点与模块化图文栏位，形成秩序井然、庄重而不失现代感的系列化展陈墙面。',
    metrics: [
      { label: '系列展板', value: '7 幅成套体系' },
      { label: '使用场景', value: '高级别现场观摩' },
      { label: '设计特色', value: '远近双层可读' },
    ],
    swatches: [
      { name: '展陈深靛', hex: '#13316C', meta: '空间庄重主底色' },
      { name: '荣誉鎏金', hex: '#D49A3A', meta: '核心成果数据高亮' },
      { name: '主题赤红', hex: '#D93025', meta: '板块标题强调色' },
      { name: '高反差白', hex: '#FFFFFF', meta: '远距清晰标题字' },
    ],
  },
  {
    id: 'real-10',
    serial: '10 / 演示视觉',
    title: '海洋生态保护主题汇报 · 高规格演示视觉设计',
    subtitle: '生态环保叙事 × 沉浸式宽屏构图 × 视觉提案艺术',
    year: '2024',
    industry: '海洋生态环保',
    category: '高定演示 / PPT 视觉',
    role: '核心演示视觉主创',
    posterVariant: 'kinetic',
    gallery: [
      './media/portfolio/p10-ocean-ppt/v01.jpg',
      './media/portfolio/p10-ocean-ppt/v02.jpg',
      './media/portfolio/p10-ocean-ppt/v03.jpg',
    ],
    inspection: {
      modeCode: 'STORY-GRID',
      modeName: '叙事节奏网格与情绪视觉焦点剖析',
      leftTag: '宽屏视觉重心与排印骨骼',
      rightTag: '海洋生态演示真实画面',
      sliderHint: '左右拉动透视宽屏汇报画面的视觉聚焦、字号对比与留白秩序',
      swatchTitle: '海洋生态主题色板 · 点击复制',
      swatchSub: '自然生态沉浸色域',
    },
    summary:
      '面向大型生态环保成果汇报的高规格主题演示视觉，打破传统文档式 PPT 的枯燥感，以电影感海洋光影、精致信息图示与克制字排打造沉浸式讲述体验。',
    challenge:
      '汇报对象层级高、信息跨度大，需要在短短十几分钟内传递宏大的生态保护格局与扎实的数据说服力。',
    solution:
      '采用大画面跨页意境构图搭配极简核心金句排版，一页只讲透一个核心观点，让视觉直接成为演讲者的情绪放大器。',
    metrics: [
      { label: '画幅规格', value: '16:9 宽屏影院感' },
      { label: '主题领域', value: '海洋生态 / 乡村振兴' },
      { label: '视觉风格', value: '电影叙事排印' },
    ],
    swatches: [
      { name: '深海蔚蓝', hex: '#0B4F6C', meta: '海洋主题主基调' },
      { name: '碧波青绿', hex: '#14919B', meta: '生态活力过渡色' },
      { name: '晨光浪白', hex: '#F0F7F9', meta: '轻盈呼吸留白面' },
      { name: '礁石暖金', hex: '#E09F3E', meta: '核心指标提亮色' },
    ],
  },
];

/** 精简浓缩后的龙御真实 19 年个人经历年表（2007–2026，提炼自旧站 experience.html） */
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
