/**
 * What Should I Check Next? — Narinig Mo Ba? 旗舰 Tool（V1.3 方案 §7/§8/§9/§21）。
 *
 * 确定性 Observation → Progression 规则树：
 *   用户报告"当前状态"（而非 Day 编号）→ 输出 NEXT CHECK（不是"你的问题是 X"）。
 *
 * Evidence Chain（§21）：每条规则挂 ruleId / condition / next_action / evidence_level / sources / last_verified。
 * 第三方攻略共识只到 E3（§25）；review_clues 为 E5 显式推理；Unknown 是合法结果。
 */

import type { EvidenceLevel } from '../evidence';

export type NmbState =
  | 'interaction_active'
  | 'dialogue_unfinished'
  | 'dont_know_request'
  | 'task_done_no_change'
  | 'think_missed'
  | 'nothing_happens';

export type GateAnswer = 'yes' | 'no' | 'not_sure';

export type NmbNextCheck =
  | 'complete_interaction'
  | 'finish_dialogue'
  | 'recheck_request'
  | 'check_transition'
  | 'review_clues'
  | 'insufficient';

export interface NmbResult {
  nextCheck: NmbNextCheck;
  /** 触发的规则（可解释性，§21 Rule ID） */
  ruleId: string;
  /** 触发依据（用户的选择路径） */
  basedOn: string[];
}

export const STATE_OPTIONS: { id: NmbState; label: string; detail: string }[] = [
  { id: 'interaction_active', label: 'A customer interaction is still active', detail: 'Someone is at the counter / a transaction is mid-flow.' },
  { id: 'dialogue_unfinished', label: 'Dialogue hasn\u2019t finished', detail: 'Text is still typing, or a conversation seems mid-way.' },
  { id: 'dont_know_request', label: 'I don\u2019t know what the customer wants', detail: 'I can\u2019t tell which item or step is being asked for.' },
  { id: 'task_done_no_change', label: 'I completed the task but nothing changed', detail: 'The order looked done, but the scene didn\u2019t move on.' },
  { id: 'think_missed', label: 'I think I missed something', detail: 'I may have skipped a detail and want to re-orient.' },
  { id: 'nothing_happens', label: 'Nothing seems to happen', detail: 'No clear signal at all — run the full progression gate.' },
];

export const GATE_QUESTIONS: { id: 'interactionDone' | 'dialogueDone' | 'requestDone'; question: string }[] = [
  { id: 'interactionDone', question: 'Is the current customer interaction complete (order handed over, change given)?' },
  { id: 'dialogueDone', question: 'Has the latest dialogue, animation, and audio fully finished?' },
  { id: 'requestDone', question: 'Was the latest request fully completed — right item, price checked, payment handled?' },
];

/** 直达状态 → Next Check */
export function checkState(state: NmbState): NmbResult {
  const map: Record<NmbState, NmbNextCheck> = {
    interaction_active: 'complete_interaction',
    dialogue_unfinished: 'finish_dialogue',
    dont_know_request: 'recheck_request',
    task_done_no_change: 'check_transition',
    think_missed: 'review_clues',
    nothing_happens: 'insufficient', // nothing_happens 应先走 gate chain，由组件保证
  };
  return {
    nextCheck: map[state],
    ruleId: state === 'think_missed' ? 'NMB-PROG-005' : {
      interaction_active: 'NMB-PROG-001',
      dialogue_unfinished: 'NMB-PROG-002',
      dont_know_request: 'NMB-PROG-003',
      task_done_no_change: 'NMB-PROG-004',
      nothing_happens: 'NMB-PROG-000',
      think_missed: 'NMB-PROG-005',
    }[state],
    basedOn: [STATE_OPTIONS.find((o) => o.id === state)!.label],
  };
}

/** Nothing seems to happen → 顺序过 4 道 gate（§7 Step 2） */
export function runGateChain(a: Record<'interactionDone' | 'dialogueDone' | 'requestDone', GateAnswer>): NmbResult {
  const basedOn = ['Nothing seems to happen'];
  const g = (v: GateAnswer) => (v === 'yes' ? true : v === 'no' ? false : null);

  const gi = g(a.interactionDone);
  if (gi === false) return { nextCheck: 'complete_interaction', ruleId: 'NMB-PROG-001', basedOn: [...basedOn, GATE_QUESTIONS[0].question + ' → No'] };
  const gd = g(a.dialogueDone);
  if (gd === false) return { nextCheck: 'finish_dialogue', ruleId: 'NMB-PROG-002', basedOn: [...basedOn, GATE_QUESTIONS[1].question + ' → No'] };
  const gr = g(a.requestDone);
  if (gr === false) return { nextCheck: 'recheck_request', ruleId: 'NMB-PROG-003', basedOn: [...basedOn, GATE_QUESTIONS[2].question + ' → No'] };

  // 全 yes → 检查 transition；存在 not_sure → 诚实的 insufficient（三态语义：not_sure 不排除也不定位）
  if (gi === true && gd === true && gr === true) {
    return { nextCheck: 'check_transition', ruleId: 'NMB-PROG-004', basedOn: [...basedOn, 'All three progression gates passed'] };
  }
  return {
    nextCheck: 'insufficient',
    ruleId: 'NMB-PROG-000',
    basedOn: [...basedOn, 'At least one gate answered Not sure'],
  };
}

