import { InkSwatch } from './designerProfile';

/** 单个精选作品项目（单张代表封面图 + 右侧完整联动复盘） */
export interface PortfolioProjectItem {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  domainTag: string;
  role: string;
  cover: string;
  summary: string;
  challenge: string;
  solution: string;
  metrics: { label: string; value: string }[];
  swatches: InkSwatch[];
}

/** 作品档案库一级设计专业类型 */
export interface PortfolioCategoryGroup {
  id: string;
  code: string;
  name: string;
  tagline: string;
  accentHex: string;
  projects: PortfolioProjectItem[];
}

/**
 * 龙御（LongYu）作品档案库 · 8 大设计专业类型 × 46 件真实代表作
 * 分类维度：AI 设计 / Web & B 端 UI / 移动端 UI / 可视化大屏 / VI 与标志 / 平面与展陈 / 高定演示 / 设计系统
 */
export const PORTFOLIO_CATEGORIES: PortfolioCategoryGroup[] = [
  {
    id: 'ai',
    code: 'TYPE-01',
    name: 'AI 设计',
    tagline: 'AI 智能体对话工作台、AI 交互原型与智能业务应用',
    accentHex: '#2B59FF',
    projects: [
      {
        id: 'ai-1',
        title: '信用北京网站升级 · AI 原型竞标',
        subtitle: '首都公共信用门户 × AI 编程高保真交互原型',
        year: '2026',
        domainTag: 'AI 交互原型',
        role: '主创视觉 & AI 原型实践',
        cover: './media/portfolio/ai/p-1.jpg',
        summary:
          '首都级公共信用服务门户全面升级，竞标阶段首次采用 AI 编程直接交付可操作的「信用画像」真品交互原型，最终助力团队一举中标。',
        challenge:
          '静态设计稿很难在汇报现场让评委直观感受到“信用查询—信用画像—惠企服务”的丝滑体验与状态反馈。',
        solution:
          '重构聚焦式首屏检索架构，并用 AI 编写高保真前端原型现场实操演示，将初版交付周期从 1 个月压缩至 1 周。',
        metrics: [
          { label: '交付提速', value: '4 倍提效' },
          { label: '整套页面', value: '32 张定稿' },
          { label: '商业结果', value: '成功中标' },
        ],
        swatches: [
          { name: '亮朱红', hex: '#D8120E', meta: '画面主色' },
          { name: '雅蔚蓝', hex: '#668BB8', meta: '视觉辅色' },
          { name: '云雾浅灰', hex: '#C6B7B9', meta: '点缀亮色' },
          { name: '浅琥珀金', hex: '#F1EAD9', meta: '承托基色' },
        ],
      },
      {
        id: 'ai-6',
        title: '九小政 AI 智能助手',
        subtitle: '基层社会治理智能体对话工作台 × 业务闭环落地',
        year: '2025',
        domainTag: 'AI 智能体 UI',
        role: '主责交互与界面架构',
        cover: './media/portfolio/ai/p-6.jpg',
        summary:
          '面向基层一线人员的 AI 业务协同智能体，将政策检索、事件填报与台账汇总转化为自然对话 + 结构化业务卡片的混合交互体验。',
        challenge:
          '一线人员年龄跨度大，纯聊天窗口式的 AI 学习门槛高且难以直接回写正式审批业务台账。',
        solution:
          '设计“自然语言意图引导 + 结构化业务结果卡”范式，零门槛提问的同时直接产出可入库业务数据。',
        metrics: [
          { label: '交互范式', value: '对话+卡片' },
          { label: '覆盖场景', value: '10 套流程' },
          { label: '项目年份', value: '2025' },
        ],
        swatches: [
          { name: '亮蔚蓝', hex: '#296CBD', meta: '画面主色' },
          { name: '雅蔚蓝', hex: '#6494CD', meta: '视觉辅色' },
          { name: '浅蔚蓝', hex: '#AAC5E1', meta: '点缀亮色' },
          { name: '宣纸亮白', hex: '#FFFFFF', meta: '承托基色' },
        ],
      },
      {
        id: 'ai-17',
        title: '智慧思明 AI 网格员工作台',
        subtitle: '社区服务 AI 协理 × 实时语音录入与派单演示',
        year: '2025',
        domainTag: 'AI 社区协理',
        role: 'AI 体验与视觉主创',
        cover: './media/portfolio/ai/p-17.jpg',
        summary:
          '聚焦社区网格员日常巡查与居民诉求处置，通过 AI 自动识别工单要素、匹配处置建议并一键派单，显著减轻基层填表负担。',
        challenge:
          '需要向主管领导和基层骨干同时直观演示“AI 如何真帮网格员省时间”，而不是停留在概念炫技。',
        solution:
          '以清晰的分栏对比呈现“对话输入 → AI 要素抽取 → 自动生成工单”全链路，视觉克制极具说服力。',
        metrics: [
          { label: '应用定位', value: '社区助手' },
          { label: '体验重点', value: '要素自动抽取' },
          { label: '项目年份', value: '2025' },
        ],
        swatches: [
          { name: '深蔚蓝', hex: '#022654', meta: '画面主色' },
          { name: '亮蔚蓝', hex: '#265BA4', meta: '视觉辅色' },
          { name: '亮蔚蓝', hex: '#036DE7', meta: '点缀亮色' },
          { name: '雅蔚蓝', hex: '#78A7DB', meta: '承托基色' },
        ],
      },
      {
        id: 'ai-22',
        title: '西安碑林区 AI 网格员应用',
        subtitle: '城市级 AI 基层赋能 × 拟人化助手视觉与对话体验',
        year: '2025',
        domainTag: 'AI 视觉与交互',
        role: '视觉定调与界面设计',
        cover: './media/portfolio/ai/p-22.jpg',
        summary:
          '为西安碑林区定制的 AI 网格员数字助手形象与应用界面，把枯燥的基层业务查询、法规指引与事件研判变得亲切高效。',
        challenge:
          '政务工具往往冰冷生硬，如何在专业可信的基础上赋予 AI 助手鲜明的辨识度与交互亲和力。',
        solution:
          '结合专属 AI 视觉符号与简洁明快的意图快捷卡片，让基层人员点一下就能唤起高频智能服务。',
        metrics: [
          { label: '服务区域', value: '西安碑林区' },
          { label: '视觉特色', value: '亲和形象' },
          { label: '项目年份', value: '2025' },
        ],
        swatches: [
          { name: '亮蔚蓝', hex: '#57BAFA', meta: '画面主色' },
          { name: '亮碧青', hex: '#07B6B1', meta: '视觉辅色' },
          { name: '云雾浅灰', hex: '#DADAD5', meta: '点缀亮色' },
          { name: '石板中灰', hex: '#ABA9A5', meta: '承托基色' },
        ],
      },
      {
        id: 'ai-39',
        title: '就业 AI 精品应用',
        subtitle: '智能人岗匹配 × 对话式求职简历与政策推送',
        year: '2024',
        domainTag: 'AI 民生应用',
        role: '界面架构主创',
        cover: './media/portfolio/ai/p-39.jpg',
        summary:
          '面向求职者与公共就业服务的 AI 精品终端，支持自然语言描述求职意向，由 AI 实时推荐适配岗位、生成简历优化建议与补贴指南。',
        challenge:
          '传统招聘筛选条件多、求职者填表流失率高，亟需更自然直观的智能化找工作入口。',
        solution:
          '围绕“聊两句就出精准岗位卡”的轻盈体验，重构移动端 AI 对话卡片与岗位匹配度可视化条。',
        metrics: [
          { label: '核心能力', value: '人岗匹配' },
          { label: '产品形态', value: '对话式应用' },
          { label: '项目年份', value: '2024' },
        ],
        swatches: [
          { name: '亮蔚蓝', hex: '#1675E7', meta: '画面主色' },
          { name: '亮蔚蓝', hex: '#5A9CFD', meta: '视觉辅色' },
          { name: '浅蔚蓝', hex: '#D7E7FD', meta: '点缀亮色' },
          { name: '亮暖橙', hex: '#F5A751', meta: '承托基色' },
        ],
      },
      {
        id: 'ai-8',
        title: '医保支付资格智管产品化',
        subtitle: '智能线索研判 × 异常行为预警 × 30 套产品界面',
        year: '2025',
        domainTag: 'AI 辅助监管',
        role: '产品化视觉主创',
        cover: './media/portfolio/ai/p-8.jpg',
        summary:
          '结合智能规则引擎与风险评分模型，实现医保违规线索自动研判、记分预警与复核闭环的标准产品化工作台。',
        challenge:
          '业务流长且风险指标密集，需将算法输出的研判依据清晰透明地呈现给监管审核人员。',
        solution:
          '打造高一致性风险档案与记分仪表板，30 套页面完整覆盖从线索发现到复核归档全流程。',
        metrics: [
          { label: '整套规模', value: '30 张核心' },
          { label: '产品定位', value: '产品化交付' },
          { label: '项目年份', value: '2025' },
        ],
        swatches: [
          { name: '亮蔚蓝', hex: '#1B65B8', meta: '画面主色' },
          { name: '浅蔚蓝', hex: '#9CC3E7', meta: '视觉辅色' },
          { name: '亮蔚蓝', hex: '#3CA0F6', meta: '点缀亮色' },
          { name: '宣纸亮白', hex: '#FAFBFC', meta: '承托基色' },
        ],
      },
    ],
  },
  {
    id: 'webui',
    code: 'TYPE-02',
    name: 'Web 与 B 端 UI',
    tagline: '复杂业务中台、产业招商工作台与专业数据开发工具',
    accentHex: '#1D4ED8',
    projects: [
      {
        id: 'ui-26',
        title: '数智宜商 · 重点招商主题看板',
        subtitle: '产业招商全周期追踪 × 复杂多维 B 端决策平台',
        year: '2025',
        domainTag: 'B 端业务看板',
        role: '核心页面定稿 & 视觉把关',
        cover: './media/portfolio/webui/p-26.jpg',
        summary:
          '聚焦城市重点产业招商落地全链路，打通线索储备、签约转化、拿地开工与投产达效等节点，提供全景透视与督办工作台。',
        challenge:
          '业务字段极度密集，既有宏观金额统计又有微观项目卡点，极易排成令人窒息的传统报表后台。',
        solution:
          '重塑为模块化主题卡片与阶段进度仪表，严格执行 8pt 间距体系，在超高密度下保持舒展呼吸感。',
        metrics: [
          { label: '输出规模', value: '20 张视图' },
          { label: '设计聚焦', value: '高密秩序' },
          { label: '项目年份', value: '2025' },
        ],
        swatches: [
          { name: '深蔚蓝', hex: '#0C1955', meta: '画面主色' },
          { name: '亮蔚蓝', hex: '#254CCB', meta: '视觉辅色' },
          { name: '亮蔚蓝', hex: '#03A3FD', meta: '点缀亮色' },
          { name: '亮朱红', hex: '#B5371A', meta: '承托基色' },
        ],
      },
      {
        id: 'ui-27',
        title: '集美招商三期 · PC 端工作台',
        subtitle: '产业链精准招商 × 企业画像与跟进协同系统',
        year: '2025',
        domainTag: '企业级 PC 端',
        role: '核心界面主创',
        cover: './media/portfolio/webui/p-27.jpg',
        summary:
          '整合产业链图谱、意向企业画像、招商线索跟进记录与载体空间匹配，显著提升一线招商团队的成单转化效率。',
        challenge:
          '三期叠加了大量历史功能与新增分析需求，需要重构统一信息秩序并优化长链路跟进体验。',
        solution:
          '构建统一的企业全景详情框架与时间轴记录，强化投资额与关键落地节点的直观视觉对比。',
        metrics: [
          { label: '迭代输出', value: '18 套界面' },
          { label: '核心体验', value: '企业全景画像' },
          { label: '项目年份', value: '2025' },
        ],
        swatches: [
          { name: '亮蔚蓝', hex: '#0199DD', meta: '画面主色' },
          { name: '宣纸亮白', hex: '#FBFBFC', meta: '视觉辅色' },
          { name: '石板中灰', hex: '#787979', meta: '点缀亮色' },
          { name: '玄墨深黑', hex: '#323639', meta: '承托基色' },
        ],
      },
      {
        id: 'ui-28',
        title: 'CZ 产业扶持系统升级',
        subtitle: '免申即享 × 惠企政策精准匹配与兑现门户',
        year: '2025',
        domainTag: 'Web 惠企门户',
        role: '视觉升级总操刀',
        cover: './media/portfolio/webui/p-28.jpg',
        summary:
          '面向辖区企业的产业扶持政策申报与资金兑现门户升级，让企业像浏览精选商品一样直观匹配可享政策并追踪拨付进度。',
        challenge:
          '政策原文晦涩难懂、申报条件繁杂，企业主往往不清楚自己能享受哪些扶持条款。',
        solution:
          '采用清爽友好的政策标签卡片与清晰进度条引导，大幅提升政策触达率与申报完成度。',
        metrics: [
          { label: '核心页面', value: '15 套页面' },
          { label: '体验升级', value: '政策一目了然' },
          { label: '项目年份', value: '2025' },
        ],
        swatches: [
          { name: '亮蔚蓝', hex: '#136AFD', meta: '画面主色' },
          { name: '亮蔚蓝', hex: '#64BAF8', meta: '视觉辅色' },
          { name: '宣纸亮白', hex: '#F5F9FE', meta: '点缀亮色' },
          { name: '雅蔚蓝', hex: '#768898', meta: '承托基色' },
        ],
      },
      {
        id: 'ui-47',
        title: '大数据集成工作台',
        subtitle: '低代码 ETL 节点画布 × 数据开发与调度 IDE',
        year: '2024',
        domainTag: '专业工具 UI',
        role: '复杂工具界面设计',
        cover: './media/portfolio/webui/p-47.jpg',
        summary:
          '面向数据工程师的可视化数据集成开发平台，涵盖数据源管理、ETL 节点画布编排、调度监控与数据血缘追踪。',
        challenge:
          '专业开发工具元素密度极高，画布连线、属性抽屉与执行日志极易相互挤压干扰。',
        solution:
          '建立克制高精度的灰阶界面层级，仅用高辨识语义色标注任务运行态与断点告警。',
        metrics: [
          { label: '核心视图', value: '10 套界面' },
          { label: '界面类型', value: '可视化 ETL' },
          { label: '项目年份', value: '2024' },
        ],
        swatches: [
          { name: '深蔚蓝', hex: '#031236', meta: '画面主色' },
          { name: '亮蔚蓝', hex: '#0981BC', meta: '视觉辅色' },
          { name: '亮蔚蓝', hex: '#7AC7EA', meta: '点缀亮色' },
          { name: '宣纸亮白', hex: '#FBFBFC', meta: '承托基色' },
        ],
      },
      {
        id: 'ui-44',
        title: '信用市区一体化业务中台',
        subtitle: '市级统筹 × 区级协同的高频审核工作台',
        year: '2024',
        domainTag: '多级协同中台',
        role: '界面架构与定稿',
        cover: './media/portfolio/webui/p-44.jpg',
        summary:
          '打通市、区两级数据归集、双公示核查与联合奖惩流转的一体化业务中台，兼顾宏观总览与日常高频审核效率。',
        challenge:
          '角色权限差异大、业务表单字段多，亟需一套逻辑清晰且降低误操作率的统一工作台界面。',
        solution:
          '梳理高频任务直达入口与规整栅格，统一状态徽标与异常预警规范，显著减轻跨层级操作负担。',
        metrics: [
          { label: '核心界面', value: '7 套工作台' },
          { label: '设计体系', value: 'ShareUI' },
          { label: '项目年份', value: '2024' },
        ],
        swatches: [
          { name: '亮蔚蓝', hex: '#569BF3', meta: '画面主色' },
          { name: '亮碧青', hex: '#0BF6EE', meta: '视觉辅色' },
          { name: '浅蔚蓝', hex: '#96CAF3', meta: '点缀亮色' },
          { name: '宣纸亮白', hex: '#F6FBFE', meta: '承托基色' },
        ],
      },
      {
        id: 'ui-11',
        title: '同安矛盾纠纷多元调解平台',
        subtitle: '29 套协同处置工单 × 基层全闭环流转 UI',
        year: '2025',
        domainTag: '工单协同 UI',
        role: '核心页面定稿 & 把关',
        cover: './media/portfolio/webui/p-11.jpg',
        summary:
          '聚焦基层事件快分拨与闭环调解的数字协同平台，串联事件上报、多部门联调审阅与回访归档全过程。',
        challenge:
          '调解节点多、附件材料杂，工作人员日常需并行处理大量工单，界面必须做到“一眼辨轻重”。',
        solution:
          '强化时限倒计时与级别色标系统，优化双栏审阅详情页并将高频处置按钮固定在顺手位置。',
        metrics: [
          { label: '输出界面', value: '29 套流程' },
          { label: '体验重点', value: '高频工单提效' },
          { label: '项目年份', value: '2025' },
        ],
        swatches: [
          { name: '雅暖橙', hex: '#B7988A', meta: '画面主色' },
          { name: '雅朱红', hex: '#866559', meta: '视觉辅色' },
          { name: '玄墨深黑', hex: '#040303', meta: '点缀亮色' },
          { name: '云雾浅灰', hex: '#E5E5E5', meta: '承托基色' },
        ],
      },
    ],
  },
  {
    id: 'mobile',
    code: 'TYPE-03',
    name: '移动端 UI',
    tagline: '百万民生 App、高频小程序与基层掌上移动办公体验',
    accentHex: '#10B981',
    projects: [
      {
        id: 'mob-5',
        title: '2025 厦门全民医保 · 移动端',
        subtitle: '百万市民掌上办理 × 极简路径 × 适老化友好',
        year: '2025',
        domainTag: 'C 端民生 App',
        role: '核心界面与交互设计',
        cover: './media/portfolio/mobile/p-5.jpg',
        summary:
          '面向百万参保市民的掌上医保服务终端，围绕参保登记、待遇查询与家庭共济重构层级，让普通市民与长辈零障碍轻松办结。',
        challenge:
          '医保术语晦涩、入口繁杂，市民在手机端常因找不到入口或看不懂办理状态而中途放弃。',
        solution:
          '提炼“一屏直达核心办事”大卡片结构，放大关键操作热区与直白图标隐喻，以温暖视觉消解距离感。',
        metrics: [
          { label: '服务人群', value: '全年龄段市民' },
          { label: '设计亮点', value: '适老化大热区' },
          { label: '项目年份', value: '2025' },
        ],
        swatches: [
          { name: '雅蔚蓝', hex: '#48749C', meta: '画面主色' },
          { name: '深蔚蓝', hex: '#042847', meta: '视觉辅色' },
          { name: '宣纸亮白', hex: '#FCFCFD', meta: '点缀亮色' },
          { name: '雅朱红', hex: '#CBACB5', meta: '承托基色' },
        ],
      },
      {
        id: 'mob-16',
        title: '数智网格员小程序',
        subtitle: '基层移动巡查 × 单手拇指快捷上报与处置',
        year: '2025',
        domainTag: '微信小程序',
        role: '移动端主创设计',
        cover: './media/portfolio/mobile/p-16.jpg',
        summary:
          '面向户外巡查场景的基层数智网格员小程序，主打随手拍上报、定位打卡、语音转文字录入与待办一键流转。',
        challenge:
          '户外强光环境与单手操作场景下，小字密排的传统表单极易误触且录入效率低下。',
        solution:
          '提升文字与按钮对比度，底部突出核心一键上报触发区，把高频巡查动作压缩至两步完成。',
        metrics: [
          { label: '使用场景', value: '户外单手巡查' },
          { label: '核心体验', value: '两步极速上报' },
          { label: '项目年份', value: '2025' },
        ],
        swatches: [
          { name: '浅碧青', hex: '#A9E5F3', meta: '画面主色' },
          { name: '亮蔚蓝', hex: '#478BFB', meta: '视觉辅色' },
          { name: '宣纸亮白', hex: '#F8FBFE', meta: '点缀亮色' },
          { name: '石板中灰', hex: '#99A4AC', meta: '承托基色' },
        ],
      },
      {
        id: 'mob-13',
        title: '彭水防溺水移动应用',
        subtitle: '水域巡护告警 × 16 套户外应急联动移动界面',
        year: '2025',
        domainTag: '安全应急移动端',
        role: '全套移动端 UI 设计',
        cover: './media/portfolio/mobile/p-13.jpg',
        summary:
          '服务重点水域安全防控的移动巡护与预警应用，集成电子围栏告警推送、实时定位导航、隐患拍照上报与应急响应闭环。',
        challenge:
          '告警触发瞬间需要巡护员 1 秒识别事发水域位置与紧急等级，视觉层级绝不能含糊。',
        solution:
          '建立高辨识度的红橙安全分级告警卡片与一键拨号/导航直达设计，输出 16 套完整移动端页面。',
        metrics: [
          { label: '完整输出', value: '16 套界面' },
          { label: '核心价值', value: '秒级告警响应' },
          { label: '项目年份', value: '2025' },
        ],
        swatches: [
          { name: '亮蔚蓝', hex: '#0163F4', meta: '画面主色' },
          { name: '亮蔚蓝', hex: '#5696F5', meta: '视觉辅色' },
          { name: '宣纸亮白', hex: '#FBFBFC', meta: '点缀亮色' },
          { name: '云雾浅灰', hex: '#C9C9C9', meta: '承托基色' },
        ],
      },
      {
        id: 'mob-140',
        title: '大连信易贷 · 普惠金融移动端',
        subtitle: '中小微企业掌上融资对接 × 极简授信申请流',
        year: '2021',
        domainTag: '金融服务移动端',
        role: '移动端界面主创',
        cover: './media/portfolio/mobile/p-140.jpg',
        summary:
          '面向中小微企业主的掌上“信易贷”融资服务平台，将银行金融产品对比、信用授权与放款进度查询浓缩进清爽移动体验。',
        challenge:
          '金融产品利率、额度、期限参数繁杂，在手机小屏上容易显得凌乱、缺乏信任感。',
        solution:
          '采用稳重金融蓝配暖金利率数字锚点，统一产品信息卡排布，让企业主一眼看清融资成本。',
        metrics: [
          { label: '服务对象', value: '中小微企业主' },
          { label: '设计重心', value: '金融信赖' },
          { label: '项目年份', value: '2021' },
        ],
        swatches: [
          { name: '亮蔚蓝', hex: '#0876DC', meta: '画面主色' },
          { name: '亮蔚蓝', hex: '#77B6E8', meta: '视觉辅色' },
          { name: '宣纸亮白', hex: '#FCFDFD', meta: '点缀亮色' },
          { name: '云雾浅灰', hex: '#C7C8C9', meta: '承托基色' },
        ],
      },
      {
        id: 'mob-212',
        title: '北京信用 App 客户端',
        subtitle: '首都公共信用查询 × 个人与企业信用掌上终端',
        year: '2019',
        domainTag: '公共信用 App',
        role: '移动端主创设计',
        cover: './media/portfolio/mobile/p-212.jpg',
        summary:
          '服务北京市民与企业的官方公共信用查询移动客户端，支持一键查企业信用、个人诚信码展示、信用修复与惠民场景应用。',
        challenge:
          '海量信用维度与公告资讯并存，需在移动端克制地突出“一秒查询”核心刚需。',
        solution:
          '首屏聚焦醒目检索栏与核心诚信码卡片，用明快清爽的政务蓝白体系构建官方信赖感。',
        metrics: [
          { label: '服务城市', value: '北京信用' },
          { label: '核心功能', value: '查信+诚信码' },
          { label: '项目年份', value: '2019' },
        ],
        swatches: [
          { name: '亮蔚蓝', hex: '#44A3FC', meta: '画面主色' },
          { name: '宣纸亮白', hex: '#FEFEFE', meta: '视觉辅色' },
          { name: '云雾浅灰', hex: '#CACACA', meta: '点缀亮色' },
          { name: '石板中灰', hex: '#989898', meta: '承托基色' },
        ],
      },
      {
        id: 'mob-206',
        title: '思明企业服务 · 移动审批端',
        subtitle: '政务移动办公 × 企业走访与政策答复掌上助手',
        year: '2019',
        domainTag: '政务移动办公',
        role: '界面与图标设计',
        cover: './media/portfolio/mobile/p-206.jpg',
        summary:
          '赋能区级企服专员的移动办公 App，支持走访签到、企业诉求即时记录、审批流转与辖区重点企业画像随身查阅。',
        challenge:
          '政务办公移动应用常把 PC 复杂表单硬塞进手机，导致专员在走访现场不愿掏手机使用。',
        solution:
          '以轻量化卡片列表与快捷操作抽屉重构交互，显著提升企服专员的外勤录入意愿与效率。',
        metrics: [
          { label: '应用定位', value: '企业移动办公' },
          { label: '核心优化', value: '轻量表单' },
          { label: '项目年份', value: '2019' },
        ],
        swatches: [
          { name: '亮碧青', hex: '#01D7C1', meta: '画面主色' },
          { name: '雅碧青', hex: '#66C8D3', meta: '视觉辅色' },
          { name: '宣纸亮白', hex: '#FCFCFC', meta: '点缀亮色' },
          { name: '云雾浅灰', hex: '#C8C8C8', meta: '承托基色' },
        ],
      },
    ],
  },
  {
    id: 'dashboard',
    code: 'TYPE-04',
    name: '可视化大屏',
    tagline: '公卫预警、医保态势、经济大脑与城市指挥调度大屏',
    accentHex: '#00B4D8',
    projects: [
      {
        id: 'dash-31',
        title: '校园聚集性疫情态势大屏',
        subtitle: '数智康育 × 空间地理态势感知 × 秒级预警看板',
        year: '2025',
        domainTag: '公卫应急大屏',
        role: '大屏视觉总操刀',
        cover: './media/portfolio/dashboard/p-31.jpg',
        summary:
          '服务教育与疾控联动指挥中心的校园健康监测大屏，以高精度地图态势为核心，整合病例分布、趋势研判与重点校预警。',
        challenge:
          '传统大屏易沦为炫光图表堆砌，在应急指挥场景下关键预警指标反而被杂乱装饰淹没。',
        solution:
          '运用平面构图留白与克制荧光层级：正常数据压暗入背景，异常聚集态以高饱和警示色瞬时跳出。',
        metrics: [
          { label: '深化画面', value: '18 张大屏' },
          { label: '适配规格', value: '超宽拼接大屏' },
          { label: '核心价值', value: '秒级态势定位' },
        ],
        swatches: [
          { name: '深蔚蓝', hex: '#031846', meta: '画面主色' },
          { name: '亮蔚蓝', hex: '#1C4389', meta: '视觉辅色' },
          { name: '亮碧青', hex: '#06979A', meta: '点缀亮色' },
          { name: '亮琥珀金', hex: '#C9A316', meta: '承托基色' },
        ],
      },
      {
        id: 'dash-4',
        title: '2025 厦门全民医保 · 指挥大屏',
        subtitle: '全市参保态势全景监控 × 精准扩面决策大屏',
        year: '2025',
        domainTag: '民生态势大屏',
        role: '大屏视觉主创',
        cover: './media/portfolio/dashboard/p-4.jpg',
        summary:
          '统筹全市全民参保覆盖率、重点人群追踪与各区扩面进度的可视化决策大屏，为医保部门提供一目了然的宏观态势感知。',
        challenge:
          '指标维度多且存在多区对比排名，传统图表堆砌容易造成视觉疲劳、核心扩面目标不够突出。',
        solution:
          '确立中心地理态势锚点 + 两侧清晰分栏指标卡，用克制发光层级区分常态监控与重点督办区。',
        metrics: [
          { label: '应用端', value: '指挥中心大屏' },
          { label: '信息焦点', value: '实时态势' },
          { label: '项目年份', value: '2025' },
        ],
        swatches: [
          { name: '深蔚蓝', hex: '#0A1C36', meta: '画面主色' },
          { name: '亮蔚蓝', hex: '#2679C9', meta: '视觉辅色' },
          { name: '雅蔚蓝', hex: '#294677', meta: '点缀亮色' },
          { name: '亮蔚蓝', hex: '#74B5E7', meta: '承托基色' },
        ],
      },
      {
        id: 'dash-29',
        title: '市级数据要素协同运维屏',
        subtitle: '城市政务数据底座运行监控 × 接口实时态势',
        year: '2025',
        domainTag: '数据要素大屏',
        role: '视觉主创设计',
        cover: './media/portfolio/dashboard/p-29.jpg',
        summary:
          '实时监控全市数据要素归集、共享交换频次、部门调用健康度与安全审计日志的指挥中心运维大屏。',
        challenge:
          '高并发运维指标变化快、数值位数长，需在暗室值守环境下兼顾精密科技感与长时间阅读不疲劳。',
        solution:
          '采用低眩光深空蓝基底搭配等宽数字排版，清晰划分实时吞吐区、异常监控区与跨部门拓扑流。',
        metrics: [
          { label: '整套规模', value: '10 张主题' },
          { label: '使用环境', value: '全天候值守' },
          { label: '项目年份', value: '2025' },
        ],
        swatches: [
          { name: '深蔚蓝', hex: '#042878', meta: '画面主色' },
          { name: '雅蔚蓝', hex: '#4467A8', meta: '视觉辅色' },
          { name: '雅蔚蓝', hex: '#69A6DA', meta: '点缀亮色' },
          { name: '雅琥珀金', hex: '#9F9B5D', meta: '承托基色' },
        ],
      },
      {
        id: 'dash-49',
        title: '火炬经济大脑 · 产业态势大屏',
        subtitle: '高新区产业经济运行监测与企业服务指挥中枢',
        year: '2024',
        domainTag: '经济运行大屏',
        role: '视觉总定稿',
        cover: './media/portfolio/dashboard/p-49.jpg',
        summary:
          '服务高新技术产业开发区的“经济大脑”监测大屏，汇聚规上工业产值、重点企业运行波动与产业集群态势，支撑精准经济调度。',
        challenge:
          '经济指标跨越宏观、行业、园区、企业四层，需要建立直观清晰的逐层钻取视觉语言。',
        solution:
          '设计明暗有序的数据卡片矩阵与醒目同比/环比趋势徽章，让产值异常波动一秒暴露。',
        metrics: [
          { label: '深化视图', value: '7 套大屏' },
          { label: '定位场景', value: '经济调度' },
          { label: '项目年份', value: '2024' },
        ],
        swatches: [
          { name: '深蔚蓝', hex: '#03112E', meta: '画面主色' },
          { name: '雅蔚蓝', hex: '#364975', meta: '视觉辅色' },
          { name: '雅朱红', hex: '#AB565E', meta: '点缀亮色' },
          { name: '雅蔚蓝', hex: '#4B86BA', meta: '承托基色' },
        ],
      },
      {
        id: 'dash-118',
        title: '九龙智慧流调系统 · 会展大屏',
        subtitle: '重庆高规格会展演示 × 时空轨迹指挥大屏',
        year: '2022',
        domainTag: '会展演示大屏',
        role: '视觉总操刀',
        cover: './media/portfolio/dashboard/p-118.jpg',
        summary:
          '亮相重庆大型数字会展的智慧流行病学调查指挥大屏，直观演绎时空伴随排查、重点场所风险研判与应急资源调度全流程。',
        challenge:
          '会展大屏观看距离跨度大、现场灯光复杂，必须在 3 秒内抓住巡展嘉宾眼球并清晰传达技术能力。',
        solution:
          '强化中央 3D 城市空间轨迹视觉焦点，配以严谨对称的指标仪表阵列，成为展台核心亮点。',
        metrics: [
          { label: '深化大屏', value: '8 张会展屏' },
          { label: '亮相场域', value: '重庆大型会展' },
          { label: '项目年份', value: '2022' },
        ],
        swatches: [
          { name: '深蔚蓝', hex: '#072767', meta: '画面主色' },
          { name: '亮蔚蓝', hex: '#0857B7', meta: '视觉辅色' },
          { name: '亮蔚蓝', hex: '#0A98DC', meta: '点缀亮色' },
          { name: '亮蔚蓝', hex: '#7AA8E9', meta: '承托基色' },
        ],
      },
      {
        id: 'dash-146',
        title: '城市大脑 · 疫情态势一张图',
        subtitle: '网格化精准防控 × 跨部门联动指挥态势屏',
        year: '2021',
        domainTag: '城市大脑大屏',
        role: '可视化视觉主创',
        cover: './media/portfolio/dashboard/p-146.jpg',
        summary:
          '整合社区网格、交通卡口、核酸采样点与物资储备的城市级联防联控“一张图”大屏，支撑突发事件跨部门快速决策。',
        challenge:
          '多源异构图层叠加在同一地图上极易杂乱无章，亟需清晰的图层开关与视觉层次控制。',
        solution:
          '以冷静深蓝底图承托高亮关键点位，两侧信息卡片结构高度对称，确保高危态势一目了然。',
        metrics: [
          { label: '核心特点', value: '多源一张图' },
          { label: '业务场景', value: '城市联防联控' },
          { label: '项目年份', value: '2021' },
        ],
        swatches: [
          { name: '亮蔚蓝', hex: '#1996E7', meta: '画面主色' },
          { name: '深蔚蓝', hex: '#152537', meta: '视觉辅色' },
          { name: '深炭石墨', hex: '#575C53', meta: '点缀亮色' },
          { name: '石板中灰', hex: '#898985', meta: '承托基色' },
        ],
      },
    ],
  },
  {
    id: 'vi',
    code: 'TYPE-05',
    name: 'VI 与标志系统',
    tagline: '完整品牌 VI 手册、核心 Logo 构型、名片与品牌画册',
    accentHex: '#E53E24',
    projects: [
      {
        id: 'vi-178',
        title: '大数据安全开放平台 · 品牌 VI',
        subtitle: '标志制图网格 × 色彩规范 × 18 页完整识别手册',
        year: '2020',
        domainTag: '完整 VI 手册',
        role: '品牌与平面主创',
        cover: './media/portfolio/vi/p-178.jpg',
        summary:
          '为政务大数据安全开放平台从 0 到 1 构建完整品牌视觉识别系统，涵盖标志比例制图、中英文字体规范与办公画册全套衍生应用。',
        challenge:
          '“数据安全开放”属于抽象技术概念，容易落入盾牌与锁头拼凑的俗套，缺乏大气现代的品牌记忆度。',
        solution:
          '用严谨几何模数重构数据流动与安全守护符号，输出 18 页完整 VI 手册，线上线下高度统一。',
        metrics: [
          { label: '手册体量', value: '18 页 VI' },
          { label: '应用范围', value: '全渠道覆盖' },
          { label: '底层实力', value: '深厚平面基因' },
        ],
        swatches: [
          { name: '亮蔚蓝', hex: '#0898F5', meta: '画面主色' },
          { name: '宣纸亮白', hex: '#FFFFFF', meta: '视觉辅色' },
          { name: '云雾浅灰', hex: '#C9C7C7', meta: '点缀亮色' },
          { name: '石板中灰', hex: '#7B7573', meta: '承托基色' },
        ],
      },
      {
        id: 'vi-53',
        title: '全民医保先锋号 · 品牌标志',
        subtitle: '党建引领民生服务 × 高辨识度徽章图形设计',
        year: '2024',
        domainTag: '品牌 Logo',
        role: '标志图形主创',
        cover: './media/portfolio/vi/p-53.jpg',
        summary:
          '为厦门全民医保党建服务品牌“先锋号”设计的专属核心标志，融合守护之盾、飘扬丝带与温暖关怀意象，适配窗口导视与线上头像。',
        challenge:
          '政务党建服务类标志极易流于陈旧堆砌，需要在庄重亲民与现代极简之间找到精准平衡点。',
        solution:
          '采用凝练流畅的几何负空间造型与明快红蓝渐变配色，缩小至胸章或放大至展墙皆清晰锐利。',
        metrics: [
          { label: '应用介质', value: '全场景物料' },
          { label: '视觉特征', value: '凝练高辨识度' },
          { label: '项目年份', value: '2024' },
        ],
        swatches: [
          { name: '亮碧青', hex: '#077F90', meta: '画面主色' },
          { name: '亮朱红', hex: '#C1272D', meta: '视觉辅色' },
          { name: '雅碧青', hex: '#7AB9C1', meta: '点缀亮色' },
          { name: '宣纸亮白', hex: '#FEFFFE', meta: '承托基色' },
        ],
      },
      {
        id: 'vi-57',
        title: '玉兔系统 · 科技品牌标志',
        subtitle: '敏捷科技隐喻 × 现代极简几何构型 Logo',
        year: '2024',
        domainTag: '科技产品 Logo',
        role: '标志主创设计',
        cover: './media/portfolio/vi/p-57.jpg',
        summary:
          '为“玉兔”数字研发产品体系打造的现代极简科技标志，以利落几何切线提炼灵动玉兔剪影，赋予工具产品独特记忆点。',
        challenge:
          '将传统温润的“玉兔”文化符号转译为适合软件启动页与界面顶栏的现代科技图形。',
        solution:
          '运用黄金比例圆弧与利落折角重构图形，并配以专属英文定制字标，科技感与辨识度兼备。',
        metrics: [
          { label: '构型语言', value: '极简几何切线' },
          { label: '适配范围', value: '图标+品牌' },
          { label: '项目年份', value: '2024' },
        ],
        swatches: [
          { name: '亮蔚蓝', hex: '#2557FA', meta: '画面主色' },
          { name: '亮蔚蓝', hex: '#7896F6', meta: '视觉辅色' },
          { name: '宣纸亮白', hex: '#E6E6E6', meta: '点缀亮色' },
          { name: '云雾浅灰', hex: '#B8B8B8', meta: '承托基色' },
        ],
      },
      {
        id: 'vi-55',
        title: '数字名片 · 品牌识别衍生体系',
        subtitle: '12 款商务触点卡片 × 线上线下统一品牌形象',
        year: '2024',
        domainTag: 'VI 办公衍生',
        role: '品牌衍生视觉设计',
        cover: './media/portfolio/vi/p-55.jpg',
        summary:
          '围绕对外商务洽谈与数字名片分享场景打造的系列识别卡片，兼顾极简信息秩序、高级质感与扫码直达转化效率。',
        challenge:
          '小小名片方寸之间既要承载品牌标识与职位坐标，又必须避开廉价模板感、留下专业第一印象。',
        solution:
          '通过精细字号层级、克制留白与标志辅助图形延展，输出 12 套可灵活切换的商务识别名片。',
        metrics: [
          { label: '衍生套系', value: '12 款名片' },
          { label: '核心价值', value: '高质触点' },
          { label: '项目年份', value: '2024' },
        ],
        swatches: [
          { name: '雅蔚蓝', hex: '#78A7D5', meta: '画面主色' },
          { name: '亮暖橙', hex: '#FCB925', meta: '视觉辅色' },
          { name: '宣纸亮白', hex: '#FCFDFE', meta: '点缀亮色' },
          { name: '云雾浅灰', hex: '#C5C5CC', meta: '承托基色' },
        ],
      },
      {
        id: 'vi-116',
        title: '年度优秀共享案例 · 品牌宣传册',
        subtitle: '信息中心官方成果画册 × 瑞士排印视觉体系',
        year: '2022',
        domainTag: '品牌成果画册',
        role: '画册装帧与排印主创',
        cover: './media/portfolio/vi/p-116.jpg',
        summary:
          '面向政务信息中心年度数据共享标杆成果编制的精装宣传画册，统一封面主视觉、章节导视与多案例对比图解版式。',
        challenge:
          '文字报告体量庞大、案例结构不一，直接排版极易变成乏味沉闷的政企年鉴。',
        solution:
          '引入现代杂志跨页网格与统一数据大字锚点，把专业技术案例转化为赏心悦目的品牌读本。',
        metrics: [
          { label: '成品形态', value: '精装成果画册' },
          { label: '版式特色', value: '现代杂志网格' },
          { label: '项目年份', value: '2022' },
        ],
        swatches: [
          { name: '亮蔚蓝', hex: '#248FC7', meta: '画面主色' },
          { name: '雅蔚蓝', hex: '#97C6DA', meta: '视觉辅色' },
          { name: '亮暖橙', hex: '#EAAC4A', meta: '点缀亮色' },
          { name: '宣纸亮白', hex: '#FEFFFF', meta: '承托基色' },
        ],
      },
      {
        id: 'vi-117',
        title: '畅享协同平台 · 企业产品画册',
        subtitle: '企业核心产品品牌形象 × 体系化视觉物料',
        year: '2022',
        domainTag: '产品形象画册',
        role: '品牌视觉主创',
        cover: './media/portfolio/vi/p-117.jpg',
        summary:
          '面向政企大客户推介的协同平台品牌形象画册，系统化呈现产品矩阵、核心技术优势与全国标杆落地版图。',
        challenge:
          '需要把复杂抽象的软件架构转化为客户翻开 10 秒内就能理解并产生信任的品牌视觉语言。',
        solution:
          '定制清爽统一的轴测架构图示与品牌标准色延展，成为公司对外商务拓展的重要视觉资产。',
        metrics: [
          { label: '应用场域', value: '政企商务推介' },
          { label: '视觉特色', value: '架构信息图' },
          { label: '项目年份', value: '2022' },
        ],
        swatches: [
          { name: '雅蔚蓝', hex: '#5677A5', meta: '画面主色' },
          { name: '雅蔚蓝', hex: '#87B6C6', meta: '视觉辅色' },
          { name: '雅靛蓝', hex: '#423759', meta: '点缀亮色' },
          { name: '宣纸亮白', hex: '#FEFEFD', meta: '承托基色' },
        ],
      },
    ],
  },
  {
    id: 'print',
    code: 'TYPE-06',
    name: '平面与展陈',
    tagline: '实体三折页/四折页印刷、大型空间展板与主题海报',
    accentHex: '#D49017',
    projects: [
      {
        id: 'prt-52',
        title: '教育入学一件事 · 实体三折页',
        subtitle: '民生办事图解指南 × 300DPI 印前成品交付',
        year: '2024',
        domainTag: '实体三折页',
        role: '平面视觉与印前设计',
        cover: './media/portfolio/print/p-52.jpg',
        summary:
          '面向新生家长的“教育入学一件事”线下宣传指南三折页，将复杂报名条件、操作步骤与时间节点转化为清晰亲切的图解版式。',
        challenge:
          '线下发放给家长的政务折页通常密密麻麻全是文件文字，拿在手里没人愿意看反而增加咨询压力。',
        solution:
          '按折叠阅读顺序编排“三步办理路径”，辅以清爽插画与高可读字号体系，一分钟即可看懂全流程。',
        metrics: [
          { label: '版面形制', value: '六面三折页' },
          { label: '阅读效率', value: '一分钟读懂' },
          { label: '交付标准', value: '印前成品' },
        ],
        swatches: [
          { name: '亮蔚蓝', hex: '#005CB9', meta: '画面主色' },
          { name: '雅蔚蓝', hex: '#78A7D7', meta: '视觉辅色' },
          { name: '宣纸亮白', hex: '#FEFEFE', meta: '点缀亮色' },
          { name: '雅碧青', hex: '#587777', meta: '承托基色' },
        ],
      },
      {
        id: 'prt-54',
        title: '全民参保一件事 · 实体三折页',
        subtitle: '市民参保权益图解 × 全市社区窗口发放物料',
        year: '2024',
        domainTag: '印刷指南折页',
        role: '平面排印主创',
        cover: './media/portfolio/print/p-54.jpg',
        summary:
          '面向社区与办事大厅发放的“全民参保一件事”实体三折页，以通透清新的图文网格清晰呈现参保条件、缴费渠道与权益保障。',
        challenge:
          '纸面空间有限而政策条款繁多，极易排成拥挤不堪的传统传单。',
        solution:
          '严格执行多栏网格与醒目色块区块，配合清晰二维码指引，实现政务美学与实用效率双赢。',
        metrics: [
          { label: '成品形态', value: '实体三折页' },
          { label: '发放范围', value: '全市社区窗口' },
          { label: '项目年份', value: '2024' },
        ],
        swatches: [
          { name: '亮蔚蓝', hex: '#005CB9', meta: '画面主色' },
          { name: '雅蔚蓝', hex: '#4788C9', meta: '视觉辅色' },
          { name: '亮暖橙', hex: '#FCB928', meta: '点缀亮色' },
          { name: '宣纸亮白', hex: '#FEFEFE', meta: '承托基色' },
        ],
      },
      {
        id: 'prt-120',
        title: '数字湖里网格化平台 · 四折页',
        subtitle: '展开八面长折页 × 高密度政务信息图解',
        year: '2022',
        domainTag: '实体四折页',
        role: '平面与图解主创',
        cover: './media/portfolio/print/p-120.jpg',
        summary:
          '服务“数字湖里”网格化管理平台对外考察交流的四折页印刷品，系统呈现体系架构、典型治理场景与量化成效。',
        challenge:
          '四折页展开尺幅宽、内容跨越技术架构到落地案例，翻折阅读中极易打断连贯感。',
        solution:
          '利用跨页延展图形与清晰编号导览串联每一折面，考察嘉宾顺手翻阅即可迅速抓准亮点。',
        metrics: [
          { label: '印刷形制', value: '八面四折页' },
          { label: '应用场景', value: '标杆考察推介' },
          { label: '项目年份', value: '2022' },
        ],
        swatches: [
          { name: '深蔚蓝', hex: '#1A2E66', meta: '画面主色' },
          { name: '亮蔚蓝', hex: '#266BB3', meta: '视觉辅色' },
          { name: '雅蔚蓝', hex: '#7C87A4', meta: '点缀亮色' },
          { name: '宣纸亮白', hex: '#FEFEFE', meta: '承托基色' },
        ],
      },
      {
        id: 'prt-43',
        title: '公共信用专题展板 · 空间展陈',
        subtitle: '大尺幅观摩会展陈排印 × 远近双层可读体系',
        year: '2024',
        domainTag: '大型空间展板',
        role: '主视觉与展陈排印',
        cover: './media/portfolio/print/p-43.jpg',
        summary:
          '服务全国及省市级信用观摩会现场的系列大型专题展板，在真实展厅空间中兼顾 5 米外远观气势与 1 米内近读数据细节。',
        challenge:
          '展板涵盖多年建设成果与多维指标，文字多数据杂，现场灯光下对比度失衡极易显得廉价。',
        solution:
          '构建统一顶部视觉眉题、醒目数据大字锚点与模块化图文栏位，形成秩序井然的系列展陈墙面。',
        metrics: [
          { label: '系列规模', value: '7 幅展板' },
          { label: '使用场域', value: '观摩会现场' },
          { label: '设计特色', value: '远近双层可读' },
        ],
        swatches: [
          { name: '浅蔚蓝', hex: '#A7BAD8', meta: '画面主色' },
          { name: '亮朱红', hex: '#DC5559', meta: '视觉辅色' },
          { name: '雅蔚蓝', hex: '#5988BB', meta: '点缀亮色' },
          { name: '浅蔚蓝', hex: '#D9E8F3', meta: '承托基色' },
        ],
      },
      {
        id: 'prt-56',
        title: '数智网格员 · 主题宣传海报',
        subtitle: '科技感主视觉构图 × 产品发布推广平面海报',
        year: '2024',
        domainTag: '主视觉海报',
        role: '平面主视觉主创',
        cover: './media/portfolio/print/p-56.jpg',
        summary:
          '面向行业展会与新媒体宣发的“数智网格员”主题推广海报，以强烈中心聚焦构图与利落字排瞬间传达产品核心价值。',
        challenge:
          'B 端政务软件海报极易流于模板拼接，缺少让人在朋友圈或展台前停步细看的视觉张力。',
        solution:
          '发挥深厚平面海报构图功底，强化主体光影层次与精炼主标语对比，实现高辨识传播力。',
        metrics: [
          { label: '传播渠道', value: '线上+展会' },
          { label: '视觉特征', value: '焦点张力' },
          { label: '项目年份', value: '2024' },
        ],
        swatches: [
          { name: '亮蔚蓝', hex: '#2860AD', meta: '画面主色' },
          { name: '浅蔚蓝', hex: '#A6D9EA', meta: '视觉辅色' },
          { name: '浅暖橙', hex: '#ECBC98', meta: '点缀亮色' },
          { name: '宣纸亮白', hex: '#F9FBFD', meta: '承托基色' },
        ],
      },
      {
        id: 'prt-58',
        title: '畅享明星产品 · 系列推广海报',
        subtitle: '产品矩阵视觉统一 × 展厅与市场宣发海报',
        year: '2024',
        domainTag: '系列产品海报',
        role: '平面视觉主创',
        cover: './media/portfolio/print/p-58.jpg',
        summary:
          '为企业核心明星产品线打造的成套市场宣传海报，在统一品牌调性的前提下赋予各条产品线清晰的功能记忆点。',
        challenge:
          '多款专业软件产品需在同一展墙并列陈列，既要有系列整体气势，又不能千篇一律看不出差异。',
        solution:
          '采用统一的顶部品牌徽标与底部信息规范，中部用差异化核心视觉隐喻精准区分各款明星产品。',
        metrics: [
          { label: '使用场域', value: '展厅+市场' },
          { label: '设计策略', value: '统一骨架' },
          { label: '项目年份', value: '2024' },
        ],
        swatches: [
          { name: '雅蔚蓝', hex: '#295C8B', meta: '画面主色' },
          { name: '雅蔚蓝', hex: '#7A96B6', meta: '视觉辅色' },
          { name: '宣纸亮白', hex: '#FDFDFC', meta: '点缀亮色' },
          { name: '云雾浅灰', hex: '#C9C9C8', meta: '承托基色' },
        ],
      },
    ],
  },
  {
    id: 'deck',
    code: 'TYPE-07',
    name: '高定演示视觉',
    tagline: '国家级现场会、生态环保与视听级 16:9 演示提案',
    accentHex: '#8B5CF6',
    projects: [
      {
        id: 'deck-63',
        title: '海洋生态保护主题汇报',
        subtitle: '生态环保叙事 × 16:9 电影感宽屏视觉提案',
        year: '2024',
        domainTag: '高定汇报 PPT',
        role: '核心演示视觉主创',
        cover: './media/portfolio/deck/p-63.jpg',
        summary:
          '面向大型生态环保成果汇报的高规格主题演示视觉，打破传统文档式 PPT 的枯燥感，以电影感海洋光影与克制字排打造沉浸体验。',
        challenge:
          '汇报对象层级高、信息跨度大，需要在十几分钟内传递宏大格局与扎实的数据说服力。',
        solution:
          '采用大画面跨页意境构图搭配极简核心金句排版，一页讲透一个核心观点，让视觉成为演讲情绪放大器。',
        metrics: [
          { label: '画幅规格', value: '16:9 宽屏' },
          { label: '主题领域', value: '海洋生态保护' },
          { label: '叙事风格', value: '电影意境排印' },
        ],
        swatches: [
          { name: '亮蔚蓝', hex: '#068BE7', meta: '画面主色' },
          { name: '亮蔚蓝', hex: '#035A96', meta: '视觉辅色' },
          { name: '亮蔚蓝', hex: '#48B7F5', meta: '点缀亮色' },
          { name: '浅蔚蓝', hex: '#9AD2FA', meta: '承托基色' },
        ],
      },
      {
        id: 'deck-32',
        title: '医保局宣传视频主题视觉',
        subtitle: '视听分镜 × 动态汇报与民生宣传片视觉定调',
        year: '2025',
        domainTag: '视频分镜视觉',
        role: '视觉总定调',
        cover: './media/portfolio/deck/p-32.jpg',
        summary:
          '为医保局年度成果宣传视频打造的主视觉与关键帧演示分镜，融合清晰数据图示与温暖民生叙事节奏。',
        challenge:
          '视频节奏快、单帧停留时间短，画面信息必须比常规汇报更精炼、更具第一眼视觉张力。',
        solution:
          '提炼大字标锚点与柔和光影景深，将复杂医保数据化繁为简，确保每一帧皆可直接成片。',
        metrics: [
          { label: '关键帧数', value: '10 幕分镜' },
          { label: '传播介质', value: '大会视频展播' },
          { label: '项目年份', value: '2025' },
        ],
        swatches: [
          { name: '亮蔚蓝', hex: '#2D97F2', meta: '画面主色' },
          { name: '亮碧青', hex: '#42D8FB', meta: '视觉辅色' },
          { name: '浅蔚蓝', hex: '#98C8EC', meta: '点缀亮色' },
          { name: '浅碧青', hex: '#D7F7FE', meta: '承托基色' },
        ],
      },
      {
        id: 'deck-59',
        title: '厦门公共就业示范城市汇报',
        subtitle: '国家级示范城市评审 × 18 页完整主题视觉系统',
        year: '2024',
        domainTag: '国家级评审 PPT',
        role: '演示视觉总操刀',
        cover: './media/portfolio/deck/p-59.jpg',
        summary:
          '服务厦门市公共就业能力提升示范城市建设评审与成果汇报的完整主题演示体系，系统呈现稳就业与技能培训亮眼答卷。',
        challenge:
          '评审材料数据详实、案例众多，极易排成枯燥密麻的文字汇报稿。',
        solution:
          '建立统一城市地标开篇氛围与清爽信息图模板，交付 18 页节奏明快的高规格汇报成品。',
        metrics: [
          { label: '完整体量', value: '18 页全案' },
          { label: '汇报级别', value: '国家级评审' },
          { label: '项目年份', value: '2024' },
        ],
        swatches: [
          { name: '亮蔚蓝', hex: '#0355C8', meta: '画面主色' },
          { name: '亮蔚蓝', hex: '#2887E9', meta: '视觉辅色' },
          { name: '浅蔚蓝', hex: '#86C6F7', meta: '点缀亮色' },
          { name: '深碧青', hex: '#294437', meta: '承托基色' },
        ],
      },
      {
        id: 'deck-60',
        title: '厦门疾控中心年度主题汇报',
        subtitle: '公共卫生专业机构 × 理性洁净的医疗科技演示',
        year: '2024',
        domainTag: '公卫科技 PPT',
        role: '视觉定稿主创',
        cover: './media/portfolio/deck/p-60.jpg',
        summary:
          '为厦门市疾病预防控制中心定制的年度汇报演示主题，将专业公卫数据与科学防控成效以洁净、理性、现代的视觉语言呈现。',
        challenge:
          '医疗疾控题材需传达专业信赖感与科学严谨度，同时避免传统医疗汇报的冰冷单调。',
        solution:
          '采用通透的医疗青蓝渐变配以精密几何图表样式，让科研级数据也能呈现高级设计质感。',
        metrics: [
          { label: '主题套件', value: '7 类母版' },
          { label: '视觉调性', value: '理性洁净专业' },
          { label: '项目年份', value: '2024' },
        ],
        swatches: [
          { name: '雅朱红', hex: '#D67677', meta: '画面主色' },
          { name: '亮朱红', hex: '#D33A35', meta: '视觉辅色' },
          { name: '亮蔚蓝', hex: '#0573B7', meta: '点缀亮色' },
          { name: '浅蔚蓝', hex: '#D7E7F8', meta: '承托基色' },
        ],
      },
      {
        id: 'deck-95',
        title: '全国优化营商环境现场会推介',
        subtitle: '全国经验交流（厦门）现场会 × 高规格致辞视觉',
        year: '2023',
        domainTag: '全国现场会视觉',
        role: '核心致辞视觉主创',
        cover: './media/portfolio/deck/p-95.jpg',
        summary:
          '面向全国优化营商环境经验交流现场会致辞环节定制的高规格宽屏演示视觉，向全国代表大气展现厦门营商改革标杆实践。',
        challenge:
          '主会场巨幕投影演讲要求视觉极度大气凝练，既压得住宏大会场，又精准配合演讲节奏。',
        solution:
          '采用极具空间张力的城市剪影与大字排印系统，打造极具仪式感的国家级现场会视觉。',
        metrics: [
          { label: '会议级别', value: '全国交流会' },
          { label: '深化成品', value: '10 页致辞' },
          { label: '项目年份', value: '2023' },
        ],
        swatches: [
          { name: '深蔚蓝', hex: '#003D8E', meta: '画面主色' },
          { name: '亮蔚蓝', hex: '#0476C9', meta: '视觉辅色' },
          { name: '亮蔚蓝', hex: '#56B7F3', meta: '点缀亮色' },
          { name: '浅蔚蓝', hex: '#C7D8F2', meta: '承托基色' },
        ],
      },
      {
        id: 'deck-97',
        title: '大连信易贷全国现场会主题视觉',
        subtitle: '普惠金融 × 全国现场会封面与 14 页体系视觉',
        year: '2023',
        domainTag: '全国金融大会 PPT',
        role: '主视觉总创',
        cover: './media/portfolio/deck/p-97.jpg',
        summary:
          '服务全国“信易贷”现场会的主题演示视觉系统，聚焦信用赋能中小微企业融资破局，融合金融科技感与大会端庄格调。',
        challenge:
          '金融信用主题既要展现前沿数字科技感，又不能失去政务大会的厚重公信力。',
        solution:
          '运用深靛蓝与鎏金光束构建封面格局，内页统一金融数据看板与案例对比模版，整体感极强。',
        metrics: [
          { label: '全套体量', value: '14 页全案' },
          { label: '核心议题', value: '普惠金融' },
          { label: '项目年份', value: '2023' },
        ],
        swatches: [
          { name: '深蔚蓝', hex: '#032778', meta: '画面主色' },
          { name: '亮蔚蓝', hex: '#2658B7', meta: '视觉辅色' },
          { name: '亮蔚蓝', hex: '#37A8E8', meta: '点缀亮色' },
          { name: '亮蔚蓝', hex: '#76D6F4', meta: '承托基色' },
        ],
      },
    ],
  },
  {
    id: 'system',
    code: 'TYPE-08',
    name: '设计系统规范',
    tagline: 'ShareUI 1.0 → 3.0 与产研同源多端组件体系演进史',
    accentHex: '#1A5CFF',
    projects: [
      {
        id: 'sys-86',
        title: 'ShareUI 3.0 · 企业多端设计规范',
        subtitle: '原子组件库 × 产研协同规范 × 团队提效底盘',
        year: '2023',
        domainTag: '设计系统 3.0',
        role: '设计组长 & 主导建设',
        cover: './media/portfolio/system/p-86.jpg',
        summary:
          '历经 1.0 到 3.0 持续演进的企业级多端 UI 设计规范体系，统一色彩、字体、间距、表单与数据可视化标准，支撑多产品线高效交付。',
        challenge:
          '多条业务线并行导致界面散乱、前端反复造轮子，新人上手慢且走查验收成本极高。',
        solution:
          '建立从设计原则、令牌到高频业务模板的完整组件库并与前端代码一一映射，常规页交给体系流转。',
        metrics: [
          { label: '演进跨度', value: '1.0→3.0' },
          { label: '覆盖终端', value: '多端通用' },
          { label: '团队价值', value: '产研同源提效' },
        ],
        swatches: [
          { name: '亮蔚蓝', hex: '#006AD7', meta: '画面主色' },
          { name: '雅蔚蓝', hex: '#4989CA', meta: '视觉辅色' },
          { name: '浅蔚蓝', hex: '#A7C6E3', meta: '点缀亮色' },
          { name: '宣纸亮白', hex: '#FCFDFD', meta: '承托基色' },
        ],
      },
      {
        id: 'sys-180',
        title: '研发规范体系 2.0',
        subtitle: '设计走查标准 × 34 项研发协同界面模式',
        year: '2020',
        domainTag: '产研规范 2.0',
        role: '规范体系主导人',
        cover: './media/portfolio/system/p-180.jpg',
        summary:
          '面向研发全团队的 2.0 协同规范升级，把高频政务表单、复杂列表、审批抽屉与交互反馈细化为可落地的研发验收基准。',
        challenge:
          '早期组件库只定义了基础控件，到了复杂业务页面研发仍需反复猜间距、猜空态和异常提示。',
        solution:
          '补齐 34 项典型业务场景模式文档，把隐性设计评审经验沉淀为明确可量化的团队标准。',
        metrics: [
          { label: '规范体量', value: '34 项规范' },
          { label: '核心作用', value: '降返工率' },
          { label: '项目年份', value: '2020' },
        ],
        swatches: [
          { name: '亮蔚蓝', hex: '#0099DD', meta: '画面主色' },
          { name: '浅蔚蓝', hex: '#9DD3EA', meta: '视觉辅色' },
          { name: '宣纸亮白', hex: '#FDFDFD', meta: '点缀亮色' },
          { name: '石板中灰', hex: '#999999', meta: '承托基色' },
        ],
      },
      {
        id: 'sys-249',
        title: 'MshareUI · 移动端设计规范',
        subtitle: '政务民生 App & 小程序统一移动体验语言',
        year: '2018',
        domainTag: '移动端规范',
        role: '移动端规范主创',
        cover: './media/portfolio/system/p-249.jpg',
        summary:
          '专为民生小程序、政务 App 与基层移动办公打造的移动端专属组件库，覆盖导航栏、表单控件、列表卡片与多端适配栅格。',
        challenge:
          'iOS、Android 与小程序并存导致不同民生应用交互习惯割裂、字体大小不一。',
        solution:
          '输出 35 份精细移动端控件与交互动效规范，统一拇指热区尺寸与适老字号层级。',
        metrics: [
          { label: '规范覆盖', value: '35 套组件' },
          { label: '多端兼容', value: '双端兼容' },
          { label: '项目年份', value: '2018' },
        ],
        swatches: [
          { name: '浅蔚蓝', hex: '#B9DBF1', meta: '画面主色' },
          { name: '宣纸亮白', hex: '#F9FAFB', meta: '视觉辅色' },
          { name: '石板中灰', hex: '#B2B8BC', meta: '点缀亮色' },
          { name: '石板中灰', hex: '#90979A', meta: '承托基色' },
        ],
      },
      {
        id: 'sys-259',
        title: 'ShareUI 1.0 · 初代企业设计语言',
        subtitle: '从 0 到 1 破局企业级规范 × 64 项奠基组件',
        year: '2017',
        domainTag: '初代设计语言',
        role: '核心奠基设计师',
        cover: './media/portfolio/system/p-259.jpg',
        summary:
          '开启企业级政务设计标准化之路的 1.0 奠基版本，系统梳理 64 项基础与复合控件，彻底终结早期“一个项目一套样式”的野蛮生长。',
        challenge:
          '从零搭建体系缺乏先例，需要说服多条产品线与研发组接受统一视觉与组件约束。',
        solution:
          '从高频痛点控件切入，用扎实清晰的 64 份规范文档赢得产研信任，奠定随后多年持续演进基石。',
        metrics: [
          { label: '奠基规模', value: '64 项组件' },
          { label: '历史意义', value: '从 0 到 1' },
          { label: '项目年份', value: '2017' },
        ],
        swatches: [
          { name: '亮琥珀金', hex: '#FDD87B', meta: '画面主色' },
          { name: '亮蔚蓝', hex: '#67C5F6', meta: '视觉辅色' },
          { name: '宣纸亮白', hex: '#FFFFFF', meta: '点缀亮色' },
          { name: '石板中灰', hex: '#757575', meta: '承托基色' },
        ],
      },
    ],
  },
];
