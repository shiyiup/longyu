import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Layers,
  Sliders,
  Sparkles,
  Zap,
} from 'lucide-react';
import { soundEngine } from '../../engines/soundEngine';

interface AdvisoryViewportProps {
  onJumpToManagement: () => void;
  onJumpToPrinter: () => void;
}

interface BlueprintService {
  id: 'brand' | 'system' | 'aicoding' | 'team';
  num: string;
  code: string;
  title: string;
  shortTitle: string;
  cadence: string;
  audience: string;
  pitch: string;
  approach: string;
  deliverables: string[];
  metricLabel: string;
  metricValue: string;
}

/** 四类高定商业共创服务蓝图（深度融合龙御 10 年+ 视觉、复杂系统、AI 百万行代码与带队实践） */
const BLUEPRINT_SERVICES: BlueprintService[] = [
  {
    id: 'brand',
    num: '01',
    code: 'BP-01 · 品牌与平面秩序',
    title: '品牌视觉与平面体系重塑',
    shortTitle: '品牌视觉与平面',
    cadence: '2–4 周全案交付',
    audience: '新消费品牌、科技创业公司与需要建立溢价心智的企业主理人',
    pitch: '平面审美底蕴不是过去式，而是让品牌在十秒 AI 批发图海里脱颖而出的底层筹码。',
    approach:
      '拒绝盲目套用“高级感模板”，先锚定价格带与目标人群心智，再用严谨几何模数贯通标志 VI、实体包装印刷、线下大型展陈与高定演示视觉。',
    deliverables: [
      '品牌核心标志与制图网格规范',
      '可在线查阅的数字化互动 VI 站点',
      '包装折页 / 展陈大画面印前成品',
      '核心汇报与发布高定演示视觉',
    ],
    metricLabel: '核心产出形态',
    metricValue: '线上 + 线下全套视觉资产',
  },
  {
    id: 'system',
    num: '02',
    code: 'BP-02 · 系统与数据态势',
    title: '复杂系统界面与可视化大屏',
    shortTitle: '系统界面与大屏',
    cadence: '2–6 周核心定稿',
    audience: '政企数字化平台、产业数据中台、大型 B 端软件与民生移动端团队',
    pitch: '把令人窒息的百字段后台与堆砌图表，重塑成一秒看懂的精密指挥驾驶舱。',
    approach:
      '以 8pt 严格秩序与平面留白呼吸感治理高密度信息：正常态克制退后、异常态瞬时跳出，并同步沉淀跨端可复用的原子组件与色彩令牌。',
    deliverables: [
      '核心业务主链路高保真界面定稿',
      '超宽指挥大屏与态势下钻视觉体系',
      '多端 Design Tokens 与组件规范库',
      '前端走查还原与验收标准清单',
    ],
    metricLabel: '覆盖业务深度',
    metricValue: '门户 · 中台 · 移动 · 大屏',
  },
  {
    id: 'aicoding',
    num: '03',
    code: 'BP-03 · AI 真品极速共创',
    title: 'AI 编程高保真原型与前端共创',
    shortTitle: 'AI 编程真品共创',
    cadence: '5–10 天极速交付',
    audience: '需要竞标破局、融资演示、新品冷启动或打造惊艳独立站的团队',
    pitch: '让客户与评委从“翻看静态 PPT”，直接变成“亲手把玩可运行的真品系统”。',
    approach:
      '凭借 100 万+ 行 AI 协作代码实战，绕过冗长画图—切图—沟通折损，直接以代码交付具备真实微交互、动效与数据状态的网页真品。',
    deliverables: [
      '浏览器直接可操作的高保真交互原型',
      '品牌互动独立站 / 实验项目完整前端源码',
      '响应式桌面与手机双端自适应体验',
      '可一键部署上线的静态工程与交付文档',
    ],
    metricLabel: '交付速度代差',
    metricValue: '1 个月 → 1 周（提速 4×）',
  },
  {
    id: 'team',
    num: '04',
    code: 'BP-04 · 组织与 AI 工作流',
    title: '设计团队带队咨询与 AI 工作流升级',
    shortTitle: '团队咨询与 AI 转型',
    cadence: '专项工作坊 / 季度陪跑',
    audience: '希望突破交付瓶颈、落地 AI 提效 SOP 的设计负责人与产品团队',
    pitch: '不是堆砌空洞理论，而是把一线带组跑通的“规范兜底 + AI 提效”管线完整装进团队。',
    approach:
      '对现有协作卡点做现场诊断，建立“核心高难页面骨干定稿、常规页面规范流转、AI 加速原型验证”的三层节奏，释放团队创意生产力。',
    deliverables: [
      '团队产出瓶颈与研发协作现状诊断报告',
      '团队专属反模板 AI 提示词与 Skill 规范',
      '从设计稿到可运行代码的 AI 提效 SOP',
      '核心设计骨干实战评审与周期性陪跑',
    ],
    metricLabel: '核心转型目标',
    metricValue: '团队长期自运转提效',
  },
];

