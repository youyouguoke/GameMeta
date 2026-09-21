/**
 * Evidence taxonomy — GameMeta V1.2（Evidence-First Content Expansion & Validation Plan §3）
 *
 * 所有游戏事实与规则必须挂 Evidence Level；展示层统一用 label/description。
 * E5（Inference）必须显式标注；Unknown 不进入确定性规则。
 */

export type EvidenceLevel = 'E1' | 'E2' | 'E3' | 'E4' | 'E5' | 'unknown';

export const EVIDENCE_META: Record<EvidenceLevel, { label: string; description: string; ruleGrade: string }> = {
  E1: { label: 'E1 · Official', description: 'Official page, announcement, or explicit in-game statement', ruleGrade: 'Can anchor core rules' },
  E2: { label: 'E2 · Verified', description: 'Repeatedly tested / independently verified by GameMeta', ruleGrade: 'Can anchor core rules' },
  E3: { label: 'E3 · Corroborated', description: 'Multiple independent reliable sources agree', ruleGrade: 'Use with care' },
  E4: { label: 'E4 · Community', description: 'Single community source, wiki, or unverified report', ruleGrade: 'Not for core rules' },
  E5: { label: 'E5 · Inference', description: 'GameMeta inference from existing facts — explicitly labeled', ruleGrade: 'Must be flagged as inference' },
  unknown: { label: 'Unknown', description: 'Cannot be confirmed', ruleGrade: 'Never enters deterministic rules' },
};

/** 工具事实风险分级（Plan §16） */
export type ToolRisk = 'low' | 'low_mid' | 'mid' | 'mid_high' | 'high' | 'very_high';

export const TOOL_RISK_META: Record<ToolRisk, { label: string; note: string }> = {
  low: { label: 'Fact risk: Low', note: 'Pure arithmetic over user-provided values — no game-fact claims' },
  low_mid: { label: 'Fact risk: Low–Mid', note: 'Checklist over verified constraints' },
  mid: { label: 'Fact risk: Mid', note: 'Decision tree — each branch must carry its own evidence' },
  mid_high: { label: 'Fact risk: Mid–High', note: 'Diagnosis — outputs next checks, not causes; inference branches flagged' },
  high: { label: 'Fact risk: High', note: 'Recommendation engine — requires E1/E2 anchors for every core rule' },
  very_high: { label: 'Fact risk: Very High', note: 'Optimization / comparison — not allowed until evidence base matures' },
};

/** 新 Tool 上线前的准入检查（Plan §17）——逐项 true 才允许开发 */
export interface ToolAdmission {
  userQuestion: boolean;      // 1. 明确用户问题
  factBasis: boolean;         // 2. 至少一个可靠事实基础
  rulesEvidenced: boolean;    // 3. 所有核心规则有 Evidence
  explainable: boolean;       // 4. 规则可解释
  notPseudoPrecise: boolean;  // 5. 结果不是伪精确
  unknownAllowed: boolean;    // 6. Unknown 是合法结果
  hasNextAction: boolean;     // 7. 有对应 Next Action
}

/** 内容节点模型（Plan §23）——单一 canonical URL + metadata 分类，不再开双重路径 */
export interface ContentNode {
  id: string;
  game: 'halloween-the-game' | 'command-an-army' | 'narinig-mo-ba';
  type: 'tool' | 'guide' | 'reference';
  url: string;
  decisionQuestion: string;
  phase: 'preparation' | 'during' | 'after';
  decisionType?: 'decide' | 'diagnose' | 'calculate';
  evidenceLevel: EvidenceLevel;
  lastVerified: string;
  relatedTools: string[];
  relatedGuides: string[];
  nextAction: string | null;
}
