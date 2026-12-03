import React from 'react';
import { ArrowUpRight, Compass, Sliders, Sparkles } from 'lucide-react';
import { DESIGNER_PROFILE } from '../../data/designerProfile';
import { soundEngine } from '../../engines/soundEngine';

interface AdvisoryViewportProps {
  onJumpToManagement: () => void;
  onJumpToPrinter: () => void;
}

const CO_CREATE_STEPS = [
  {
    step: '01',
    title: '深度业务与现状诊断',
    desc: '拒绝盲目开画。先厘清商业增长瓶颈、品牌心智缺口或团队研发协作卡点。',
  },
  {
    step: '02',
    title: '建立秩序或 AI 真品原型',
    desc: '直接输出高识别度视觉骨架，或借助 AI 编程极速跑通可把玩的真实交互前端验证。',
  },
  {
    step: '03',
    title: '资产沉淀与团队赋能交付',
    desc: '把设计令牌、组件规范、AI 约束工作流完整交接给团队，确保长期自运转而非一次性外包。',
  },
];

/**
 * 视口 05：商业咨询与方法论蓝图
 * 说明：面向品牌主理人、创业者与企业负责人展示四类核心共创模式、三段式交付闭环，并直连“管理平衡仪”与“活字印票台”。
 */
export const AdvisoryViewport: React.FC<AdvisoryViewportProps> = ({
  onJumpToManagement,
  onJumpToPrinter,
}) => {
  return (
    <div className="vp-advisory">
      <div className="advisory-hero">
        <div>
          <span className="advisory-kicker">
            <Compass size={13} /> CO-CREATION BLUEPRINT // 商业咨询与全链路共创
          </span>
          <h2>不止于给出一套好看的图，而是帮你锻造可落地的竞争秩序</h2>
          <p>
            融合十年平面视觉、界面体系、带队管理与 AI 全栈编程实战，面向重视品牌溢价与产品体验的企业与独立创业者，提供高密度深度合作。
          </p>
        </div>

        <div className="advisory-hero-actions">
          <button
            type="button"
            className="btn-primary-stamp"
            onClick={() => {
              soundEngine.playDetent(2);
              onJumpToPrinter();
            }}
          >
            <Sparkles size={14} /> 撕取联名票 · 发起合作
          </button>
          <button
            type="button"
            className="btn-outline-tech"
            onClick={() => {
              soundEngine.playDetent(1);
              onJumpToManagement();
            }}
          >
            <Sliders size={14} /> 试玩管理平衡仪
            <ArrowUpRight size={14} />
          </button>
        </div>
      </div>

      {/* 四类核心商业共创服务卡片 */}
      <div className="advisory-service-grid">
        {DESIGNER_PROFILE.services.map((srv, idx) => (
          <article key={srv.title} className="advisory-service-card">
            <div className="adv-card-num">0{idx + 1}</div>
            <h3>{srv.title}</h3>
            <p>{srv.desc}</p>
            <div className="adv-deliverable">{srv.deliverable}</div>
          </article>
        ))}
      </div>

      {/* 三段式高密度共创路径 */}
      <div className="advisory-process-band">
        <div className="process-band-title">三段式高密度合作节奏</div>
        <div className="process-steps-row">
          {CO_CREATE_STEPS.map((item) => (
            <div key={item.step} className="process-step-box">
              <span>阶段 {item.step}</span>
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
