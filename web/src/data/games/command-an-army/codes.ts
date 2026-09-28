/**
 * Command An Army — Codes Reference Data（V1.1 Validation Release）
 *
 * 证据纪律（Release §10-12, §34）：
 * - 绝不标 Working / 100% Active / Guaranteed——除非有对应证据。
 * - 状态只用四级：verified / corroborated / reported / unknown。
 * - 两个以上独立信源一致 → corroborated；单一信源 → reported；信源互相矛盾 → 冲突写在该条 code 上。
 * - GameMeta 无游戏内访问权限，verified 级暂不可达——这是事实，不是偷懒。
 *
 * 多源矩阵（2026-09-28 联网复核，Update 2 = Guilds/Ranked/Rapier/Parry 更新周）：
 * S1 commandanarmy.me 09-06 | S2 Beebom 09-14 | S3 TryHardGuides 09-07
 * S4 GamesRadar+（09-22 更新，已收录 Update 2 新码） | S5 games.gg 09-14
 * S6 ProGameGuides 09-06 | S7 Destructoid（9月上旬） | S8 commandanarmygame.wiki（粉丝 wiki）
 * S9 commandanarmycodes.wiki（09-12，交叉核对 9 家 tracker） | S10 Radio Times（09-18）
 * S11 GameRant（09-26 更新） | S12 Eurogamer（09-26 更新）
 * 注：S2/S3/S5/S9/S10 截至本次复核仍停留在 Update 2 之前的老列表（stale）。
 * 本周结论：SORRY/CONQUER/SHIELDBREAKER/COMMANDER 在 Update 2 后转为 expired；
 * 新码 RANKED/GUILD/PARRY/RAPIER 各 300 Gems，三源一致。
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
  S2: 'Beebom codes list — updated 2026-09-14 (stale as of 2026-09-28: still pre-Update 2)',
  S3: 'Try Hard Guides — published 2026-09-07 (stale as of 2026-09-28)',
  S4: 'GamesRadar+ — updated 2026-09-22, includes Update 2 codes',
  S5: 'games.gg — 2026-09-14 (stale as of 2026-09-28)',
  S6: 'Pro Game Guides — updated 2026-09-06',
  S7: 'Destructoid — early September 2026',
  S8: 'commandanarmygame.wiki — fan wiki, September 2026',
  S9: 'commandanarmycodes.wiki — cross-checks nine trackers, last checked 2026-09-12 (stale as of 2026-09-28)',
  S10: 'Radio Times codes list — published 2026-09-18 (stale as of 2026-09-28)',
  S11: 'GameRant — updated 2026-09-26',
  S12: 'Eurogamer — updated 2026-09-26',
} as const;

export const codes: ArmyCode[] = [
  {
    code: 'RELEASE',
    reward: '500 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Re-confirmed post-Update 2 by S4 (09-22), S11 (09-26) and S12 (09-26); earlier agreement from S1-S3, S5-S10 (09-06 through 09-18) unchanged. Strongest evidence short of in-game verification.',
    lastVerified: '2026-09-28',
    sources: ['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8', 'S9', 'S10', 'S11', 'S12'],
  },
  {
    code: 'WAR',
    reward: '500 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Re-confirmed post-Update 2 by S4 (09-22), S11 (09-26) and S12 (09-26); earlier agreement from S1, S3, S6, S7, S9, S10 unchanged.',
    lastVerified: '2026-09-28',
    sources: ['S1', 'S3', 'S4', 'S6', 'S7', 'S9', 'S10', 'S11', 'S12'],
  },
  {
    code: 'OPTIMIZE',
    reward: '700 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Re-confirmed post-Update 2 by S4 (09-22), S11 (09-26) and S12 (09-26); earlier agreement from S2, S7, S9, S10 unchanged.',
    lastVerified: '2026-09-28',
    sources: ['S2', 'S4', 'S7', 'S9', 'S10', 'S11', 'S12'],
  },
  {
    code: 'RANKED',
    reward: '300 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 2 code (Ranked mode). Three independent post-update sources agree: S4 (09-22, marked new), S11 (09-26, marked NEW), S12 (09-26). 300 Gems amount corroborated by S4 and S12.',
    lastVerified: '2026-09-28',
    sources: ['S4', 'S11', 'S12'],
  },
  {
    code: 'GUILD',
    reward: '300 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 2 code (Guilds). Three independent post-update sources agree: S4 (09-22, marked new), S11 (09-26, marked NEW), S12 (09-26). 300 Gems amount corroborated by S4 and S12.',
    lastVerified: '2026-09-28',
    sources: ['S4', 'S11', 'S12'],
  },
  {
    code: 'PARRY',
    reward: '300 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 2 code (Parry mechanic). Three independent post-update sources agree: S4 (09-22, marked new), S11 (09-26, marked NEW), S12 (09-26). 300 Gems amount corroborated by S4 and S12.',
    lastVerified: '2026-09-28',
    sources: ['S4', 'S11', 'S12'],
  },
  {
    code: 'RAPIER',
    reward: '300 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 2 code (Rapier class). Three independent post-update sources agree: S4 (09-22, marked new), S11 (09-26, marked NEW), S12 (09-26). 300 Gems amount corroborated by S4 and S12.',
    lastVerified: '2026-09-28',
    sources: ['S4', 'S11', 'S12'],
  },
  {
    code: '1MVISITS',
    reward: '1,000 Gems',
    status: 'reported_active',
    evidenceLevel: 'E4',
    evidence: 'Single source (S1, "widely reported working"); still uncorroborated — absent from every other list including this week\'s post-Update 2 checks (S4, S11, S12).',
    lastVerified: '2026-09-28',
    sources: ['S1'],
  },
  {
    code: 'credits',
    reward: '1,000 Gems',
    rewardNote: 'Reward disputed — S1 says sources disagree on the exact amount. Verify in game.',
    status: 'reported_active',
    evidenceLevel: 'E4',
    evidence: 'Single source (S1) with an internally disputed reward; absent from this week\'s post-Update 2 checks (S4, S11, S12).',
    lastVerified: '2026-09-28',
    sources: ['S1'],
  },
  {
    code: 'Humvi',
    reward: null,
    status: 'unknown',
    evidenceLevel: 'unknown',
    evidence: 'Appears in S1 with no status or reward — we do not guess. Still unlisted by all other sources as of 2026-09-28.',
    lastVerified: '2026-09-28',
    sources: ['S1'],
  },
];

export const expiredCodes: ExpiredCode[] = [
  { code: 'SORRY', note: 'Flipped to expired in the Update 2 window: S11 (GameRant, 09-26) and S12 (Eurogamer, 09-26) both list it as expired; pre-update sources had it active at 1,000 Gems (reward disputed — S7 said 500 Gems). Two independent post-update sources agree, so expired is the current best call; E3.' },
  { code: 'CONQUER', note: 'Flipped to expired post-Update 2: S11 (09-26) and S12 (09-26) both list it as expired; previously active per S2/S4/S5/S9/S10. Two independent post-update sources agree; E3.' },
  { code: 'SHIELDBREAKER', note: 'Flipped to expired post-Update 2: S11 (09-26) and S12 (09-26) both list it as expired; previously active per S2/S4/S7/S10. Two independent post-update sources agree; E3.' },
  { code: 'COMMANDER', note: 'Expired per S11 (GameRant, 09-26) only — single source (E4); S12 does not list it at all. Previously active per S2/S10 (09-14/09-18). Downgraded from active on one post-update source; treat as reported_expired pending corroboration.' },
  { code: 'BUGFIX', note: 'S2 (09-14) and S9 (09-12, nine-tracker cross-check) both reported expired; S6/S7 still listed it as active in early September — most likely expired between 09-07 and 09-14. Re-confirmed expired by S11 (09-26).' },
  { code: 'LEBALANCE', note: 'Same conflict pattern as BUGFIX: active per S6/S7 (early Sept), expired per S2 (09-14) and S9 (09-12). Re-confirmed expired by S11 (09-26).' },
  { code: 'D0ggy103', note: 'S2 (09-14) and S9 (09-12) say expired; S7 and S8 still list it as active — conflicting reports, newer-dated sources win. Re-confirmed expired by S11 (09-26). Note: S3 (TryHardGuides) still lists it active but its page is stale 09-07 content.' },
  { code: 'CONQUEST', note: 'S2 (09-14) and S9 (09-12) say expired; S7 and S8 still list it as active — conflicting reports, newer-dated sources win. Re-confirmed expired by S11 (09-26). Note: S3 (TryHardGuides) still lists it active but its page is stale 09-07 content.' },
  { code: '10KGoal', note: 'Status conflict: S2 (09-14) reported expired, while Game Rant (09-09, via S9) reported it as a newly active code and allthings.how still lists it active. Keeping expired per the newest dated source; S11 (09-26) re-confirms expired.' },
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
export const CODES_LAST_VERIFIED = '2026-09-28';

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
