/**
 * Why Did My Army Fail? — 确定性 Rule Tree（Release §22-30）。
 * 5 问，Yes/No/Not sure。输出 "Next Check" 而不是"你的问题是X"。
 * 规则优先级：over_limit > frontline > objective > engagement > insufficient。
 * Not sure 不视为 No——某问题 unknown 时不能用它排除分支，但也不足以单独定位（与三态语义一致）。
 *
 * V1.2 Evidence Chain（方案 §4/§13/§24）：每个 Next Check 挂 evidence_level + 说明。
 * 无可靠来源的分支（frontline/objective/formation）一律标 E5 Inference，
 * 并向用户明示 "cannot currently be confirmed from reliable sources"。
 */

import type { EvidenceLevel } from '../evidence';

export type FailAnswer = 'yes' | 'no' | 'not_sure';

export interface ArmyFailInput {
  overLimit: FailAnswer;
  frontlineCollapsed: FailAnswer;
  objectiveLost: FailAnswer;
  engagementProblem: FailAnswer;
  stillUnsure: FailAnswer;
}

export type NextCheck =
  | 'star_limit'
  | 'frontline_coverage'
  | 'objective_control'
  | 'formation_command'
  | 'insufficient';

export interface DiagnosisResult {
  nextCheck: NextCheck;
  /** 触发该结论的问题与回答（可解释性） */
  basedOn: { question: string; answer: FailAnswer } | null;
  checks: string[];
}

export const QUESTIONS: { id: keyof ArmyFailInput; question: string }[] = [
  { id: 'overLimit', question: 'Did your army exceed the Star Limit?' },
  { id: 'frontlineCollapsed', question: 'Did your frontline collapse early?' },
  { id: 'objectiveLost', question: 'Did you lose the objective?' },
  { id: 'engagementProblem', question: 'Did your army struggle to reach or engage the enemy?' },
  { id: 'stillUnsure', question: 'Are you still unsure what caused the loss?' },
];

export function diagnose(a: ArmyFailInput): DiagnosisResult {
  const y = (v: FailAnswer) => v === 'yes';

  if (y(a.overLimit)) {
    return {
      nextCheck: 'star_limit',
      basedOn: { question: QUESTIONS[0].question, answer: a.overLimit },
      checks: ['Open the Star Limit Calculator and re-check your army cost', 'Remove or swap units until the total fits the limit'],
    };
  }
  if (y(a.frontlineCollapsed)) {
    return {
      nextCheck: 'frontline_coverage',
      basedOn: { question: QUESTIONS[1].question, answer: a.frontlineCollapsed },
      checks: ['Frontline coverage of your formation', 'Formation position', 'Command timing'],
    };
  }
  if (y(a.objectiveLost)) {
    return {
      nextCheck: 'objective_control',
      basedOn: { question: QUESTIONS[2].question, answer: a.objectiveLost },
      checks: ['Objective control and positioning', 'Unit allocation around the objective'],
    };
  }
  if (y(a.engagementProblem)) {
    return {
      nextCheck: 'formation_command',
      basedOn: { question: QUESTIONS[3].question, answer: a.engagementProblem },
      checks: ['Formation movement and spacing', 'Command usage timing'],
    };
  }
  // 全部 No 或 Not sure：没有足够信息定位原因（§28/§30 ELSE 分支）
  return {
    nextCheck: 'insufficient',
    basedOn: y(a.stillUnsure) ? { question: QUESTIONS[4].question, answer: a.stillUnsure } : null,
    checks: [],
  };
}

export const NEXT_CHECK_META: Record<NextCheck, { title: string; whyPrefix: string; guideHref: string | null; evidenceLevel: EvidenceLevel; evidenceNote: string }> = {
  star_limit: {
    title: 'Star Limit',
    whyPrefix: 'You reported that your army exceeded the Star Limit. An over-limit army starts at a structural disadvantage, so this is the first thing to rule out.',
    guideHref: '/games/command-an-army/tools/star-limit/',
    evidenceLevel: 'E3',
    evidenceNote: 'E3 · Corroborated. The Star Limit mechanic is described consistently by multiple independent game guides. The recommendation itself is arithmetic over your own report, not a game-fact claim.',
  },
  frontline_coverage: {
    title: 'Frontline coverage',
    whyPrefix: 'You reported that your frontline collapsed early. Your first check should be whether your formation has enough frontline coverage for the situation — not that "your formation is wrong".',
    guideHref: '/games/command-an-army/guides/star-limit/',
    evidenceLevel: 'E5',
    evidenceNote: 'E5 · Inference. Formation and coverage mechanics cannot currently be confirmed from reliable sources. This check only structures your own observation — it does not claim a verified game mechanism.',
  },
  objective_control: {
    title: 'Objective control',
    whyPrefix: 'You reported losing the objective. Check how your formation covers and contests the objective before judging unit strength.',
    guideHref: null,
    evidenceLevel: 'E5',
    evidenceNote: 'E5 · Inference. Objective-control mechanics cannot currently be confirmed from reliable sources. This is a structured self-check, not a verified diagnosis.',
  },
  formation_command: {
    title: 'Formation and command usage',
    whyPrefix: 'You reported struggling to reach or engage the enemy. Check formation movement and command timing before changing units.',
    guideHref: null,
    evidenceLevel: 'E5',
    evidenceNote: 'E5 · Inference. The impact of formation and command timing on engagement cannot currently be confirmed from reliable sources.',
  },
  insufficient: {
    title: 'Insufficient information',
    whyPrefix: 'GameMeta cannot determine the cause from the available information. This tool cannot analyze your actual battle data — it only structures what you already observed.',
    guideHref: null,
    evidenceLevel: 'unknown',
    evidenceNote: 'Not a rule — the honest fallback. Insufficient information is a legitimate result (Tool Admission Criterion 6), not a failure of the tool.',
  },
};
