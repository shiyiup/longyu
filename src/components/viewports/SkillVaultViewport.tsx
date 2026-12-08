import React, { useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  Copy,
  Cpu,
  ExternalLink,
  Package,
  RotateCcw,
  Sparkles,
  Terminal,
  Wrench,
  XCircle,
} from 'lucide-react';
import { AI_TOOLS, OPEN_SKILLS } from '../../data/knowledgeBase';
import { soundEngine } from '../../engines/soundEngine';

type VaultSubTab = 'skills' | 'tools' | 'mixer';

interface PromptChipItem {
  id: string;
  group: 'visual' | 'engineering';
  label: string;
  text: string;
  avoid: string;
}

interface PromptPresetCase {
  id: string;
  tag: string;
  title: string;
  role: string;
  task: string;
  defaultChips: string[];
  badExample: string;
  goodExample: string;
}

/** 两组共 8 枚龙御实战约束积木 */
const PROMPT_CHIPS: PromptChipItem[] = [
  {
    id: 'formula',
    group: 'visual',
    label: '精确数值约束（拒绝模糊词）',
    text: '所有尺寸、字号、圆角与色值必须使用精确数值（例如顶栏 64px、行高 48px、圆角 6px、主色 #1677FF），禁止使用“大一点、好看一点”等模糊形容词。',
    avoid: '严禁输出未定量的模糊样式描述。',
  },
  {
    id: 'tacit',
    group: 'visual',
    label: '反模板审美与克制专色比例',
    text: '优先执行资深设计师默会审美标准：采用特种纸感或深炭低饱和底面，专色点缀严格控制在 10% 以内，突出排印层级与留白呼吸感。',
    avoid: '严禁套用廉价蓝紫霓虹渐变、无意义发光边框与模板化卡片堆砌。',
  },
  {
    id: 'price-band',
    group: 'visual',
    label: '锚定价格带与目标受众心智',
    text: '视觉调性必须严格匹配产品真实售价区间与使用人群阅读习惯，在第一眼传达“值这个钱”与“一眼看懂”的信任感。',
    avoid: '严禁脱离商业定价盲目堆砌“性冷淡贵妇风”或“土味手作三件套”。',
  },
  {
    id: 'lock-subject',
    group: 'visual',
    label: '否定约束防跑偏（锁定主体）',
    text: '局部优化或改图时，严格锁定核心主体形态、品牌标志与关键文案位置不变，仅对明确指定的区域执行调整。',
    avoid: '严禁擅自加戏、篡改产品原色或覆盖品牌主文字。',
  },
  {
    id: 'plan-first',
    group: 'engineering',
    label: '先出结构方案再组件级编码',
    text: '复杂页面必须先输出信息架构与模块拆解方案供确认，再按独立组件逐块生成可运行前端代码，确保单文件体积可控且注释清晰。',
    avoid: '严禁把上千行代码与样式混写进单一文件。',
  },
  {
    id: 'grid-8px',
    group: 'engineering',
    label: '8px 基准模数与高密度秩序',
    text: '全局间距严格遵循 8px 基准倍增体系，信息密集型页面通过清晰分区、等宽数字对齐与状态色分层维持阅读呼吸感。',
    avoid: '严禁出现参差不齐的随机留白与表格拥挤粘连。',
  },
  {
    id: 'motion',
    group: 'engineering',
    label: '物理阻尼与细腻状态反馈',
    text: '所有展开收起、悬停聚焦与操作反馈具备克制的物理缓动曲线，并保持动效落定后文字与图像原生锐利。',
    avoid: '严禁出现僵硬生跳或长期残留模糊合成层。',
  },
  {
    id: 'responsive',
    group: 'engineering',
    label: '桌面与手机双端零溢出适配',
    text: '同步交付桌面宽屏与移动端窄屏响应式规则，保证独立滚动区互不冲突、横向无溢出且触控热区舒适。',
    avoid: '严禁仅照顾桌面端而在手机端挤压错位。',
  },
];

