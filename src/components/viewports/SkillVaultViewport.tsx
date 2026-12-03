import React, { useMemo, useState } from 'react';
import { Check, Copy, Cpu, ExternalLink, Package, Terminal, Wrench } from 'lucide-react';
import { AI_TOOLS, OPEN_SKILLS } from '../../data/knowledgeBase';
import { soundEngine } from '../../engines/soundEngine';

const PROMPT_CHIPS = [
  { id: 'formula', label: '黄金公式：角色+任务+具体数值约束', text: 'Prompt 严格遵循：明确角色、具体任务、背景、精确数值（如 32px / #E53E24）与输出格式，禁止模糊形容词。' },
  { id: 'tacit', label: '优先挖掘并执行默会审美判断', text: '优先考虑设计师默会审美标准；摒弃廉价纯黑紫光模板，采用特种棉纸质感与克制专色比例。' },
  { id: 'plan', label: '先 Plan 拆解骨架再组件级编码', text: '复杂任务先输出结构方案供确认，再按组件级生成可运行前端代码，保持单文件体积可控与独立中文配置。' },
  { id: 'motion', label: '物理阻尼与共享形变微交互', text: '所有拖拽、推拉与视口切换必须具备起承转合的物理阻尼与原生微动机械声效反馈。' },
];

/**
 * 视口 03：AI 工具与开源 Skill 装配舱
 * 说明：融合龙御旧站真实技能沉淀、开源 Skill 目录及 8 款常年亲测好用的 AI 设计/编程工具（含真实官方入口）。
 */
export const SkillVaultViewport: React.FC = () => {
  const [subTab, setSubTab] = useState<'skills' | 'tools'>('skills');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedChips, setSelectedChips] = useState<string[]>(['formula', 'tacit']);

  const assembledPrompt = useMemo(() => {
    const pieces = PROMPT_CHIPS.filter((chip) => selectedChips.includes(chip.id)).map((c) => c.text);
    if (pieces.length === 0) {
      return '请至少点选一枚约束积木，即时拼装龙御私藏的 AI 视觉与编程提示词配方。';
    }
    return `【龙御 AI 设计与编程约束配方】${pieces.join(' ')}`;
  }, [selectedChips]);

  const handleCopy = (id: string, text: string) => {
    soundEngine.playDetent(2);
    navigator.clipboard?.writeText(text).catch(() => {
      // 忽略剪贴板权限异常
    });
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1600);
  };

  const handleToggleChip = (chipId: string) => {
    soundEngine.playSwitch(!selectedChips.includes(chipId));
    setSelectedChips((prev) =>
      prev.includes(chipId) ? prev.filter((id) => id !== chipId) : [...prev, chipId]
    );
  };

  return (
    <div className="vp-skills">
      <div className="vault-top-header">
        <div>
          <span className="vault-kicker">OPEN SKILL & REAL TOOLBOX // 知识库精选技能与亲测工具清单</span>
          <h2>把默会审美、提示词公式与亲测 AI 工具装进同一座武器库</h2>
        </div>

        <div className="vault-subtabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'skills'}
            className={`vault-tab-btn ${subTab === 'skills' ? 'is-active' : ''}`}
            onClick={() => {
              soundEngine.playDetent(0);
              setSubTab('skills');
            }}
          >
            <Package size={14} /> 开源 Skill 与方法沉淀（{OPEN_SKILLS.length}）
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'tools'}
            className={`vault-tab-btn ${subTab === 'tools' ? 'is-active' : ''}`}
            onClick={() => {
              soundEngine.playDetent(1);
              setSubTab('tools');
            }}
          >
            <Wrench size={14} /> 亲测工具箱 & 配方拼装（{AI_TOOLS.length}）
          </button>
        </div>
      </div>

      {subTab === 'skills' ? (
        <div className="skill-cards-grid">
          {OPEN_SKILLS.map((skill) => (
            <article key={skill.id} className="skill-vault-card">
              <div className="skill-card-head">
                <span className="skill-slug">{skill.slug}</span>
                <div className="skill-badges">
                  <span className="skill-ver">{skill.version}</span>
                  <span className="skill-state">{skill.status}</span>
                </div>
              </div>

              <h3>{skill.name}</h3>
              <span className="skill-target">
                {skill.category} · 适用：{skill.targetAgent}
              </span>
              <p>{skill.summary}</p>

              <ul className="skill-highlights">
                {skill.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>

              <div className="skill-cmd-bar">
                <code>{skill.installCmd}</code>
                <button
                  type="button"
                  className="btn-copy-cmd"
                  onClick={() => handleCopy(skill.id, skill.installCmd)}
                >
                  {copiedId === skill.id ? (
                    <>
                      <Check size={12} /> 已复制
                    </>
                  ) : (
                    <>
                      <Copy size={12} /> 复制内容
                    </>
                  )}
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="vault-tools-layout">
          <div className="ai-tool-list">
            {AI_TOOLS.map((tool) => (
              <article key={tool.id} className="ai-tool-card">
                <div className="tool-card-top">
                  <span className="tool-code">
                    {tool.code} · {tool.category}
                  </span>
                  <div className="tool-top-right">
                    <span className="tool-status">{tool.status}</span>
                    {tool.url && (
                      <a
                        href={tool.url}
                        target="_blank"
                        rel="noreferrer"
                        className="tool-ext-link"
                      >
                        官网 <ExternalLink size={11} />
                      </a>
                    )}
                  </div>
                </div>
                <h3>{tool.name}</h3>
                <p>{tool.summary}</p>
                <div className="tool-stack-row">
                  {tool.stack.map((tag) => (
                    <span key={tag} className="tool-tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="tool-snippet-box">
                  <code>{tool.snippet}</code>
                  <button
                    type="button"
                    className="btn-copy-snippet"
                    onClick={() => handleCopy(tool.id, tool.snippet)}
                  >
                    {copiedId === tool.id ? (
                      <>
                        <Check size={12} /> 已复制
                      </>
                    ) : (
                      <>
                        <Copy size={12} /> 复制贴士
                      </>
                    )}
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="prompt-mixer-box">
            <div className="prompt-mixer-head">
              <strong>
                <Terminal size={14} /> 亲手拼装 · 龙御反模板 AI 提示词配方
              </strong>
              <span>点选积木实时组合</span>
            </div>
            <div className="prompt-chip-row">
              {PROMPT_CHIPS.map((chip) => {
                const active = selectedChips.includes(chip.id);
                return (
                  <button
                    key={chip.id}
                    type="button"
                    className={`prompt-chip ${active ? 'is-active' : ''}`}
                    onClick={() => handleToggleChip(chip.id)}
                  >
                    <Cpu size={12} />
                    <span>{chip.label}</span>
                  </button>
                );
              })}
            </div>
            <div className="prompt-output-terminal">
              <p>{assembledPrompt}</p>
              <button
                type="button"
                className="btn-copy-prompt"
                onClick={() => handleCopy('prompt-mixer', assembledPrompt)}
                disabled={selectedChips.length === 0}
              >
                {copiedId === 'prompt-mixer' ? (
                  <>
                    <Check size={13} /> 已复制整段配方
                  </>
                ) : (
                  <>
                    <Copy size={13} /> 一键复制配方
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
