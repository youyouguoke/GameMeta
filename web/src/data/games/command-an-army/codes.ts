/**
 * Command An Army — Codes Reference Data（V1.1 Validation Release）
 *
 * 证据纪律（Release §10-12, §34）：
 * - 绝不标 Working / 100% Active / Guaranteed——除非有对应证据。
 * - 状态只用四级：verified / corroborated / reported / unknown。
 * - 信源之间有冲突时如实标注（例如 credits 的奖励数额、COMMANDER 的奖励）。
 *
 * 信源（2026-09 核查）：
 * - S1: commandanarmy.me（独立粉丝站，自称 2026-09-06 实测）
 * - S2: Beebom codes list（2026-09-14 更新）
 */

export type CodeStatus = 'reported_active' | 'reported_expired' | 'unknown';
export type CodeEvidence = 'verified' | 'corroborated' | 'reported' | 'unknown';

export interface ArmyCode {
  code: string;
  /** 奖励描述；有争议或未知时为 null */
  reward: string | null;
  rewardNote?: string;
  status: CodeStatus;
  evidenceLevel: CodeEvidence;
  /** 证据说明（什么来源、多少来源） */
  evidence: string;
  lastVerified: string;
  sources: string[];
}

export const CODE_SOURCES = {
  S1: 'commandanarmy.me (independent fan guide, self-reported verification 2026-09-06)',
  S2: 'Beebom codes list (updated 2026-09-14)',
} as const;

export const codes: ArmyCode[] = [
  {
    code: 'RELEASE',
    reward: '500 Gems',
    status: 'reported_active',
    evidenceLevel: 'corroborated',
    evidence: 'Two independent code lists agree; also listed on the official Roblox game page per S1.',
    lastVerified: '2026-09-16',
    sources: ['S1', 'S2'],
  },
  {
    code: '1MVISITS',
    reward: '1,000 Gems',
    status: 'reported_active',
    evidenceLevel: 'reported',
    evidence: 'Reported working by S1 ("widely reported working"); not yet independently verified by GameMeta.',
    lastVerified: '2026-09-16',
    sources: ['S1'],
  },
  {
    code: 'SORRY',
    reward: '1,000 Gems',
    status: 'reported_active',
    evidenceLevel: 'reported',
    evidence: 'Listed as active by S2; not present on S1 list — treated as reported, not corroborated.',
    lastVerified: '2026-09-16',
    sources: ['S2'],
  },
  {
    code: 'credits',
    reward: '1,000 Gems',
    rewardNote: 'Sources disagree on the exact reward — verify in game.',
    status: 'reported_active',
    evidenceLevel: 'reported',
    evidence: 'S1 lists it as active with a disputed reward amount.',
    lastVerified: '2026-09-16',
    sources: ['S1'],
  },
  {
    code: 'SHIELDBREAKER',
    reward: '700 Gems',
    status: 'reported_active',
    evidenceLevel: 'reported',
    evidence: 'Listed as new/active by S2 (2026-09-14); single source.',
    lastVerified: '2026-09-16',
    sources: ['S2'],
  },
  {
    code: 'CONQUER',
    reward: '500 Gems',
    status: 'reported_active',
    evidenceLevel: 'reported',
    evidence: 'Listed as active by S2; single source.',
    lastVerified: '2026-09-16',
    sources: ['S2'],
  },
  {
    code: 'OPTIMIZE',
    reward: '700 Gems',
    status: 'reported_active',
    evidenceLevel: 'reported',
    evidence: 'Listed as active by S2; single source.',
    lastVerified: '2026-09-16',
    sources: ['S2'],
  },
  {
    code: 'WAR',
    reward: '500 Gems',
    status: 'reported_active',
    evidenceLevel: 'reported',
    evidence: 'Listed as active by S2; single source.',
    lastVerified: '2026-09-16',
    sources: ['S2'],
  },
  {
    code: 'COMMANDER',
    reward: null,
    rewardNote: 'Reward amount not stated by the source.',
    status: 'reported_active',
    evidenceLevel: 'reported',
    evidence: 'Listed as active by S2 but with no reward amount.',
    lastVerified: '2026-09-16',
    sources: ['S2'],
  },
  {
    code: 'Humvi',
    reward: null,
    status: 'unknown',
    evidenceLevel: 'unknown',
    evidence: 'Mentioned by S1 as unverified — try it, but expect it to fail.',
    lastVerified: '2026-09-16',
    sources: ['S1'],
  },
];

/** 已过期（信源报告），保留避免玩家浪费输入时间 */
export const expiredCodes: ArmyCode[] = [
  { code: 'FIXED7', reward: null, status: 'reported_expired', evidenceLevel: 'reported', evidence: 'Reported expired by S1.', lastVerified: '2026-09-16', sources: ['S1'] },
  { code: 'U1TRAS3CR3T', reward: null, status: 'reported_expired', evidenceLevel: 'reported', evidence: 'Reported expired by S1.', lastVerified: '2026-09-16', sources: ['S1'] },
  { code: 'Trooper', reward: null, status: 'reported_expired', evidenceLevel: 'reported', evidence: 'Reported expired by S1.', lastVerified: '2026-09-16', sources: ['S1'] },
  { code: 'BUGFIX', reward: null, status: 'reported_expired', evidenceLevel: 'reported', evidence: 'Listed as expired by S2.', lastVerified: '2026-09-16', sources: ['S2'] },
  { code: 'LEBALANCE', reward: null, status: 'reported_expired', evidenceLevel: 'reported', evidence: 'Listed as expired by S2.', lastVerified: '2026-09-16', sources: ['S2'] },
  { code: '10KGoal', reward: null, status: 'reported_expired', evidenceLevel: 'reported', evidence: 'Listed as expired by S2.', lastVerified: '2026-09-16', sources: ['S2'] },
  { code: 'D0ggy103', reward: null, status: 'reported_expired', evidenceLevel: 'reported', evidence: 'Listed as expired by S2.', lastVerified: '2026-09-16', sources: ['S2'] },
  { code: 'CONQUEST', reward: null, status: 'reported_expired', evidenceLevel: 'reported', evidence: 'Listed as expired by S2.', lastVerified: '2026-09-16', sources: ['S2'] },
];

/**
 * "What Should I Redeem First?"（Release §13）——基于已确认奖励的确定性判断，禁止猜测。
 * 没有 GameMeta 自己 verified 的数据 → 返回 fallback 文案。
 */
export function redeemFirstRecommendation(): {
  kind: 'reported_max' | 'insufficient';
  codes: string[];
  reward: string | null;
} {
  // 奖励有争议的 code 不参与优先级判定（§13：只基于确认的奖励信息，禁止猜测）
  const reported = codes.filter((c) => c.status === 'reported_active' && c.reward !== null && !c.rewardNote);
  if (reported.length === 0) return { kind: 'insufficient', codes: [], reward: null };
  const max = Math.max(...reported.map((c) => parseInt(c.reward!.match(/[\d,]+/)?.[0].replace(/,/g, '') ?? '0', 10)));
  const top = reported.filter((c) => parseInt(c.reward!.match(/[\d,]+/)?.[0].replace(/,/g, '') ?? '0', 10) === max);
  return { kind: 'reported_max', codes: top.map((c) => c.code), reward: top[0].reward };
}

/** Star Limit 数值可信度：V1.1 无 GameMeta 验证数值，不伪装官方数据（Release §20） */
export const STAR_LIMIT_INFO = {
  state: 'unverified' as const,
  note: 'GameMeta has not independently verified a current Star Limit value. The limit is shown in game while building your army — enter it below.',
};