/** 4 套源自龙御真实项目的提示词实战案例模板 */
const PROMPT_PRESETS: PromptPresetCase[] = [
  {
    id: 'b2b-console',
    tag: '中台实战',
    title: '政企 / B 端业务管理端',
    role: '拥有 10 年+ 复杂系统界面经验的资深 UI 架构师与前端工程师',
    task: '设计并实现「公共信用信息服务平台」用户与信用台账管理页：包含 64px 顶部导航、关键词+状态+日期三合一检索条、行高 48px 数据表格及底部分页器。',
    defaultChips: ['formula', 'grid-8px', 'plan-first', 'responsive'],
    badExample: '“帮我画一个好看、高端大气的信用管理后台列表页，整体蓝白色调，要现代一点。”',
    goodExample:
      '“顶栏 64px 白底，表格行高 48px 配灰底表头与悬停态，主色 #1677FF，严格 8px 间距基准；先确认模块骨架再按组件输出可运行代码。”',
  },
  {
    id: 'brand-pack',
    tag: '消费品包装',
    title: '消费品包装与品牌视觉',
    role: '擅长价格带心智定位与平面印刷落地的资深品牌视觉总监',
    task: '为售价 39 元的冷制手工皂「寻皂·薰衣草」设计外盒包装方案：米白干净底面 + 黑白植物线稿插画 + 深绿圆体品牌名，呈现“有审美的植物实验室”质感。',
    defaultChips: ['price-band', 'tacit', 'lock-subject', 'formula'],
    badExample: '“做一个高级简约 MUJI 风手工皂包装，要自然手作感，好看有质感。”',
    goodExample:
      '“锚定 39 元真实复购价位，禁止麻绳、牛皮纸与干花三件套；米白底 + 深绿品牌字 + 单株薰衣草黑线稿，干净真实不端着。”',
  },
  {
    id: 'data-screen',
    tag: '指挥大屏',
    title: '暗色态势可视化驾驶舱',
    role: '精通大屏视觉动线与低疲劳暗色色阶的资深数据可视化设计师',
    task: '设计 16:9「智慧阅读与态势感知驾驶舱」：中央空间态势主图 + 两侧模块化指标卡 + 支持时间维度切换与异常聚集态瞬时告警高亮。',
    defaultChips: ['formula', 'tacit', 'grid-8px', 'plan-first'],
    badExample: '“做一张炫酷科技感大数据大屏，要有蓝色发光边框和尽量多的酷炫图表。”',
    goodExample:
      '“深空低疲劳底色 #091529，常规指标压暗退入背景，仅异常预警以 #FF4D4F / #FFB020 瞬时跳出，确保指挥大屏 1 秒锁定焦点。”',
  },
  {
    id: 'indie-web',
    tag: '互动独立站',
    title: '高定个人站与微交互真品',
    role: '兼具平面排印美学与 AI 全栈编程能力的独立产品创造者',
    task: '打造一座具备实体仪器手感的互动作品展示页：特种棉纸质感底面、瑞士精密刻度排印、可交互切换视口与克制机械声效反馈。',
    defaultChips: ['tacit', 'formula', 'motion', 'responsive'],
    badExample: '“用 AI 帮我做一个酷炫的个人作品集网站，要赛博高级感，动画多一点。”',
    goodExample:
      '“禁用黑底紫光套路；以 #F2EFE9 棉纸底 × #181816 墨黑 × #E53E24 朱红专色构筑秩序感，所有弹窗展开具备物理阻尼并在落定后释放合成层。”',
  },
];

/**
 * 视口 03：AI 工具与开源 Skill 装配舱（恒定高度机舱 × 手风琴卷宗 × 实战配方工坊）
 * 说明：
 *   1. 桌面端锁定弹窗恒定高度，切换三大标签页或展开收起手风琴时外框纹丝不动、零跳动；
 *   2. 「开源 Skill」与「亲测工具」保持手风琴单开摊开式展示（默认展开首项）；
 *   3. 「配方拼装」升级为带 4 套实战范例、自定义任务输入、8 枚分组积木与避坑对照卡的完整工坊。
 */
