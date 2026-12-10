import React from 'react';
import { PortalDeckType } from '../data/designerProfile';

interface PortalCoverArtProps {
  deckId: PortalDeckType;
}

/**
 * 首页五大核心入口卡匣专属原创矢量封面
 * 说明：每张大类入口卡拥有极高辨识度的平面构成视觉语言，远看像美术馆藏品卡带，近看直指其核心领域。
 */
export const PortalCoverArt: React.FC<PortalCoverArtProps> = React.memo(({ deckId }) => {
  switch (deckId) {
    /* 01 作品档案库：瑞士排印 × 胶片取景框 */
    case 'portfolio':
      return (
        <svg viewBox="0 0 360 220" className="poster-svg" aria-hidden="true">
          <rect width="360" height="220" fill="#F2ECE0" />
          {[86, 64, 42].map((r, i) => (
            <circle
              key={r}
              cx="126"
              cy="116"
              r={r}
              fill="none"
              stroke={i === 0 ? '#181816' : 'rgba(24,24,22,0.32)'}
              strokeWidth={i === 0 ? 2 : 1.2}
            />
          ))}
          <circle cx="126" cy="116" r="22" fill="#E53E24" />
          <rect x="214" y="24" width="122" height="172" fill="#181816" />
          <rect x="232" y="42" width="86" height="58" fill="#1A4BFF" />
          <circle cx="275" cy="71" r="16" fill="#F2ECE0" />
          <rect x="232" y="116" width="68" height="7" fill="#F2ECE0" />
          <rect x="232" y="132" width="44" height="7" fill="#E53E24" />
          <text x="22" y="30" fill="#181816" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)">
            ARCHIVE // 精选作品馆
          </text>
          <text x="232" y="178" fill="#D49A3A" fontSize="9.5" fontFamily="var(--font-mono)">
            05 CASES · X-RAY
          </text>
        </svg>
      );

    /* 02 AI 实验室：暗夜脉冲示波与实时运行窗口 */
    case 'ailab':
      return (
        <svg viewBox="0 0 360 220" className="poster-svg" aria-hidden="true">
          <defs>
            <linearGradient id="lab-beam" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#F97316" />
            </linearGradient>
          </defs>
          <rect width="360" height="220" fill="#0B111C" />
          {Array.from({ length: 10 }).map((_, i) => (
            <line
              key={i}
              x1={20 + i * 36}
              y1={0}
              x2={20 + i * 36}
              y2={220}
              stroke="rgba(56, 189, 248, 0.1)"
              strokeWidth="1"
            />
          ))}
          <rect x="22" y="22" width="316" height="176" rx="8" fill="#131B2A" stroke="#26364F" strokeWidth="1.5" />
          <circle cx="38" cy="37" r="4" fill="#EF4444" />
          <circle cx="51" cy="37" r="4" fill="#F59E0B" />
          <circle cx="64" cy="37" r="4" fill="#10B981" />
          <text x="82" y="41" fill="#94A3B8" fontSize="9" fontFamily="var(--font-mono)">
            AI LAB // WEB CODING SANDBOX
          </text>
          <path
            d="M 38 144 Q 90 80, 146 132 T 254 114 T 322 92"
            fill="none"
            stroke="url(#lab-beam)"
            strokeWidth="3"
          />
          <circle cx="254" cy="114" r="24" fill="rgba(56, 189, 248, 0.16)" stroke="#38BDF8" strokeWidth="1.6" />
          <circle cx="254" cy="114" r="6" fill="#F97316" />
          <text x="38" y="178" fill="#10B981" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)">
            &gt; LIVE EXPERIMENTS · 60FPS
          </text>
        </svg>
      );

    /* 03 AI 工具与 Skill 开源库：模块化积木插槽与命令行 */
    case 'skills':
      return (
        <svg viewBox="0 0 360 220" className="poster-svg" aria-hidden="true">
          <rect width="360" height="220" fill="#151917" />
          <rect x="22" y="22" width="148" height="80" rx="5" fill="#1E2622" stroke="#10B981" strokeWidth="1.5" />
          <text x="34" y="46" fill="#34D399" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)">
            SKILL.md // 开源包
          </text>
          <rect x="34" y="60" width="96" height="6" rx="2" fill="#E2E8F0" opacity="0.8" />
          <rect x="34" y="74" width="66" height="6" rx="2" fill="#10B981" opacity="0.7" />

          <rect x="186" y="22" width="152" height="80" rx="5" fill="#1F242D" stroke="#38BDF8" strokeWidth="1.5" />
          <text x="198" y="46" fill="#38BDF8" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)">
            PROMPT // 反模板配方
          </text>
          <circle cx="212" cy="72" r="10" fill="#E53E24" />
          <circle cx="240" cy="72" r="10" fill="#F59E0B" />
          <circle cx="268" cy="72" r="10" fill="#10B981" />

          <rect x="22" y="118" width="316" height="78" rx="5" fill="#0D100F" stroke="rgba(255,255,255,0.16)" />
          <text x="36" y="146" fill="#10B981" fontSize="11" fontFamily="var(--font-mono)">
            $ npx skills add longyu/anti-slop-ui
          </text>
          <text x="36" y="172" fill="#94A3B8" fontSize="9.5" fontFamily="var(--font-mono)">
            ✓ 审美约束令牌 · 物理微交互 · 走查技能
          </text>
        </svg>
      );

    /* 04 设计与 AI 笔记：高定丝网期刊与汉字排印 */
    case 'notes':
      return (
        <svg viewBox="0 0 360 220" className="poster-svg" aria-hidden="true">
          <rect width="360" height="220" fill="#F5EED2" />
          <g style={{ mixBlendMode: 'multiply' }}>
            <circle cx="116" cy="112" r="68" fill="#0095D9" opacity="0.85" />
            <circle cx="164" cy="104" r="68" fill="#E6005A" opacity="0.85" />
          </g>
          <rect x="220" y="24" width="116" height="172" fill="#FAF7EB" stroke="#181816" strokeWidth="1.8" />
          <line x1="236" y1="54" x2="318" y2="54" stroke="#181816" strokeWidth="2.5" />
          <line x1="236" y1="74" x2="302" y2="74" stroke="#8A867C" strokeWidth="1.5" />
          <line x1="236" y1="92" x2="314" y2="92" stroke="#8A867C" strokeWidth="1.5" />
          <line x1="236" y1="110" x2="294" y2="110" stroke="#8A867C" strokeWidth="1.5" />
          <rect x="236" y="138" width="82" height="36" fill="#E6005A" />
          <text x="247" y="160" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)">
            ISSUE 04
          </text>
          <text x="42" y="138" fill="#121212" fontSize="66" fontWeight="900" fontFamily="Noto Serif SC, serif">
            笔记
          </text>
        </svg>
      );

    /* 05 商业咨询与方法论：黄金杠杆与协作蓝图 */
    case 'advisory':
    default:
      return (
        <svg viewBox="0 0 360 220" className="poster-svg" aria-hidden="true">
          <rect width="360" height="220" fill="#E4DFD3" />
          <line x1="62" y1="168" x2="298" y2="54" stroke="#222220" strokeWidth="3" />
          <polygon points="180,112 156,174 204,174" fill="#222220" />
          <circle cx="84" cy="136" r="28" fill="#224488" />
          <circle cx="276" cy="78" r="34" fill="#D49017" />
          <circle cx="180" cy="60" r="18" fill="#E53E24" />
          <text x="68" y="140" fill="#FFFFFF" fontSize="11" fontWeight="700">
            秩序
          </text>
          <text x="260" y="83" fill="#FFFFFF" fontSize="11" fontWeight="700">
            共创
          </text>
          <text x="22" y="30" fill="#222220" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)">
            ADVISORY // 商业咨询与方法论
          </text>
        </svg>
      );
  }
});