/** 传统模式 vs 龙御 AI 秩序共创 交付代差标尺 */
const EDGE_METRICS = [
  { label: '初版交付周期', legacy: '约 30 天', longyu: '7 天真品', barPct: 86, badge: '提速 4×' },
  { label: '方案验证形态', legacy: '静态效果图', longyu: '可操作网页真品', barPct: 94, badge: '所见即所得' },
  { label: '合作资产留存', legacy: '一次性交付', longyu: '规范 + AI 管线', barPct: 90, badge: '持续复利' },
];

/** 三阶高密度秩序共创路径 */
const CO_CREATE_STEPS = [
  {
    step: '01',
    tag: '第 1–2 天',
    title: '破局诊断 · 锚定核心秩序',
    desc: '拒绝盲目开画。直击商业定价带、品牌心智缺口或研发协作卡点，先定准“为什么这样设计”。',
    output: '产出：核心问题诊断与视觉策略骨架',
  },
  {
    step: '02',
    tag: '第 3–7 天',
    title: '真品锻造 · 审美与代码并进',
    desc: '亲自定稿核心视觉记忆点，并借力 AI 编程直出可点击、可体验的真实交互前端或高定全案。',
    output: '产出：可把玩交互真品 / 核心设计定稿',
  },
  {
    step: '03',
    tag: '收官交付',
    title: '体系赋能 · 留存可自运转资产',
    desc: '将设计令牌、组件规范、前端源码与 AI 约束工作流完整交接给团队，告别一次性外包依赖。',
    output: '产出：源码规范资产 + 团队交接 SOP',
  },
];

