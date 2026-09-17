/**
 * GameMeta Escape Decision Engine — 类型定义（PRD §12-13, §17-18, §24）
 * FACT LAYER 与 UI 分离；unknown 是独立状态，不等于 false（PRD §19）。
 */

export type EvidenceLevel = 'E1' | 'E2' | 'E3' | 'E4' | 'E5' | 'unknown';

export interface Evidence {
  id: string;
  level: EvidenceLevel;
  source: string;
  /** 该来源具体验证了什么 */
  verifies: string;
  patch: string;
  date: string;
}

export type ItemStatus = 'verified' | 'limited' | 'unknown';

export interface ItemDef {
  id: string;
  name: string;
  status: ItemStatus;
  note?: string;
}

export type RequirementMode = 'all' | 'any';

export interface Requirement {
  mode: RequirementMode;
  items: string[];
  /** 人类可读描述，用于 Missing / Alternative 展示 */
  label: string;
}

export interface RouteDef {
  /** URL slug，用于 guide 页锚点 */
  slug: string;
  id: string;
  name: string;
  /** verified | limited | review-needed（PRD §37） */
  status: 'verified' | 'limited' | 'review-needed';
  requirements: Requirement[];
  /** Police Wagon 链式步骤（PRD §15）等条件型流程 */
  conditionalSteps?: string[];
  /**
   * 开启前的固定前置动作（非物品需求，如清除藤蔓/木板障碍物）。
   * 决策结果生成 Do This Next 时置于最前（多数信源确认的前置步骤）。
   */
  prepSteps?: string[];
  /** 人类可读的已知机制说明（evidence-bounded，PRD §15） */
  knownMechanics?: string[];
  avoidDefault?: boolean;
  evidence: string[];
  sourceVersion: string;
  lastVerified: string;
}

/** ---- 用户输入（PRD §8-11） ---- */

export interface EscapeAnswers {
  /** Q1 已发现的逃生点 id 列表；notSure=true 表示「Not sure」；none=true 表示「None yet」 */
  discovered: string[];
  discoveredNotSure: boolean;
  discoveredNone: boolean;
  /** Q2 持有物品 id 列表；notSure=true 表示「Not sure」；空数组且无 notSure = 全部未知 */
  items: string[];
  itemsNotSure: boolean;
  /** Q3 进度；null = Not sure（未知） */
  progress: 'ready' | 'almost' | 'missing-multiple' | 'not-started' | null;
  /** Q4 Michael 状态；null = Not sure */
  michael: 'unseen' | 'far' | 'nearby' | 'chasing' | null;
  /** Q5 队伍状态；null = Not sure */
  team: 'alone' | 'nearby' | 'most-nearby' | 'helping-residents' | null;
}

/** ---- 引擎输出（PRD §18, §21-23） ---- */

export type ResultStatus = 'recommended' | 'both-viable' | 'not-ready' | 'insufficient-information';

export type TriState = 'yes' | 'no' | 'unknown';

export interface RouteAssessment {
  routeId: string;
  discovered: TriState;
  /** 每个需求组的满足状态 */
  requirementStates: { label: string; state: TriState }[];
  missingItems: string[];
  unknownItems: string[];
  eligibility: 'eligible' | 'not-ready' | 'unknown-blocked' | 'not-discovered';
  appliedRules: string[];
}

export interface DecisionResult {
  status: ResultStatus;
  /** Recommended 时的主路线 / Not Ready 时最接近的路线 */
  primaryRouteId: string | null;
  /** Both Viable 时的全部可行路线 */
  viableRouteIds: string[];
  assessments: RouteAssessment[];
  /** 可审计规则应用记录（PRD §24） */
  appliedRules: { ruleId: string; description: string; evidence: string; empiricalValidation: boolean }[];
  /** Explanation Engine 输出（PRD §23） */
  explanation: {
    why: string[];
    missing: string[];
    next: string[];
    ifMichaelShowsUp: string | null;
  };
  alternative: { routeId: string; condition: string } | null;
}

export interface DecisionRuleMeta {
  ruleId: string;
  description: string;
  evidence: string;
  empiricalValidation: boolean;
}
