/**
 * Command An Army — Codes Reference Data（V1.1 Validation Release）
 *
 * 证据纪律（Release §10-12, §34）：
 * - 绝不标 Working / 100% Active / Guaranteed——除非有对应证据。
 * - 状态只用四级：verified / corroborated / reported / unknown。
 * - 两个以上独立信源一致 → corroborated；单一信源 → reported；信源互相矛盾 → 冲突写在该条 code 上。
 * - GameMeta 无游戏内访问权限，verified 级暂不可达——这是事实，不是偷懒。
 *
 * 多源矩阵（2026-10-05 联网复核，Update 3 = Mongol update 窗口周）：
 * S1 commandanarmy.me 09-06 | S2 Beebom 09-14 | S3 TryHardGuides 09-07
 * S4 GamesRadar+（09-22 更新；索引标题 10-01 显示 October，但正文仍是 Update 2 前旧列表 → 按 stale 处理）
 * S5 games.gg 09-14 | S6 ProGameGuides 09-06 | S7 Destructoid（9月上旬）
 * S8 commandanarmygame.wiki（粉丝 wiki） | S9 commandanarmycodes.wiki 09-12
 * S10 Radio Times（10 月索引版新增 OCTOBER3/SATURDAY；服务端旧缓存仍显示 9 月列表）
 * S11 GameRant（09-26 更新） | S12 Eurogamer（10 月索引版新增 UPDATE3/MONGOLS/LAESTRYGONIAN；正文缓存仍为 09-11）
 * S13 command-an-army.com（09-23；仍把 Update 2 后已 expired 的 SORRY/CONQUER/SHIELDBREAKER/COMMANDER 列为 active，与更新的 S11/S12/S14 冲突 → stale）
 * S14 Pocket Tactics（09-29 更新：新增 SATURDAY/OCTOBER3 各 1k Gems；expired 表与 S11/S12 一致）
 * S15 YouTube 创作者视频（10 月初，社区源）：提及 MONGOLS/UPDATE3/LAESTRYGONIAN/SKILLTREE 码存在，未列奖励金额
 * 注：S2/S3/S5/S9 及 PCGamesN 仍停留在 Update 2 之前的老列表（stale，不再逐条引用）。
 * 本周结论：Update 3（Mongol update）窗口新码 SATURDAY/OCTOBER3（S14+S10 两源一致，E3）；
 * UPDATE3/MONGOLS/LAESTRYGONIAN（S12 独源列奖励 + S15 社区佐证存在，E4）；
 * SKILLTREE（仅 S15，奖励未报）；COMMANDER 的 expired 状态本周由 S14 佐证升级（E3）。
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
  S2: 'Beebom codes list — updated 2026-09-14 (stale: still pre-Update 2)',
  S3: 'Try Hard Guides — published 2026-09-07 (stale: still pre-Update 2)',
  S4: 'GamesRadar+ — body last shows pre-Update 2 list; index title claims October 2026 update, treated as stale this week',
  S5: 'games.gg — 2026-09-14 (stale: still pre-Update 2)',
  S6: 'Pro Game Guides — updated 2026-09-06',
  S7: 'Destructoid — early September 2026',
  S8: 'commandanarmygame.wiki — fan wiki, September 2026',
  S9: 'commandanarmycodes.wiki — cross-checks nine trackers, last checked 2026-09-12 (stale: still pre-Update 2)',
  S10: 'Radio Times codes list — October 2026 update (search-indexed), adds OCTOBER3 + SATURDAY as NEW; served page cache may still show the September list',
  S11: 'GameRant — updated 2026-09-26',
  S12: 'Eurogamer — October 2026 update (search-indexed), adds UPDATE3/MONGOLS/LAESTRYGONIAN with Skill Crystal rewards; served page cache may still show the 09-11 list',
  S13: 'command-an-army.com — updated 2026-09-23; still lists SORRY/CONQUER/SHIELDBREAKER/COMMANDER as active, conflicting with newer S11/S12/S14 — treated as stale on conflict',
  S14: 'Pocket Tactics — updated 2026-09-29, adds SATURDAY + OCTOBER3 (1k Gems each); expired table agrees with S11/S12',
  S15: 'YouTube creator videos, early October 2026 (community source) — mention MONGOLS/UPDATE3/LAESTRYGONIAN/SKILLTREE code existence; no reward amounts given',
} as const;

export const codes: ArmyCode[] = [
  {
    code: 'RELEASE',
    reward: '500 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Re-confirmed by S14 (09-29). Earlier post-Update 2 agreement from S4 (09-22), S11 (09-26), S12 (09-26); pre-update agreement from S1-S3, S5-S10. Strongest evidence short of in-game verification.',
    lastVerified: '2026-10-05',
    sources: ['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8', 'S9', 'S10', 'S11', 'S12', 'S14'],
  },
  {
    code: 'WAR',
    reward: '500 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Re-confirmed by S14 (09-29). Earlier post-Update 2 agreement from S4 (09-22), S11 (09-26), S12 (09-26); earlier agreement from S1, S3, S6, S7, S9.',
    lastVerified: '2026-10-05',
    sources: ['S1', 'S3', 'S4', 'S6', 'S7', 'S9', 'S11', 'S12', 'S14'],
  },
  {
    code: 'OPTIMIZE',
    reward: '700 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Re-confirmed by S14 (09-29). Earlier post-Update 2 agreement from S4 (09-22), S11 (09-26), S12 (09-26); earlier agreement from S2, S7.',
    lastVerified: '2026-10-05',
    sources: ['S2', 'S4', 'S7', 'S11', 'S12', 'S14'],
  },
  {
    code: 'RANKED',
    reward: '300 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 2 code (Ranked mode). Re-confirmed by S14 (09-29). Three independent post-update sources agreed: S4 (09-22, marked new), S11 (09-26, marked NEW), S12 (09-26). 300 Gems amount corroborated by S4 and S12.',
    lastVerified: '2026-10-05',
    sources: ['S4', 'S11', 'S12', 'S14'],
  },
  {
    code: 'GUILD',
    reward: '300 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 2 code (Guilds). Re-confirmed by S14 (09-29). Three independent post-update sources agreed: S4 (09-22, marked new), S11 (09-26, marked NEW), S12 (09-26). 300 Gems amount corroborated by S4 and S12.',
    lastVerified: '2026-10-05',
    sources: ['S4', 'S11', 'S12', 'S14'],
  },
  {
    code: 'PARRY',
    reward: '300 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 2 code (Parry mechanic). Re-confirmed by S14 (09-29). Three independent post-update sources agreed: S4 (09-22, marked new), S11 (09-26, marked NEW), S12 (09-26). 300 Gems amount corroborated by S4 and S12.',
    lastVerified: '2026-10-05',
    sources: ['S4', 'S11', 'S12', 'S14'],
  },
  {
    code: 'RAPIER',
    reward: '300 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 2 code (Rapier class). Re-confirmed by S14 (09-29). Three independent post-update sources agreed: S4 (09-22, marked new), S11 (09-26, marked NEW), S12 (09-26). 300 Gems amount corroborated by S4 and S12.',
    lastVerified: '2026-10-05',
    sources: ['S4', 'S11', 'S12', 'S14'],
  },
  {
    code: 'SATURDAY',
    reward: '1,000 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 3-window code. Two independent sources agree, both marked new: S14 (Pocket Tactics, 09-29) and S10 (Radio Times, October update). 1,000 Gems amount reported by both.',
    lastVerified: '2026-10-05',
    sources: ['S10', 'S14'],
  },
  {
    code: 'OCTOBER3',
    reward: '1,000 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 3-window code. Two independent sources agree, both marked new: S14 (Pocket Tactics, 09-29) and S10 (Radio Times, October update). 1,000 Gems amount reported by both.',
    lastVerified: '2026-10-05',
    sources: ['S10', 'S14'],
  },
  {
    code: 'UPDATE3',
    reward: '700 Gems, 2 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E4',
    evidence: 'Update 3 code. Existence corroborated by S12 (Eurogamer, October update, marked NEW) and S15 (YouTube creators, early Oct); the 700 Gems + 2 Skill Crystals amount comes from S12 alone. Note: introduces Skill Crystals, a new reward type not seen in earlier codes.',
    lastVerified: '2026-10-05',
    sources: ['S12', 'S15'],
  },
  {
    code: 'MONGOLS',
    reward: '1,000 Gems, 2 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E4',
    evidence: 'Update 3 code (Mongol update — S15 video titles reference the MONGOL UPDATE). Existence corroborated by S12 (Eurogamer, October update, marked NEW) and S15; the 1,000 Gems + 2 Skill Crystals amount comes from S12 alone.',
    lastVerified: '2026-10-05',
    sources: ['S12', 'S15'],
  },
  {
    code: 'LAESTRYGONIAN',
    reward: '700 Gems, 2 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E4',
    evidence: 'Update 3 code. Existence corroborated by S12 (Eurogamer, October update, marked NEW) and S15 (YouTube creators, early Oct); the 700 Gems + 2 Skill Crystals amount comes from S12 alone.',
    lastVerified: '2026-10-05',
    sources: ['S12', 'S15'],
  },
  {
    code: 'SKILLTREE',
    reward: null,
    status: 'reported_active',
    evidenceLevel: 'E4',
    evidence: 'Single community source (S15, YouTube creators, early Oct) lists SKILLTREE among codes that give free gems; no reward amount reported and no editorial tracker carries it yet. Reported active, reward unknown.',
    lastVerified: '2026-10-05',
    sources: ['S15'],
  },
  {
    code: '1MVISITS',
    reward: '1,000 Gems',
    status: 'reported_active',
    evidenceLevel: 'E4',
    evidence: 'Single source (S1, "widely reported working"); still uncorroborated — absent from every other list including this week\'s checks (S10, S12, S14).',
    lastVerified: '2026-10-05',
    sources: ['S1'],
  },
  {
    code: 'credits',
    reward: '1,000 Gems',
    rewardNote: 'Reward disputed — S1 says sources disagree on the exact amount. Verify in game.',
    status: 'reported_active',
    evidenceLevel: 'E4',
    evidence: 'Single source (S1) with an internally disputed reward; absent from this week\'s checks (S10, S12, S14).',
    lastVerified: '2026-10-05',
    sources: ['S1'],
  },
  {
    code: 'Humvi',
    reward: null,
    status: 'unknown',
    evidenceLevel: 'unknown',
    evidence: 'Appears in S1 with no status or reward — we do not guess. Still unlisted by all other sources as of 2026-10-05.',
    lastVerified: '2026-10-05',
    sources: ['S1'],
  },
];

export const expiredCodes: ExpiredCode[] = [
  { code: 'SORRY', note: 'Flipped to expired in the Update 2 window: S11 (GameRant, 09-26) and S12 (Eurogamer, 09-26) both list it as expired, and S14 (Pocket Tactics, 09-29) re-confirms. Pre-update sources had it active at 1,000 Gems (reward disputed — S7 said 500 Gems). S13 (09-23) still lists it active but predates the flip sources — treated as stale. Two-plus independent post-update sources agree; E3.' },
  { code: 'CONQUER', note: 'Flipped to expired post-Update 2: S11 (09-26) and S12 (09-26) both list it as expired, re-confirmed by S14 (09-29). S13 (09-23) still lists it active — stale. Previously active per S2/S4/S5/S9/S10. E3.' },
  { code: 'SHIELDBREAKER', note: 'Flipped to expired post-Update 2: S11 (09-26) and S12 (09-26) both list it as expired, re-confirmed by S14 (09-29). S13 (09-23) still lists it active — stale. Previously active per S2/S4/S7/S10. E3.' },
  { code: 'COMMANDER', note: 'Expired per S11 (GameRant, 09-26) AND S14 (Pocket Tactics, 09-29) — upgraded this week from single-source to two independent post-Update 2 sources; E3. S13 (09-23) still lists it active — stale. Previously active per S2/S10 (09-14/09-18).' },
  { code: 'BUGFIX', note: 'S2 (09-14) and S9 (09-12, nine-tracker cross-check) both reported expired; S6/S7 still listed it as active in early September — most likely expired between 09-07 and 09-14. Re-confirmed expired by S11 (09-26) and S14 (09-29).' },
  { code: 'LEBALANCE', note: 'Same conflict pattern as BUGFIX: active per S6/S7 (early Sept), expired per S2 (09-14) and S9 (09-12). Re-confirmed expired by S11 (09-26) and S14 (09-29).' },
  { code: 'D0ggy103', note: 'S2 (09-14) and S9 (09-12) say expired; S7 and S8 still list it as active — conflicting reports, newer-dated sources win. Re-confirmed expired by S11 (09-26) and S14 (09-29). Note: S3 (TryHardGuides) still lists it active but its page is stale 09-07 content.' },
  { code: 'CONQUEST', note: 'S2 (09-14) and S9 (09-12) say expired; S7 and S8 still list it as active — conflicting reports, newer-dated sources win. Re-confirmed expired by S11 (09-26) and S14 (09-29). Note: S3 (TryHardGuides) still lists it active but its page is stale 09-07 content.' },
  { code: '10KGoal', note: 'Status conflict: S2 (09-14) reported expired, while Game Rant (09-09, via S9) reported it as a newly active code and allthings.how still lists it active. Keeping expired per the newest dated source; S11 (09-26) re-confirms expired. No new information this week.' },
  { code: 'Trooper', note: 'Expired per S1; single source. No new information this week.' },
  { code: 'FIXED7', note: 'Expired per S1; single source. No new information this week.' },
  { code: 'U1TRAS3CR3T', note: 'Expired per S1; single source. No new information this week.' },
];

/**
 * Redeem First（Release §13 轻量决策卡，非 Tier List）。
 * 规则：reported_active ∧ 有具体奖励 ∧ 无争议标注 → 取最高；并列全列。
 * 争议奖励（rewardNote）不参与——“确认的奖励信息”才允许驱动建议。
 * 全部无资格 → 兜底文案，不编造优先级。
 */
export function redeemFirstRecommendation(): { kind: 'reported_max'; reward: string; codes: string[] } | { kind: 'fallback' } {
  // Only single-unit rewards are comparable. Mixed bundles (e.g. "1,000 Gems, 2 Skill Crystals")
  // carry a second currency and cannot be ranked against pure-Gems rewards without
  // pseudo-precision (digit-concatenation would invent a number like "10002"). Excluded, not judged.
  const isSingleUnit = (r: string) => /^[\d,]+(\.\d+)?\s+[A-Za-z]+$/.test(r);
  const reported = codes.filter((c) => c.status === 'reported_active' && c.reward !== null && !c.rewardNote && isSingleUnit(c.reward));
  if (reported.length === 0) return { kind: 'fallback' };
  const toValue = (r: string) => parseInt(r.replace(/[^0-9]/g, ''), 10) || 0;
  const max = Math.max(...reported.map((c) => toValue(c.reward!)));
  const top = reported.filter((c) => toValue(c.reward!) === max);
  return { kind: 'reported_max', reward: top[0].reward!, codes: top.map((c) => c.code) };
}

/** 全量证据复核基准日（gamemeta-codes-weekly-verify cron 每周一更新） */
export const CODES_LAST_VERIFIED = '2026-10-05';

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