/** 为每一类商业服务绘制专属精密矢量建筑蓝图（纯 SVG 零依赖，锐利清晰） */
const ServiceBlueprintDiagram: React.FC<{ kind: BlueprintService['id'] }> = ({ kind }) => {
  if (kind === 'brand') {
    return (
      <svg viewBox="0 0 320 120" className="adv-diagram-svg" aria-hidden="true">
        <defs>
          <pattern id="bp-grid-brand" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(227,170,74,0.14)" strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect width="320" height="120" fill="url(#bp-grid-brand)" />
        {/* 黄金比例网格与标志结构圆 */}
        <rect x="44" y="18" width="84" height="84" fill="none" stroke="#e3aa4a" strokeWidth="1.2" />
        <line x1="44" y1="18" x2="128" y2="102" stroke="rgba(227,170,74,0.38)" strokeDasharray="3 3" />
        <line x1="128" y1="18" x2="44" y2="102" stroke="rgba(227,170,74,0.38)" strokeDasharray="3 3" />
        <circle cx="86" cy="60" r="32" fill="none" stroke="#f5f0e6" strokeWidth="1.4" />
        <circle cx="86" cy="60" r="14" fill="rgba(229,62,36,0.22)" stroke="#e53e24" strokeWidth="1.4" />
        {/* 右侧比例标尺与字阶线 */}
        <line x1="156" y1="32" x2="282" y2="32" stroke="#f5f0e6" strokeWidth="2.2" />
        <line x1="156" y1="48" x2="246" y2="48" stroke="rgba(245,240,230,0.45)" strokeWidth="1.4" />
        <rect x="156" y="64" width="28" height="28" fill="#e53e24" />
        <rect x="192" y="64" width="28" height="28" fill="#e3aa4a" />
        <rect x="228" y="64" width="28" height="28" fill="#f5f0e6" />
        <rect x="264" y="64" width="18" height="28" fill="none" stroke="rgba(245,240,230,0.4)" strokeDasharray="2 2" />
        <text x="156" y="106" fill="rgba(227,170,74,0.85)" fontSize="8" fontFamily="monospace">
          GRID 1:1.618 · CMYK / DIGITAL TOKENS
        </text>
      </svg>
    );
  }

  if (kind === 'system') {
    return (
      <svg viewBox="0 0 320 120" className="adv-diagram-svg" aria-hidden="true">
        <defs>
          <pattern id="bp-grid-sys" width="16" height="16" patternUnits="userSpaceOnUse">
            <path d="M 16 0 L 0 0 0 16" fill="none" stroke="rgba(227,170,74,0.12)" strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect width="320" height="120" fill="url(#bp-grid-sys)" />
        {/* 驾驶舱三栏拓扑与雷达态势 */}
        <rect x="22" y="18" width="66" height="84" rx="3" fill="rgba(245,240,230,0.04)" stroke="rgba(245,240,230,0.35)" />
        <rect x="30" y="28" width="50" height="12" rx="1.5" fill="rgba(227,170,74,0.28)" />
        <rect x="30" y="48" width="38" height="6" rx="1" fill="rgba(245,240,230,0.3)" />
        <rect x="30" y="60" width="46" height="6" rx="1" fill="rgba(245,240,230,0.2)" />
        <rect x="30" y="76" width="50" height="16" rx="1.5" fill="rgba(229,62,36,0.25)" stroke="#e53e24" strokeWidth="0.9" />
        {/* 中央态势圆环 */}
        <rect x="98" y="18" width="124" height="84" rx="3" fill="rgba(227,170,74,0.06)" stroke="#e3aa4a" strokeWidth="1.2" />
        <circle cx="160" cy="60" r="28" fill="none" stroke="rgba(227,170,74,0.45)" strokeDasharray="4 3" />
        <circle cx="160" cy="60" r="16" fill="none" stroke="#f5f0e6" strokeWidth="1.2" />
        <circle cx="174" cy="50" r="4" fill="#e53e24" />
        <path d="M 112 88 L 136 72 L 158 78 L 184 52 L 208 62" fill="none" stroke="#e3aa4a" strokeWidth="1.6" />
        {/* 右侧组件令牌栏 */}
        <rect x="232" y="18" width="66" height="38" rx="3" fill="rgba(245,240,230,0.04)" stroke="rgba(245,240,230,0.35)" />
        <rect x="232" y="64" width="66" height="38" rx="3" fill="rgba(245,240,230,0.04)" stroke="rgba(245,240,230,0.35)" />
        <line x1="242" y1="36" x2="288" y2="36" stroke="#e3aa4a" strokeWidth="2" />
        <line x1="242" y1="84" x2="278" y2="84" stroke="#f5f0e6" strokeWidth="2" />
      </svg>
    );
  }

  if (kind === 'aicoding') {
    return (
      <svg viewBox="0 0 320 120" className="adv-diagram-svg" aria-hidden="true">
        <defs>
          <pattern id="bp-grid-ai" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(227,170,74,0.12)" strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect width="320" height="120" fill="url(#bp-grid-ai)" />
        {/* 左侧意图输入 → 中央 AI 编译核 → 右侧可运行真品 */}
        <rect x="20" y="34" width="70" height="52" rx="4" fill="rgba(245,240,230,0.06)" stroke="rgba(245,240,230,0.45)" />
        <line x1="30" y1="48" x2="76" y2="48" stroke="#f5f0e6" strokeWidth="1.6" />
        <line x1="30" y1="59" x2="68" y2="59" stroke="rgba(245,240,230,0.45)" strokeWidth="1.4" />
        <line x1="30" y1="70" x2="78" y2="70" stroke="#e3aa4a" strokeWidth="1.4" />
        <path d="M 92 60 L 122 60" stroke="#e3aa4a" strokeWidth="1.6" strokeDasharray="3 3" />
        <polygon points="154,26 186,60 154,94 122,60" fill="rgba(229,62,36,0.16)" stroke="#e53e24" strokeWidth="1.4" />
        <circle cx="154" cy="60" r="8" fill="#e3aa4a" />
        <path d="M 186 60 L 218 60" stroke="#e3aa4a" strokeWidth="1.6" />
        <rect x="220" y="24" width="80" height="72" rx="4" fill="rgba(227,170,74,0.1)" stroke="#e3aa4a" strokeWidth="1.4" />
        <circle cx="231" cy="34" r="2.2" fill="#e53e24" />
        <circle cx="239" cy="34" r="2.2" fill="#e3aa4a" />
        <circle cx="247" cy="34" r="2.2" fill="#34d399" />
        <rect x="229" y="44" width="62" height="22" rx="2" fill="rgba(245,240,230,0.14)" />
        <rect x="229" y="72" width="28" height="14" rx="2" fill="#e53e24" />
        <rect x="263" y="72" width="28" height="14" rx="2" fill="rgba(245,240,230,0.28)" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 320 120" className="adv-diagram-svg" aria-hidden="true">
      <defs>
        <pattern id="bp-grid-team" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(227,170,74,0.12)" strokeWidth="0.7" />
        </pattern>
      </defs>
      <rect width="320" height="120" fill="url(#bp-grid-team)" />
      {/* 四维组织平衡力学罗盘 + 流水线 */}
      <circle cx="92" cy="60" r="40" fill="none" stroke="rgba(245,240,230,0.25)" strokeDasharray="3 3" />
      <polygon points="92,26 124,60 92,90 62,60" fill="rgba(227,170,74,0.18)" stroke="#e3aa4a" strokeWidth="1.5" />
      <circle cx="92" cy="26" r="3.5" fill="#e53e24" />
      <circle cx="124" cy="60" r="3.5" fill="#e3aa4a" />
      <circle cx="92" cy="90" r="3.5" fill="#34d399" />
      <circle cx="62" cy="60" r="3.5" fill="#f5f0e6" />
      {/* 右侧三层管线 */}
      <line x1="156" y1="34" x2="290" y2="34" stroke="rgba(245,240,230,0.28)" strokeWidth="1" />
      <line x1="156" y1="60" x2="290" y2="60" stroke="#e3aa4a" strokeWidth="1.4" />
      <line x1="156" y1="86" x2="290" y2="86" stroke="rgba(245,240,230,0.28)" strokeWidth="1" />
      <rect x="166" y="26" width="52" height="16" rx="2" fill="#e53e24" />
      <rect x="200" y="52" width="68" height="16" rx="2" fill="rgba(227,170,74,0.26)" stroke="#e3aa4a" />
      <rect x="176" y="78" width="96" height="16" rx="2" fill="rgba(245,240,230,0.12)" stroke="rgba(245,240,230,0.4)" />
    </svg>
  );
};

/**
 * 视口 05：商业咨询与方法论 —— 曜石黑金建筑蓝图指挥舱
 * 说明：
 *   1. 采用深炭曜石 × 烫金标尺 × 朱红印章的高定反差视觉体系；
 *   2. 首屏展示「交付代差校准仪」，直观对比传统外包与龙御 AI 秩序共创的速度与形态代差；
 *   3. 中枢升级为交互式「四维共创蓝图剖面工作台」，每项合作配备专属精密矢量蓝图与交付清单；
 *   4. 底部以水平精密工程轨道呈现三阶共创闭环，并直连「活字印票台」与「管理平衡仪」。
 */
export const AdvisoryViewport: React.FC<AdvisoryViewportProps> = ({
  onJumpToManagement,
  onJumpToPrinter,
}) => {
  const [activeServiceId, setActiveServiceId] = useState<BlueprintService['id']>('aicoding');
  const activeService =
    BLUEPRINT_SERVICES.find((item) => item.id === activeServiceId) ?? BLUEPRINT_SERVICES[0];

  return (
    <div className="vp-advisory">
      {/* 一、首屏大师宣言 × 交付代差精密标尺 */}
      <section className="adv-hero-stage">
        <div className="adv-hero-left">
          <div className="adv-seal-row">
            <span className="adv-seal-tag">
              <Compass size={12} /> 商业共创作战室
            </span>
            <span className="adv-seal-status">
              <i /> 开放高端定制与顾问排期
            </span>
          </div>

          <h2>
            不止交付好看的图，
            <br />
            而是为您锻造<em>可运行的竞争秩序</em>
          </h2>

          <p className="adv-hero-lead">
            融合 10 年+ 平面视觉、复杂系统架构、一线带队经验与 100 万+ 行 AI 协作代码实战——把创意想法、商业落地与工程代码压缩在同一条高密度共创链路上。
          </p>
        </div>

        {/* 右侧：传统外包 vs 龙御共创 实时标尺面板 */}
        <div className="adv-edge-panel" aria-label="交付代差对比">
          <div className="adv-edge-head">
            <span>
              <Zap size={12} /> 交付代差标尺
            </span>
            <em>传统模式 → 龙御秩序</em>
          </div>

          <div className="adv-edge-rows">
            {EDGE_METRICS.map((m) => (
              <div key={m.label} className="adv-edge-row">
                <div className="adv-edge-meta">
                  <strong>{m.label}</strong>
                  <span className="adv-edge-badge">{m.badge}</span>
                </div>
                <div className="adv-edge-compare">
                  <del>{m.legacy}</del>
                  <ArrowRight size={11} />
                  <span>{m.longyu}</span>
                </div>
                <div className="adv-edge-bar">
                  <div className="adv-edge-bar-fill" style={{ width: `${m.barPct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 二、中枢核心互动：四维共创蓝图 · 建筑剖面解构工作台 */}
      <section className="adv-blueprint-workbench">
        <div className="adv-section-eyebrow">
          <span>
            <Layers size={13} /> 四类高密度商业共创模式 · 点选切换建筑剖面
          </span>
          <em>共 04 项合作蓝图</em>
        </div>

        <div className="adv-workbench-grid">
          {/* 左侧：4 枚精密案卷拨片 */}
          <div className="adv-rail-list" role="tablist" aria-label="商业共创服务蓝图">
            {BLUEPRINT_SERVICES.map((srv, idx) => {
              const isSelected = srv.id === activeService.id;
              return (
                <button
                  key={srv.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`adv-rail-tab ${isSelected ? 'is-active' : ''}`}
                  onClick={() => {
                    soundEngine.playDetent(idx % 3);
                    setActiveServiceId(srv.id);
                  }}
                >
                  <div className="adv-rail-top">
                    <span className="adv-rail-num">{srv.num}</span>
                    <span className="adv-rail-cadence">{srv.cadence}</span>
                  </div>
                  <strong>{srv.title}</strong>
                  <p>{srv.shortTitle} · {srv.metricValue}</p>
                </button>
              );
            })}
          </div>

          {/* 右侧：实时建筑蓝图解析舱 */}
          <div key={activeService.id} className="adv-blueprint-canvas">
            <div className="adv-canvas-head">
              <div>
                <span className="adv-canvas-code">{activeService.code}</span>
                <h3>{activeService.title}</h3>
              </div>
              <div className="adv-canvas-metric">
                <span>{activeService.metricLabel}</span>
                <strong>{activeService.metricValue}</strong>
              </div>
            </div>

            {/* 专属矢量几何建筑蓝图视窗 */}
            <div className="adv-diagram-frame">
              <ServiceBlueprintDiagram kind={activeService.id} />
              <span className="adv-diagram-stamp">{activeService.cadence}</span>
            </div>

            <blockquote className="adv-canvas-pitch">“{activeService.pitch}”</blockquote>

            <div className="adv-canvas-columns">
              <div className="adv-canvas-info-col">
                <div className="adv-info-block">
                  <span>适用对象</span>
                  <p>{activeService.audience}</p>
                </div>
                <div className="adv-info-block">
                  <span>破局打法</span>
                  <p>{activeService.approach}</p>
                </div>
              </div>

              <div className="adv-deliverable-box">
                <span className="adv-deliv-label">实打实的交付物清单</span>
                <ul>
                  {activeService.deliverables.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={13} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="adv-canvas-footer">
              <button
                type="button"
                className="adv-cta-gold"
                onClick={() => {
                  soundEngine.playDetent(2);
                  onJumpToPrinter();
                }}
              >
                <Sparkles size={14} />
                <span>就「{activeService.shortTitle}」撕票发起共创</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 三、三阶高密度工程闭环轨道 + 底部双引擎直连 */}
      <section className="adv-orbit-band">
        <div className="adv-orbit-head">
          <div>
            <span className="adv-orbit-kicker">三段式高密度合作节奏</span>
            <h4>从业务破局诊断到资产沉淀的清晰工程闭环</h4>
          </div>

          <div className="adv-orbit-actions">
            <button
              type="button"
              className="adv-btn-ghost"
              onClick={() => {
                soundEngine.playDetent(1);
                onJumpToManagement();
              }}
            >
              <Sliders size={14} />
              <span>试玩管理平衡仪</span>
              <ArrowUpRight size={13} />
            </button>
            <button
              type="button"
              className="adv-btn-stamp"
              onClick={() => {
                soundEngine.playDetent(2);
                onJumpToPrinter();
              }}
            >
              <Sparkles size={14} />
              <span>撕取联名票 · 预约深度沟通</span>
            </button>
          </div>
        </div>

        <div className="adv-orbit-track">
          {CO_CREATE_STEPS.map((item) => (
            <div key={item.step} className="adv-orbit-node">
              <div className="adv-node-head">
                <span className="adv-node-num">{item.step}</span>
                <span className="adv-node-tag">{item.tag}</span>
              </div>
              <h5>{item.title}</h5>
              <p>{item.desc}</p>
              <div className="adv-node-output">{item.output}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