export interface NmbNextCheckMeta {
  title: string;
  statement: string; // "NEXT CHECK" 正文（§8：不是"你的问题是X"）
  why: string;
  evidenceLevel: EvidenceLevel;
  evidenceNote: string;
  doesNotTellYou: string;
  guideHref: string | null;
  factIds: string[];
}

export const NEXT_CHECK_META: Record<NmbNextCheck, NmbNextCheckMeta> = {
  complete_interaction: {
    title: 'Complete the current interaction',
    statement: 'Complete the current customer interaction before checking for the next progression event.',
    why: 'Multiple independent guides describe the same stuck pattern: the scene does not advance while a transaction is still open. Finish the order — item on the counter, price handled, change returned — and let the customer finish.',
    evidenceLevel: 'E3',
    evidenceNote: 'E3 · Corroborated. Consistent across independent walkthroughs grounded in official itch.io discussions. No official progression manual exists, so this is not E1/E2.',
    doesNotTellYou: 'This check does not determine whether you have missed a story clue.',
    guideHref: '/games/narinig-mo-ba/guides/what-should-i-do-when-progression-stops/',
    factIds: ['F08', 'F09'],
  },
  finish_dialogue: {
    title: 'Let the dialogue finish',
    statement: 'Finish / wait for the current dialogue, animation, and audio before clicking again.',
    why: 'Rapid clicking during dialogue is one of the most commonly reported "stuck" causes for story-driven games. NMB\u2019s scenes advance on conversation completion — give text, animation, and audio time to land.',
    evidenceLevel: 'E3',
    evidenceNote: 'E3 · Corroborated across independent guides and player reports on the official page.',
    doesNotTellYou: 'This check does not tell you which dialogue choice to pick.',
    guideHref: '/games/narinig-mo-ba/guides/what-should-i-do-when-progression-stops/',
    factIds: ['F09'],
  },
  recheck_request: {
    title: 'Re-check the request',
    statement: 'Re-read the customer\u2019s request, then move slowly through the store views before concluding an item is missing.',
    why: 'Illustrated packaging makes nearby products look similar, and the requested item is often simply in another view. The first requests teach the store layout — treat this as orientation, not failure.',
    evidenceLevel: 'E3',
    evidenceNote: 'E3 · Corroborated. Controls and store layout descriptions are consistent across independent guides (community-documented; no official controls manual).',
    doesNotTellYou: 'This check does not identify the requested item for your specific scene.',
    guideHref: '/games/narinig-mo-ba/guides/how-to-know-what-to-check-next/',
    factIds: ['F07', 'F08'],
  },
  check_transition: {
    title: 'Check the next transition',
    statement: 'The routine checks passed — give the next scene transition or story event a moment to trigger, and avoid frantic clicking.',
    evidenceLevel: 'E3',
    why: 'When order, price, payment, and dialogue are all complete, progression depends on the scene transition. A quiet or tense scene is often the game changing tone — let it breathe. If you are on an older build, update first: v1.1.1 (2026-09-17) fixed a softlock near the end of the story.',
    evidenceNote: 'E3 · Corroborated for the transition behavior. The version warning is E1 — developer devlog, 2026-09-17.',
    doesNotTellYou: 'This check cannot determine whether a dialogue detail you chose mattered for the story.',
    guideHref: '/games/narinig-mo-ba/guides/what-should-i-do-when-progression-stops/',
    factIds: ['F09', 'F04'],
  },
  review_clues: {
    title: 'Review recent dialogue and changes',
    statement: 'Review the most recent dialogue, repeated names or requests, and any object or event that changed before deciding you are stuck.',
    why: 'NMB is observation-driven: conversations carry the progression information. Re-orienting on what just changed is the safest way to decide what to check next without spoiling the story.',
    evidenceLevel: 'E5',
    evidenceNote: 'E5 · Inference. "Observation carries progression information" is a GameMeta inference from the game\u2019s officially stated premise and guide consensus — not a confirmed mechanism.',
    doesNotTellYou: 'This check cannot tell you which specific clue, if any, is required for a story event.',
    guideHref: '/games/narinig-mo-ba/guides/how-to-know-what-to-check-next/',
    factIds: ['F01'],
  },
  insufficient: {
    title: 'Insufficient information',
    statement: 'GameMeta cannot determine the next check from the available information. This is a legitimate result — Unknown stays unknown.',
    why: 'You answered "Not sure" on at least one progression gate, or the tool has no verified rule that fits. If you are on an older build, update first: v1.1.1 (2026-09-17) fixed a late-story softlock. Otherwise, re-run the gates after watching the scene once more without clicking.',
    evidenceLevel: 'unknown',
    evidenceNote: 'Not a rule — the honest fallback. The version warning is E1 (developer devlog). Unknown Result Rate is a tracked GameMeta metric (方案 §38).',
    doesNotTellYou: 'This result does not mean the game is broken — only that this tool cannot narrow it further.',
    guideHref: '/games/narinig-mo-ba/guides/what-should-i-do-when-progression-stops/',
    factIds: ['F04'],
  },
};
