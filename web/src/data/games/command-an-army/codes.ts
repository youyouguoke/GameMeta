/**
 * Command An Army — Codes Reference Data（V1.1 Validation Release）
 *
 * 证据纪律（Release §10-12, §34）：
 * - 绝不标 Working / 100% Active / Guaranteed——除非有对应证据。
 * - 状态只用四级：verified / corroborated / reported / unknown。
 * - 两个以上独立信源一致 → corroborated；单一信源 → reported；信源互相矛盾 → 冲突写在该条 code 上。
 * - GameMeta 无游戏内访问权限，verified 级暂不可达——这是事实，不是偷懒。
 *
 * 多源矩阵（2026-09-21 联网复核）：
 * S1 commandanarmy.me 09-06 | S2 Beebom 09-14 | S3 TryHardGuides 09-07
 * S4 GamesRadar+ 09-14 | S5 games.gg 09-14 | S6 ProGameGuides 09-06
 * S7 Destructoid（9月上旬） | S8 commandanarmygame.wiki（粉丝 wiki）
 * S9 commandanarmycodes.wiki（09-12，交叉核对 9 家 tracker） | S10 Radio Times（09-18）
 */

export type CodeStatus = 'reported_active' | 'reported_expired' | 'unknown';
export type EvidenceLevel = 'E1' | 'E2' | 'E3' | 'E4' | 'E5' | 'unknown';

export interface ArmyCode {
  code: string;
  reward: string | null;
  rewardNote?: string;
  status: CodeStatus;
  evidenceLevel: EvidenceLevel;
  evidence: string;
  lastVerified: string;
  sources: string[];
}

export interface ExpiredCode {
  code: string;
  note?: string;
}

export const CODE_SOURCES = {
  S1: 'commandanarmy.me — independent fan guide, self-reported verification 2026-09-06',
  S2: 'Beebom codes list — updated 2026-09-14',
  S3: 'Try Hard Guides — published 2026-09-07',
  S4: 'GamesRadar+ — published 2026-09-14',
  S5: 'games.gg — 2026-09-14',
  S6: 'Pro Game Guides — updated 2026-09-06',
  S7: 'Destructoid — early September 2026',
  S8: 'commandanarmygame.wiki — fan wiki, September 2026',
  S9: 'commandanarmycodes.wiki — cross-checks nine trackers, last checked 2026-09-12',
  S10: 'Radio Times codes list — published 2026-09-18',
} as const;

export const codes: ArmyCode[] = [
  {
    code: 'RELEASE',
    reward: '500 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Eight independent sources agree it is active; S1 also reports it listed on the official Roblox game page. S9 (09-12) and S10 (09-18) re-confirm. Strongest evidence short of in-game verification.',
    lastVerified: '2026-09-21',
    sources: ['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8', 'S9', 'S10'],
  },
  {
    code: 'SORRY',
    reward: '1,000 Gems',
    rewardNote: 'Reward disputed — S2/S4/S5/S9/S10 report 1,000 Gems, S7 reports 500 Gems. Actual amount verify in game.',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Active status agreed by S2, S4, S5, S7, S9 and S10; only the reward amount conflicts (majority 1,000 Gems).',
    lastVerified: '2026-09-21',
    sources: ['S2', 'S4', 'S5', 'S7', 'S9', 'S10'],
  },
  {
    code: 'WAR',
    reward: '500 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Six independent sources agree (S1-S8 subset); re-confirmed by S9 (09-12) and S10 (09-18).',
    lastVerified: '2026-09-21',
    sources: ['S1', 'S2', 'S3', 'S4', 'S6', 'S7', 'S9', 'S10'],
  },
  {
    code: 'OPTIMIZE',
    reward: '700 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'S2, S4 and S7 agree; re-confirmed by S9 (09-12) and S10 (09-18).',
    lastVerified: '2026-09-21',
    sources: ['S2', 'S4', 'S7', 'S9', 'S10'],
  },
  {
    code: 'SHIELDBREAKER',
    reward: '700 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'S2 (marked NEW 09-14), S4 and S7 agree; S10 (09-18) re-confirms. Note: S9 (checked 09-12) still had it as single-tracker (Try Hard Guides, 09-11) — corroboration reached after their check date.',
    lastVerified: '2026-09-21',
    sources: ['S2', 'S4', 'S7', 'S10'],
  },
  {
    code: 'CONQUER',
    reward: '500 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'S2 and S4 agree; total of S5\'s six-code list (3,900 Gems) is consistent with it; re-confirmed by S9 (09-12) and S10 (09-18).',
    lastVerified: '2026-09-21',
    sources: ['S2', 'S4', 'S5', 'S9', 'S10'],
  },
  {
    code: '1MVISITS',
    reward: '1,000 Gems',
    status: 'reported_active',
    evidenceLevel: 'E4',
    evidence: 'Single source (S1, "widely reported working"); absent from all other lists including this week\'s new S9/S10 checks — could not be corroborated.',
    lastVerified: '2026-09-21',
    sources: ['S1'],
  },
  {
    code: 'credits',
    reward: '1,000 Gems',
    rewardNote: 'Reward disputed — S1 says sources disagree on the exact amount. Verify in game.',
    status: 'reported_active',
    evidenceLevel: 'E4',
    evidence: 'Single source (S1) with an internally disputed reward; absent from this week\'s new S9/S10 checks.',
    lastVerified: '2026-09-21',
    sources: ['S1'],
  },
  {
    code: 'COMMANDER',
    reward: '500 Gems',
    rewardNote: 'Reward amount reported by S10 (Radio Times, 09-18) only — S2 listed the code without an amount.',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'S2 and S10 agree the code is active; 500 Gems amount is single-source (S10).',
    lastVerified: '2026-09-21',
    sources: ['S2', 'S10'],
  },
  {
    code: 'Humvi',
    reward: null,
    status: 'unknown',
    evidenceLevel: 'unknown',
    evidence: 'Appears in S1 with no status or reward — we do not guess.',
    lastVerified: '2026-09-21',
    sources: ['S1'],
  },
];

