/**
 * Command An Army — Codes Reference Data（V1.1 Validation Release）
 *
 * 证据纪律（Release §10-12, §34）：
 * - 绝不标 Working / 100% Active / Guaranteed——除非有对应证据。
 * - 状态只用四级：verified / corroborated / reported / unknown。
 * - 两个以上独立信源一致 → corroborated；单一信源 → reported；信源互相矛盾 → 冲突写在该条 code 上。
 * - GameMeta 无游戏内访问权限，verified 级暂不可达——这是事实，不是偷懒。
 *
 * 多源矩阵（2026-10-12 联网复核，Update 3 窗口第三周）：
 * S1 commandanarmy.me 09-06（stale，不再逐条引用）
 * S2 Beebom —— 10-10 刷新（不再 stale）：新增 COSMETIC/GUILDFIX(NEW)；RELEASE/WAR/OPTIMIZE/RANKED/GUILD/PARRY/RAPIER 仍列 active
 * S3 TryHardGuides —— 10 月 [Mongols] 版上线，但是 grab-bag（仍把 SORRY/CONQUER/SHIELDBREAKER/@D0ggy103/CONQUEST/LEBALANCE/BUGFIX 列 active）→ 仅用于佐证 GUILDFIX/UPDATE3/MONGOLS/SKILLTREE 存在
 * S4 GamesRadar+ —— ~10-06 刷新（不再 stale）：搜索索引确认 GUILDFIX(new)/LAESTRYGONIAN/UPDATE3
 * S5 games.gg 09-14 | S6 ProGameGuides 09-06 | S7 Destructoid 9月上旬（均 stale）
 * S8 commandanarmygame.wiki（stale）| S9 commandanarmycodes.wiki 09-12（stale）
 * S10 Radio Times —— 服务端 10-06 版已生效：GUILDFIX(NEW)/SKILLTREE 5 SC；RELEASE…RAPIER 仍列 active
 * S11 GameRant —— ~10-11/12 更新（12 小时前）；正文被反爬拦截，搜索摘要确认 working 列表含 COSMETIC/UPDATE3/LAESTRYGONIAN/MONGOLS/SKILLTREE/OCTOBER3/SATURDAY
 * S12 Eurogamer —— 服务端 10-10 版已生效：COSMETIC=2,500 Gems+10 SC（与 S2/S14 的 5,000 冲突→rewardNote）；把 GUILDFIX 列入 expired（与 5 源冲突）；把 RELEASE/WAR/OPTIMIZE/RANKED/GUILD/PARRY/RAPIER 翻为 expired（与 S14 一致，与 S2/S10/S3 冲突）
 * S13 command-an-army.com 09-23（stale）| S14 Pocket Tactics —— 10-11 更新：10-10 加 COSMETIC；把 RELEASE/WAR/OPTIMIZE/RAPIER/PARRY/GUILD/RANKED 全部翻为 expired（与 S12 两源一致，与 S2/S10/S3 冲突→不裁决）
 * S15 YouTube 创作者视频（10 月初，社区源）| S16 YouTube 创作者视频（本周）：GUILDFIX=5,000 Gems+10 SC；SKILLTREE=5 Skill Crystals
 * 本周结论：
 * 新增 COSMETIC（5,000 Gems+10 SC；S2/S14 金额一致，S12 报 2,500 → 冲突记 rewardNote；存在性 E3）；
 * 新增 GUILDFIX（5,000 Gems+10 SC；S10/S14/S2/S3/S4/S16 六源 active，S12 独列 expired → 维持 active 记冲突；E3）；
 * SKILLTREE 奖励补全为 5 Skill Crystals（S2/S10/S12/S14 四源一致 → 升级 E3）；
 * UPDATE3/MONGOLS/LAESTRYGONIAN 由 E4 升级 E3（本周 5+ 独立编辑源一致，金额无冲突）；
 * RELEASE/WAR/OPTIMIZE/RANKED/GUILD/PARRY/RAPIER 状态争议（S12+S14=expired vs S2+S10+S3=active）→ 不裁决，维持 reported_active 并在 evidence 写明，下周复核；
 * 1MVISITS/credits/Humvi 仍无任何现源收录，无变化。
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
  S1: 'commandanarmy.me — independent fan guide, self-reported verification 2026-09-06 (stale)',
  S2: 'Beebom codes list — updated 2026-10-10 (fresh again): adds COSMETIC + GUILDFIX as NEW; still lists RELEASE/WAR/OPTIMIZE/RANKED/GUILD/PARRY/RAPIER as active',
  S3: 'Try Hard Guides — October 2026 [Mongols] edition live; grab-bag list still carries pre-Update 2 codes as active, so used only for existence cross-checks (GUILDFIX/UPDATE3/MONGOLS/SKILLTREE)',
  S4: 'GamesRadar+ — refreshed ~2026-10-06 (search index): confirms GUILDFIX (new), LAESTRYGONIAN, UPDATE3',
  S5: 'games.gg — 2026-09-14 (stale: still pre-Update 2)',
  S6: 'Pro Game Guides — updated 2026-09-06 (stale)',
  S7: 'Destructoid — early September 2026 (stale)',
  S8: 'commandanarmygame.wiki — fan wiki, September 2026 (stale)',
  S9: 'commandanarmycodes.wiki — cross-checks nine trackers, last checked 2026-09-12 (stale)',
  S10: 'Radio Times — served page now 2026-10-06: GUILDFIX marked NEW (5k Gems, 10x Skill Crystals); SKILLTREE 5x Skill Crystals; still lists RELEASE/WAR/OPTIMIZE/RANKED/GUILD/PARRY/RAPIER as active',
  S11: 'GameRant — updated ~2026-10-11/12; body blocked by anti-bot, search snippet confirms working list includes COSMETIC, UPDATE3, LAESTRYGONIAN, MONGOLS, SKILLTREE, OCTOBER3, SATURDAY',
  S12: 'Eurogamer — served page now 2026-10-10: COSMETIC at 2,500 Gems + 10 Skill Crystals (conflicts with S2/S14); lists GUILDFIX as expired (conflicts with five sources); moved RELEASE/WAR/OPTIMIZE/RANKED/GUILD/PARRY/RAPIER to expired (agrees with S14 only)',
  S13: 'command-an-army.com — updated 2026-09-23; still lists SORRY/CONQUER/SHIELDBREAKER/COMMANDER as active — treated as stale on conflict',
  S14: 'Pocket Tactics — updated 2026-10-11: added COSMETIC (10-10); moved RELEASE/WAR/OPTIMIZE/RAPIER/PARRY/GUILD/RANKED to expired (agrees with S12 only); expired table now 15 codes',
  S15: 'YouTube creator videos, early October 2026 (community source) — mention MONGOLS/UPDATE3/LAESTRYGONIAN/SKILLTREE code existence; no reward amounts given',
  S16: 'YouTube creator video, week of 2026-10-12 (community source) — GUILDFIX gives 5,000 Gems + 10 Skill Crystals; SKILLTREE gives 5 Skill Crystals',
} as const;

export const codes: ArmyCode[] = [
  {
    code: 'COSMETIC',
    reward: '5,000 Gems, 10 Skill Crystals',
    rewardNote: 'Reward amount in conflict — S2 (Beebom, 10-10) and S14 (Pocket Tactics, 10-11) print 5,000 Gems + 10 Skill Crystals; S12 (Eurogamer, 10-10) prints 2,500 Gems + 10 Skill Crystals. The 10 Skill Crystals part agrees everywhere; the Gems amount does not. Not adjudicated.',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'New this week. Existence corroborated by S2 (10-10, NEW), S14 (10-10/11, new!), S12 (10-10, NEW) and S11 (10-11/12 snippet). Reward bundle follows the new Skill Crystals currency introduced in Update 3.',
    lastVerified: '2026-10-12',
    sources: ['S2', 'S12', 'S14', 'S11'],
  },
  {
    code: 'GUILDFIX',
    reward: '5,000 Gems, 10 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'New this week. Six independent sources list it active: S10 (Radio Times, 10-06, marked NEW!), S14 (10-11), S2 (10-10, NEW), S3 (October edition, NEW), S4 (~10-06, new) and S16 (YouTube, 5,000 Gems + 10 Skill Crystals). Conflict: S12 (Eurogamer, 10-10) lists GUILDFIX as expired — contradicted by five sources including both 10-11 trackers; treated as an outlier, noted not adjudicated.',
    lastVerified: '2026-10-12',
    sources: ['S2', 'S3', 'S4', 'S10', 'S12', 'S14', 'S16'],
  },
  {
    code: 'SATURDAY',
    reward: '1,000 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 3-window code. Re-confirmed this week by S2 (10-10), S10 (10-06), S14 (10-11) and S11 (10-11/12); amount 1,000 Gems consistent across all four.',
    lastVerified: '2026-10-12',
    sources: ['S2', 'S10', 'S11', 'S14'],
  },
  {
    code: 'OCTOBER3',
    reward: '1,000 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 3-window code. Re-confirmed this week by S2 (10-10), S10 (10-06), S14 (10-11) and S11 (10-11/12); amount 1,000 Gems consistent across all four.',
    lastVerified: '2026-10-12',
    sources: ['S2', 'S10', 'S11', 'S14'],
  },
  {
    code: 'UPDATE3',
    reward: '700 Gems, 2 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 3 code. Upgraded from E4 to E3 this week: five-plus independent editorial sources now agree on existence and amount — S12 (10-10), S2 (10-10), S10 (10-06), S14 (10-11), S11 (10-11/12), with S3/S4 concurring. No amount conflict. Introduces Skill Crystals, a reward type not seen in earlier codes.',
    lastVerified: '2026-10-12',
    sources: ['S2', 'S3', 'S4', 'S10', 'S11', 'S12', 'S14', 'S15'],
  },
  {
    code: 'MONGOLS',
    reward: '1,000 Gems, 2 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 3 code (Mongol update). Upgraded from E4 to E3 this week: five-plus independent editorial sources agree on existence and amount — S12 (10-10), S2 (10-10), S10 (10-06), S14 (10-11), S11 (10-11/12), with S3/S4 concurring. No amount conflict.',
    lastVerified: '2026-10-12',
    sources: ['S2', 'S3', 'S4', 'S10', 'S11', 'S12', 'S14', 'S15'],
  },
  {
    code: 'LAESTRYGONIAN',
    reward: '700 Gems, 2 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 3 code. Upgraded from E4 to E3 this week: five-plus independent editorial sources agree on existence and amount — S12 (10-10), S2 (10-10), S10 (10-06), S14 (10-11), S11 (10-11/12), with S3/S4 concurring. No amount conflict.',
    lastVerified: '2026-10-12',
    sources: ['S2', 'S3', 'S4', 'S10', 'S11', 'S12', 'S14', 'S15'],
  },
  {
    code: 'SKILLTREE',
    reward: '5 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Reward reported for the first time this week: 5 Skill Crystals per S2 (10-10), S10 (10-06), S12 (10-10) and S14 (10-11) — four independent editorial sources agree, corroborated by S16 (YouTube). No Gems component reported anywhere. Upgraded from single-community-source E4 to E3.',
    lastVerified: '2026-10-12',
    sources: ['S2', 'S10', 'S12', 'S14', 'S15', 'S16'],
  },
  {
    code: 'RELEASE',
    reward: '500 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'STATUS CONTESTED as of 2026-10-12 — not adjudicated. S14 (Pocket Tactics, 10-11) and S12 (Eurogamer, 10-10) moved RELEASE to expired; S2 (Beebom, 10-10), S10 (Radio Times, 10-06) and S3 still list it active. Two sources vs three; the two expired-side sources are the newest but the field is split. Kept reported_active; flagged for next week\'s re-check.',
    lastVerified: '2026-10-12',
    sources: ['S2', 'S3', 'S10', 'S12', 'S14'],
  },
  {
    code: 'WAR',
    reward: '500 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'STATUS CONTESTED as of 2026-10-12 — not adjudicated. S14 (10-11) and S12 (10-10) moved WAR to expired; S2 (10-10), S10 (10-06) and S3 still list it active. Kept reported_active; flagged for next week\'s re-check.',
    lastVerified: '2026-10-12',
    sources: ['S2', 'S3', 'S10', 'S12', 'S14'],
  },
  {
    code: 'OPTIMIZE',
    reward: '700 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'STATUS CONTESTED as of 2026-10-12 — not adjudicated. S14 (10-11) and S12 (10-10) moved OPTIMIZE to expired; S2 (10-10), S10 (10-06) and S3 still list it active. Kept reported_active; flagged for next week\'s re-check.',
    lastVerified: '2026-10-12',
    sources: ['S2', 'S3', 'S10', 'S12', 'S14'],
  },
  {
    code: 'RANKED',
    reward: '300 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 2 code (Ranked mode). STATUS CONTESTED as of 2026-10-12 — not adjudicated. S14 (10-11) and S12 (10-10) moved RANKED to expired; S2 (10-10), S10 (10-06) and S3 still list it active. Kept reported_active; flagged for next week\'s re-check.',
    lastVerified: '2026-10-12',
    sources: ['S2', 'S3', 'S10', 'S12', 'S14'],
  },
  {
    code: 'GUILD',
    reward: '300 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 2 code (Guilds). STATUS CONTESTED as of 2026-10-12 — not adjudicated. S14 (10-11) and S12 (10-10) moved GUILD to expired; S2 (10-10), S10 (10-06) and S3 still list it active. Kept reported_active; flagged for next week\'s re-check.',
    lastVerified: '2026-10-12',
    sources: ['S2', 'S3', 'S10', 'S12', 'S14'],
  },
  {
    code: 'PARRY',
    reward: '300 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 2 code (Parry mechanic). STATUS CONTESTED as of 2026-10-12 — not adjudicated. S14 (10-11) and S12 (10-10) moved PARRY to expired; S2 (10-10), S10 (10-06) and S3 still list it active. Kept reported_active; flagged for next week\'s re-check.',
    lastVerified: '2026-10-12',
    sources: ['S2', 'S3', 'S10', 'S12', 'S14'],
  },
  {
    code: 'RAPIER',
    reward: '300 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 2 code (Rapier class). STATUS CONTESTED as of 2026-10-12 — not adjudicated. S14 (10-11) and S12 (10-10) moved RAPIER to expired; S2 (10-10), S10 (10-06) and S3 still list it active. Kept reported_active; flagged for next week\'s re-check.',
    lastVerified: '2026-10-12',
    sources: ['S2', 'S3', 'S10', 'S12', 'S14'],
  },
  {
    code: '1MVISITS',
    reward: '1,000 Gems',
    status: 'reported_active',
    evidenceLevel: 'E4',
    evidence: 'Single source (S1, "widely reported working"); still uncorroborated — absent from every current list checked this week (S2, S10, S12, S14, S11).',
    lastVerified: '2026-10-12',
    sources: ['S1'],
  },
  {
    code: 'credits',
    reward: '1,000 Gems',
    rewardNote: 'Reward disputed — S1 says sources disagree on the exact amount. Verify in game.',
    status: 'reported_active',
    evidenceLevel: 'E4',
    evidence: 'Single source (S1) with an internally disputed reward; absent from every current list checked this week (S2, S10, S12, S14, S11).',
    lastVerified: '2026-10-12',
    sources: ['S1'],
  },
  {
    code: 'Humvi',
    reward: null,
    status: 'unknown',
    evidenceLevel: 'unknown',
    evidence: 'Appears in S1 with no status or reward — we do not guess. Still unlisted by all other sources as of 2026-10-12.',
    lastVerified: '2026-10-12',
    sources: ['S1'],
  },
];

export const expiredCodes: ExpiredCode[] = [
  { code: 'SORRY', note: 'Flipped to expired in the Update 2 window: S11 (GameRant, 09-26) and S12 (Eurogamer, 09-26) both list it as expired. Re-confirmed expired this week by S14 (10-11) and S12 (10-10). Pre-update sources had it active at 1,000 Gems (reward disputed — S7 said 500 Gems). S13 (09-23) and S3 still list it active but both are stale/grab-bag. Two-plus independent post-update sources agree; E3.' },
  { code: 'CONQUER', note: 'Flipped to expired post-Update 2: S11 (09-26) and S12 (09-26) both list it as expired. Re-confirmed expired this week by S14 (10-11) and S12 (10-10). S13 (09-23) and S3 still list it active — stale/grab-bag. E3.' },
  { code: 'SHIELDBREAKER', note: 'Flipped to expired post-Update 2: S11 (09-26) and S12 (09-26) both list it as expired. Re-confirmed expired this week by S14 (10-11) and S12 (10-10). S13 (09-23) and S3 still list it active — stale/grab-bag. E3.' },
  { code: 'COMMANDER', note: 'Expired per S11 (GameRant, 09-26) and S14 (Pocket Tactics, 09-29 and again 10-11). S12 (10-10) omits it from the expired list (its list stops at SHIELDBREAKER) — no source lists it active this week. S13 (09-23) and S3 still list it active — stale/grab-bag. E3.' },
  { code: 'BUGFIX', note: 'S2 (09-14) and S9 (09-12, nine-tracker cross-check) both reported expired; S6/S7 still listed it as active in early September — most likely expired between 09-07 and 09-14. Re-confirmed expired by S11 (09-26), S14 (09-29 and 10-11). S3 still lists it active — grab-bag.' },
  { code: 'LEBALANCE', note: 'Same conflict pattern as BUGFIX: active per S6/S7 (early Sept), expired per S2 (09-14) and S9 (09-12). Re-confirmed expired by S11 (09-26), S14 (09-29 and 10-11). S3 still lists it active — grab-bag.' },
  { code: 'D0ggy103', note: 'S2 (09-14) and S9 (09-12) say expired; S7 and S8 still list it as active — conflicting reports, newer-dated sources win. Re-confirmed expired by S11 (09-26), S14 (09-29 and 10-11). S3 still lists it active — grab-bag.' },
  { code: 'CONQUEST', note: 'S2 (09-14) and S9 (09-12) say expired; S7 and S8 still list it as active — conflicting reports, newer-dated sources win. Re-confirmed expired by S11 (09-26), S14 (09-29 and 10-11). S3 still lists it active — grab-bag.' },
  { code: '10KGoal', note: 'Status conflict: S2 (09-14) reported expired, while Game Rant (09-09, via S9) reported it as a newly active code and allthings.how still lists it active. Kept expired per the newest dated source; S11 (09-26) and S14 (10-11) re-confirm expired. No new information this week.' },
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
export const CODES_LAST_VERIFIED = '2026-10-12';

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