export const SkillVaultViewport: React.FC = () => {
  const [subTab, setSubTab] = useState<VaultSubTab>('skills');
  const [openSkillId, setOpenSkillId] = useState<string | null>(OPEN_SKILLS[0]?.id ?? null);
  const [openToolId, setOpenToolId] = useState<string | null>(AI_TOOLS[0]?.id ?? null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // 配方拼装工坊状态
  const [activePresetId, setActivePresetId] = useState<string>(PROMPT_PRESETS[0].id);
  const [customTask, setCustomTask] = useState<string>(PROMPT_PRESETS[0].task);
  const [selectedChips, setSelectedChips] = useState<string[]>(PROMPT_PRESETS[0].defaultChips);

  const stageScrollRef = useRef<HTMLDivElement | null>(null);

  const activePreset = useMemo(
    () => PROMPT_PRESETS.find((p) => p.id === activePresetId) ?? PROMPT_PRESETS[0],
    [activePresetId],
  );

  /** 切换顶部分类标签并复位内部滚动区顶部 */
  const handleSwitchTab = (nextTab: VaultSubTab, detent: number) => {
    soundEngine.playDetent(detent);
    setSubTab(nextTab);
    if (stageScrollRef.current) {
      stageScrollRef.current.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  /** 套用实战案例模板（同步更新任务输入、默认约束积木与避坑示例） */
  const handleApplyPreset = (preset: PromptPresetCase, idx: number) => {
    soundEngine.playDetent(idx % 3);
    setActivePresetId(preset.id);
    setCustomTask(preset.task);
    setSelectedChips(preset.defaultChips);
  };

  /** 恢复当前实战范例的默认任务与积木勾选 */
  const handleResetPreset = () => {
    soundEngine.playSwitch(false);
    setCustomTask(activePreset.task);
    setSelectedChips(activePreset.defaultChips);
  };

  /** 实时合成结构化完整提示词配方 */
  const assembledPrompt = useMemo(() => {
    const picked = PROMPT_CHIPS.filter((chip) => selectedChips.includes(chip.id));
    const taskLine = customTask.trim() || activePreset.task;

    if (picked.length === 0) {
      return `【角色】${activePreset.role}\n【任务】${taskLine}\n\n（请至少勾选左侧 1 枚约束积木，即时补全视觉与工程硬性规则）`;
    }

    const rulesBlock = picked.map((item, i) => `${i + 1}. ${item.text}`).join('\n');
    const avoidBlock = picked.map((item) => `- ${item.avoid}`).join('\n');

    return [
      `【角色定位】${activePreset.role}`,
      `【具体任务】${taskLine}`,
      `【强制约束规则】\n${rulesBlock}`,
      `【严格禁止项】\n${avoidBlock}`,
    ].join('\n\n');
  }, [activePreset, customTask, selectedChips]);

  /** 复制内容并给予机械声效反馈 */
  const handleCopy = (id: string, text: string) => {
    soundEngine.playDetent(2);
    navigator.clipboard?.writeText(text).catch(() => {
      // 忽略剪贴板权限异常
    });
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1600);
  };

  /** 手风琴单项展开或收起 */
  const toggleSkillRow = (id: string, idx: number) => {
    const willOpen = openSkillId !== id;
    soundEngine.playDetent(willOpen ? idx % 3 : 0);
    setOpenSkillId(willOpen ? id : null);
  };

  const toggleToolRow = (id: string, idx: number) => {
    const willOpen = openToolId !== id;
    soundEngine.playDetent(willOpen ? idx % 3 : 0);
    setOpenToolId(willOpen ? id : null);
  };

  const handleToggleChip = (chipId: string) => {
    soundEngine.playSwitch(!selectedChips.includes(chipId));
    setSelectedChips((prev) =>
      prev.includes(chipId) ? prev.filter((id) => id !== chipId) : [...prev, chipId],
    );
  };

  const visualChips = PROMPT_CHIPS.filter((c) => c.group === 'visual');
  const engineeringChips = PROMPT_CHIPS.filter((c) => c.group === 'engineering');

  return (
    <div className="vp-skills">
      {/* 顶部恒定不动标题栏与三段式切换轨 */}
      <header className="vault-top-header">
        <div className="vault-title-block">
          <h2>AI 工具与开源 Skill 装配舱</h2>
          <p>恒定视口切换 · 展开查阅技能规范、亲测工具入口与可套用的提示词实战配方</p>
        </div>

        <div className="vault-subtabs" role="tablist" aria-label="工具与技能库分类">
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'skills'}
            className={`vault-tab-btn ${subTab === 'skills' ? 'is-active' : ''}`}
            onClick={() => handleSwitchTab('skills', 0)}
          >
            <Package size={13} />
            <span>开源 Skill</span>
            <em>{OPEN_SKILLS.length}</em>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'tools'}
            className={`vault-tab-btn ${subTab === 'tools' ? 'is-active' : ''}`}
            onClick={() => handleSwitchTab('tools', 1)}
          >
            <Wrench size={13} />
            <span>亲测工具</span>
            <em>{AI_TOOLS.length}</em>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'mixer'}
            className={`vault-tab-btn ${subTab === 'mixer' ? 'is-active' : ''}`}
            onClick={() => handleSwitchTab('mixer', 2)}
          >
            <Sparkles size={13} />
            <span>配方拼装</span>
            <em>{PROMPT_PRESETS.length}</em>
          </button>
        </div>
      </header>

      {/* 独立内部滚动舞台：保证切换 Tab 时弹窗外框高度纹丝不动 */}
      <div ref={stageScrollRef} className="vault-stage-scroll">
        {/* 分区 1：开源 Skill 手风琴摊开清单（默认展开第 1 条） */}
        {subTab === 'skills' && (
          <div key="tab-skills" className="vault-acc-list vault-tab-fade" role="region" aria-label="开源 Skill 手风琴列表">
            {OPEN_SKILLS.map((skill, idx) => {
              const isOpen = openSkillId === skill.id;
              return (
                <article key={skill.id} className={`vault-acc-item ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    className="vault-acc-trigger"
                    aria-expanded={isOpen}
                    onClick={() => toggleSkillRow(skill.id, idx)}
                  >
                    <span className="vault-acc-num">0{idx + 1}</span>
                    <div className="vault-acc-head-main">
                      <div className="vault-acc-title-line">
                        <h3>{skill.name}</h3>
                        <span className="vault-acc-pill is-green">{skill.status}</span>
                        <span className="vault-acc-pill">{skill.category}</span>
                      </div>
                      <p className="vault-acc-brief">
                        <code>{skill.slug}</code>
                        <span>适用：{skill.targetAgent}</span>
                      </p>
                    </div>
                    <div className="vault-acc-toggle-hint">
                      <span>{isOpen ? '收起' : '展开'}</span>
                      <ChevronDown size={16} className="vault-acc-chevron" />
                    </div>
                  </button>

                  <div className="vault-acc-collapse" aria-hidden={!isOpen}>
                    <div className="vault-acc-collapse-inner">
                      <div className="vault-acc-panel-grid">
                        <div className="vault-acc-desc-col">
                          <p className="vault-acc-summary">{skill.summary}</p>
                          <ul className="vault-acc-points">
                            {skill.highlights.map((item, i) => (
                              <li key={item}>
                                <span>0{i + 1}</span>
                                <p>{item}</p>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="vault-acc-console-col">
                          <div className="vault-console-meta">
                            <span>版本 {skill.version}</span>
                            <em>{skill.slug}</em>
                          </div>
                          <div className="vault-cmd-box">
                            <code>{skill.installCmd}</code>
                          </div>
                          <button
                            type="button"
                            className={`vault-copy-btn ${copiedId === skill.id ? 'is-copied' : ''}`}
                            onClick={() => handleCopy(skill.id, skill.installCmd)}
                          >
                            {copiedId === skill.id ? (
                              <>
                                <Check size={13} /> 已复制到剪贴板
                              </>
                            ) : (
                              <>
                                <Copy size={13} /> 复制命令 / 配方
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* 分区 2：亲测工具箱手风琴摊开清单（默认展开第 1 条） */}
        {subTab === 'tools' && (
          <div key="tab-tools" className="vault-acc-list vault-tab-fade" role="region" aria-label="亲测 AI 工具手风琴列表">
            {AI_TOOLS.map((tool, idx) => {
              const isOpen = openToolId === tool.id;
              return (
                <article
                  key={tool.id}
                  className={`vault-acc-item is-tool-item ${isOpen ? 'is-open' : ''}`}
                >
                  <button
                    type="button"
                    className="vault-acc-trigger"
                    aria-expanded={isOpen}
                    onClick={() => toggleToolRow(tool.id, idx)}
                  >
                    <span className="vault-acc-num">0{idx + 1}</span>
                    <div className="vault-acc-head-main">
                      <div className="vault-acc-title-line">
                        <h3>{tool.name}</h3>
                        <span className="vault-acc-pill is-blue">{tool.status}</span>
                        <span className="vault-acc-pill">{tool.category}</span>
                      </div>
                      <p className="vault-acc-brief is-tool-brief">{tool.summary}</p>
                    </div>
                    <div className="vault-acc-toggle-hint">
                      <span>{isOpen ? '收起' : '展开'}</span>
                      <ChevronDown size={16} className="vault-acc-chevron" />
                    </div>
                  </button>

                  <div className="vault-acc-collapse" aria-hidden={!isOpen}>
                    <div className="vault-acc-collapse-inner">
                      <div className="vault-acc-panel-grid">
                        <div className="vault-acc-desc-col">
                          <p className="vault-acc-summary">{tool.summary}</p>
                          <div className="vault-tool-tags">
                            {tool.stack.map((tag) => (
                              <span key={tag}>{tag}</span>
                            ))}
                          </div>
                        </div>

                        <div className="vault-acc-console-col">
                          <div className="vault-console-meta">
                            <span>龙御实战贴士</span>
                            <em>{tool.code}</em>
                          </div>
                          <div className="vault-cmd-box is-tip-box">
                            <p>{tool.snippet}</p>
                          </div>
                          <div className="vault-tool-actions">
                            <button
                              type="button"
                              className={`vault-copy-btn ${copiedId === tool.id ? 'is-copied' : ''}`}
                              onClick={() => handleCopy(tool.id, tool.snippet)}
                            >
                              {copiedId === tool.id ? (
                                <>
                                  <Check size={13} /> 已复制贴士
                                </>
                              ) : (
                                <>
                                  <Copy size={13} /> 复制贴士
                                </>
                              )}
                            </button>
                            {tool.url && (
                              <a
                                href={tool.url}
                                target="_blank"
                                rel="noreferrer"
                                className="vault-ext-btn"
                                onClick={() => soundEngine.playDetent(1)}
                              >
                                访问官网 <ExternalLink size={12} />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* 分区 3：龙御反模板提示词实战工坊（范例模板 + 自定义任务 + 分组积木 + 避坑对照） */}
        {subTab === 'mixer' && (
          <div key="tab-mixer" className="mixer-studio vault-tab-fade">
            {/* 顶部 4 套真实场景实战范例一键切换 */}
            <div className="mixer-presets-bar">
              <div className="mixer-bar-label">
                <span>第一步 · 选一个实战范例快速填入</span>
                <em>点选即载入对应场景任务与推荐约束</em>
              </div>
              <div className="mixer-preset-grid">
                {PROMPT_PRESETS.map((preset, idx) => {
                  const active = preset.id === activePreset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      className={`mixer-preset-card ${active ? 'is-active' : ''}`}
                      onClick={() => handleApplyPreset(preset, idx)}
                    >
                      <span className="mixer-preset-tag">0{idx + 1} · {preset.tag}</span>
                      <strong>{preset.title}</strong>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 主体双栏工作台：左侧任务编辑与分组积木，右侧实时合成终端与避坑示例 */}
            <div className="mixer-studio-grid">
              {/* 左栏：场景任务编辑 + 8 枚分组约束积木 */}
              <div className="mixer-builder-col">
                <div className="mixer-block">
                  <div className="mixer-block-head">
                    <strong>第二步 · 调整你的项目任务（支持直接改写）</strong>
                    <button
                      type="button"
                      className="mixer-reset-btn"
                      onClick={handleResetPreset}
                      title="恢复该实战范例默认内容"
                    >
                      <RotateCcw size={11} /> 恢复范例
                    </button>
                  </div>
                  <textarea
                    className="mixer-task-input"
                    rows={3}
                    value={customTask}
                    onChange={(e) => setCustomTask(e.target.value)}
                    placeholder="输入你的具体设计或前端任务描述，右侧会自动合成完整提示词..."
                  />
                </div>

                <div className="mixer-block">
                  <div className="mixer-block-head">
                    <strong>第三步 · 自由开关龙御约束积木</strong>
                    <span>已选 {selectedChips.length} / {PROMPT_CHIPS.length} 枚</span>
                  </div>

                  <div className="mixer-chip-group">
                    <em>视觉与反模板约束</em>
                    <div className="mixer-chip-grid">
                      {visualChips.map((chip) => {
                        const active = selectedChips.includes(chip.id);
                        return (
                          <button
                            key={chip.id}
                            type="button"
                            className={`mixer-chip-btn ${active ? 'is-active' : ''}`}
                            onClick={() => handleToggleChip(chip.id)}
                          >
                            <Cpu size={12} />
                            <span>{chip.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mixer-chip-group">
                    <em>工程与交互落地约束</em>
                    <div className="mixer-chip-grid">
                      {engineeringChips.map((chip) => {
                        const active = selectedChips.includes(chip.id);
                        return (
                          <button
                            key={chip.id}
                            type="button"
                            className={`mixer-chip-btn ${active ? 'is-active' : ''}`}
                            onClick={() => handleToggleChip(chip.id)}
                          >
                            <Cpu size={12} />
                            <span>{chip.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* 右栏：实时合成提示词终端 + 翻车写法 vs 精准写法对照卡 */}
              <div className="mixer-output-col">
                <div className="mixer-terminal-card">
                  <div className="mixer-terminal-head">
                    <strong>
                      <Terminal size={13} /> 实时合成提示词配方
                    </strong>
                    <span>{assembledPrompt.length} 字 · 可直接发给 AI</span>
                  </div>

                  <pre className="mixer-terminal-body">{assembledPrompt}</pre>

                  <div className="mixer-terminal-foot">
                    <span>当前范例：{activePreset.title}</span>
                    <button
                      type="button"
                      className={`btn-copy-prompt ${copiedId === 'prompt-mixer' ? 'is-copied' : ''}`}
                      onClick={() => handleCopy('prompt-mixer', assembledPrompt)}
                      disabled={selectedChips.length === 0}
                    >
                      {copiedId === 'prompt-mixer' ? (
                        <>
                          <Check size={13} /> 已复制整段配方
                        </>
                      ) : (
                        <>
                          <Copy size={13} /> 一键复制完整配方
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* 实战避坑对照示例卡 */}
                <div className="mixer-compare-card">
                  <div className="mixer-compare-head">
                    <span>实战避坑示例 · {activePreset.tag}</span>
                    <em>为什么加上具体约束能少返工一半</em>
                  </div>
                  <div className="mixer-compare-pair">
                    <div className="mixer-cmp-item is-bad">
                      <span>
                        <XCircle size={12} /> 常见翻车写法
                      </span>
                      <p>{activePreset.badExample}</p>
                    </div>
                    <div className="mixer-cmp-item is-good">
                      <span>
                        <Check size={12} /> 龙御精准写法
                      </span>
                      <p>{activePreset.goodExample}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