export const expiredCodes: ExpiredCode[] = [
  { code: 'BUGFIX', note: 'S2 (09-14) and S9 (09-12, nine-tracker cross-check) both report expired; S6/S7 still listed it as active in early September — most likely expired between 09-07 and 09-14.' },
  { code: 'LEBALANCE', note: 'Same conflict pattern as BUGFIX: active per S6/S7 (early Sept), expired per S2 (09-14) and S9 (09-12).' },
  { code: 'D0ggy103', note: 'S2 (09-14) and S9 (09-12) say expired; S7 and S8 still list it as active — conflicting reports, newer-dated sources win.' },
  { code: 'CONQUEST', note: 'S2 (09-14) and S9 (09-12) say expired; S7 and S8 still list it as active — conflicting reports, newer-dated sources win.' },
  { code: '10KGoal', note: 'Status conflict: S2 (09-14) reports expired, while Game Rant (09-09, via S9) reported it as a newly active code and allthings.how still lists it active. Keeping expired per the newest dated source (S2, 09-14); conflict unresolved.' },
  { code: 'Trooper', note: 'Expired per S1; single source.' },
  { code: 'FIXED7', note: 'Expired per S1; single source.' },
  { code: 'U1TRAS3CR3T', note: 'Expired per S1; single source.' },
];

/**
 * Redeem First（Release §13 轻量决策卡，非 Tier List）。
 * 规则：reported_active ∧ 有具体奖励 ∧ 无争议标注 → 取最高；并列全列。
 * 争议奖励（rewardNote）不参与——“确认的奖励信息”才允许驱动建议。
 * 全部无资格 → 兜底文案，不编造优先级。
 */
export function redeemFirstRecommendation(): { kind: 'reported_max'; reward: string; codes: string[] } | { kind: 'fallback' } {
  const reported = codes.filter((c) => c.status === 'reported_active' && c.reward !== null && !c.rewardNote);
  if (reported.length === 0) return { kind: 'fallback' };
  const toValue = (r: string) => parseInt(r.replace(/[^0-9]/g, ''), 10) || 0;
  const max = Math.max(...reported.map((c) => toValue(c.reward!)));
  const top = reported.filter((c) => toValue(c.reward!) === max);
  return { kind: 'reported_max', reward: top[0].reward!, codes: top.map((c) => c.code) };
}

/** 全量证据复核基准日（gamemeta-codes-weekly-verify cron 每周一更新） */
export const CODES_LAST_VERIFIED = '2026-09-21';

/**
 * Codes → Decision Entry（V1.2 Experiment A，方案 §10）。
 * 按奖励类型确定性分流；Unknown 不产推荐。
 * 不写 "use this code first because it is the best" 类无依据文案。
 */
export type RewardNextStep =
  | { kind: 'resource'; title: string; href: string; note: string }
  | { kind: 'unit'; title: string; href: null; note: string }
  | { kind: 'unknown'; title: 'No recommendation'; note: string };

export function redeemNextStep(code: ArmyCode): RewardNextStep {
  const r = code.reward ?? '';
  if (/gems|gold|credits/i.test(r)) {
    return {
      kind: 'resource',
      title: 'Check the Star Limit',
      href: '/games/command-an-army/tools/star-limit/',
      note: 'Resource rewards feed army costs. Confirm your current army still fits the Star Limit before spending them on units.',
    };
  }
  if (/unit|soldier|troop/i.test(r)) {
    return {
      kind: 'unit',
      title: 'Check your army setup',
      href: null,
      note: 'A unit-related reward changes your roster. Re-check that your formation still fits the Star Limit. No dedicated setup tool exists yet — this page does not invent one.',
    };
  }
  return {
    kind: 'unknown',
    title: 'No recommendation',
    note: 'No reliable priority can be determined from the available evidence.',
  };
}
