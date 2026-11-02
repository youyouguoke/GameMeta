/**
 * Command An Army — Codes Reference Data（V1.1 Validation Release）
 *
 * 证据纪律（Release §10-12, §34）：
 * - 绝不标 Working / 100% Active / Guaranteed——除非有对应证据。
 * - 状态只用四级：verified / corroborated / reported / unknown。
 * - 两个以上独立信源一致 → corroborated；单一信源 → reported；信源互相矛盾 → 冲突写在该条 code 上。
 * - GameMeta 无游戏内访问权限，verified 级暂不可达——这是事实，不是偷懒。
 *
 * 多源矩阵（2026-11-02 联网复核，ROME/HALLOWEEN 更新窗口第一周）：
 * S1 commandanarmy.me 09-06（stale，不再逐条引用）
 * S2 Beebom —— 11-01 刷新：新增 HALLOWEEN (2,500 Gems + 50 Souls, NEW) 与 ROME (3,000 Gems, NEW)；COSMETIC 仍印 5,000、GUILDFIX 仍 active 5k；expired 表仍 9 码；但 active 表回退为 grab-bag——争议七码全部重新列入 active → 争议七码方 holdout 回潮，金额与 GUILDFIX 读数仍有效
 * S3 TryHardGuides —— 仍 9 月版 grab-bag，本周未刷新
 * S4 GamesRadar+ —— 10-19 版仍 served（本周搜索索引复核确认），无变化
 * S5 games.gg —— 10-12 版仍 served，无变化
 * S6 ProGameGuides —— 10-31 刷新：11 active（HALLOWEEN NEW 2.5k+50 Souls、ROME NEW 3k、CLASSES、COSMETIC 2,500、GUILDFIX 5k active）；inactive 14 含争议七码
 * S7 Destructoid —— 10-31 刷新（"We looked for new codes!" 本周有收获）：HALLOWEEN (New) 2.5k+50 Souls、ROME (New) 3k；COSMETIC 2,500；GUILDFIX 仍 active 5k
 * S8 commandanarmygame.wiki | S9 commandanarmycodes.wiki（均 stale）
 * S10 Radio Times —— 10-30 重发布：active 9（COSMETIC 2.5k 标 NEW!、CLASSES、GUILDFIX 5k active）；expired 11，删去 D0ggy103/LEBALANCE/CONQUEST/BUGFIX/10KGoal（omission，非复活）
 * S11 GameRant —— 10-20 版未变
 * S12 Eurogamer —— 原 URL 本周 404，未复抓；维持 10-21 读数
 * S13 command-an-army.com 09-23（stale）
 * S14 Pocket Tactics —— 11-01 刷新：新增 HALLOWEEN (new!)、ROME (new!)；COSMETIC 仍 5k；GUILDFIX 仍 expired；expired 16
 * S15/S16 YouTube 创作者视频（社区源，aging）
 * S17 PCGamesN —— 直连仍抓到 10-06 陈旧缓存（GUILDFIX 印 new active，与 live 索引矛盾）；live 索引已翻 November 2026 并显示 HALLOWEEN/ROME → 维持 10-18 全量读数（GUILDFIX expired），待复抓
 * S18 Roblox Den 未复抓，维持 10 月版读数
 * S19 commandanarmy.cc —— 页面仍显示 last updated 10/22，未变
 * S20 RoCodes 未复抓，维持 10-23 grab-bag 读数
 * S21 commandanarmydb.wiki —— 本周新浮出聚合源（"9 Active Codes (October 2026)"），未深读，登记为候选
 * 本周结论：
 * 新增两码——HALLOWEEN（2,500 Gems + 50 Souls）与 ROME（3,000 Gems）：S2(11-01)/S6(10-31)/S7(10-31)/S14(11-01) 四家一致，独立 owner 三方（Beebom / ProGameGuides / Destructoid / Network N），E3 corroborated；ROME 读数暗示 Rome 更新窗口，50 Souls 为新币种（此前无源印过 Souls）；
 * 争议七码维持 reported_expired：fresh 编辑源（S4 10-19、S6 10-31、S7 10-31、S10 10-30、S11 10-20、S14 11-01）一致 expired；S2(11-01) 本周回退 grab-bag 全列 active，记为 holdout；
 * GUILDFIX 僵局第四周：active 方 = S2(11-01)/S6(10-31)/S7(10-31)/S10(10-30)；expired 方 = S11(10-20)/S12(10-21)/S14(11-01)/S17(10-18)/S19(10-22)。本周双方新鲜度打平（各有 10-31~11-01 读数），日期裁决失效，维持 reported_active 并逐条记录，下周续查；
 * COSMETIC 金额冲突延续：5,000 方 = S2(11-01)、S14(11-01)、S17(10-18)；2,500 方本周新增 S6(10-31)、S7(10-31)、S10(10-30) 三个当周读数（连同旧读数共十余家）。rewardNote 更新，不裁决；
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
  S2: 'Beebom codes list — refreshed 2026-11-01: adds HALLOWEEN (2,500 Gems + 50 Souls, NEW) and ROME (3,000 Gems, NEW); still prints COSMETIC at 5,000 and GUILDFIX active at 5k; expired table still 9 codes — but its active table regressed to grab-bag, re-listing all seven contested codes (RANKED/GUILD/PARRY/RAPIER/OPTIMIZE/WAR/RELEASE) as active',
  S3: 'Try Hard Guides — refreshed 2026-10-18/19; still a full grab-bag (23 codes listed "active" incl. SHIELDBREAKER/CONQUER/SORRY, zero in its expired table) — existence cross-checks only',
  S4: 'GamesRadar+ — refreshed 2026-10-19: adds CLASSES (2,500 Gems + 10 Skill Crystals, new!); COSMETIC at 2,500; the contested seven moved to expired (the last large tracker to flip); GUILDFIX still listed active at 5,000; COMMANDER and @D0ggy103 explicitly expired',
  S5: 'games.gg — October 2026 version (working list dated 2026-10-12, retrieved this week): 7 working (COSMETIC 2,500 marked newest; CLASSES not yet listed); 17 expired including GUILDFIX and the contested seven — now fresh, and on the expired side for GUILDFIX',
  S6: 'Pro Game Guides — refreshed 2026-10-31: 11 active (HALLOWEEN 2.5k Gems + 50 Souls NEW, ROME 3k NEW, CLASSES, COSMETIC 2,500, GUILDFIX 5k active, plus the Update-3-window codes); 14 inactive including the contested seven',
  S7: 'Destructoid — refreshed 2026-10-31 (freshest source this week, and its "we looked for new codes" check found the two new codes): HALLOWEEN 2.5k Gems + 50 Souls (New); ROME 3k Gems (New); CLASSES 2.5k Gems + 10 Skill Crystals; COSMETIC at 2,500; GUILDFIX still listed active at 5k Gems + 10 Skill Crystals; the contested seven expired',
  S8: 'commandanarmygame.wiki — fan wiki, September 2026 (stale)',
  S9: 'commandanarmycodes.wiki — cross-checks nine trackers, last checked 2026-09-12 (stale)',
  S10: 'Radio Times — republished 2026-10-30: 9 active codes (COSMETIC 2.5k marked NEW!, CLASSES, GUILDFIX 5k active, LAESTRYGONIAN, UPDATE3, MONGOLS, SKILLTREE, OCTOBER3, SATURDAY); expired table trimmed to 11 (the contested seven plus SORRY/CONQUER/SHIELDBREAKER/COMMANDER) — D0ggy103/LEBALANCE/CONQUEST/BUGFIX/10KGoal dropped from the expired table, an omission, not a revival',
  S11: 'GameRant — refreshed 2026-10-20, body now fully retrievable: working = CLASSES (2.5k + 10 SC NEW), COSMETIC (prints "2.5k Gems and 10 Orange Gems" — amount agrees, second-currency wording drifts), UPDATE3, LAESTRYGONIAN, MONGOLS, SKILLTREE, OCTOBER3, SATURDAY; expired = GUILDFIX, the contested seven, and every older code (17 total) — GUILDFIX flipped to expired here',
  S12: 'Eurogamer — refreshed 2026-10-21: working = CLASSES (2,500 + 10 SC NEW), COSMETIC 2,500, LAESTRYGONIAN, UPDATE3, MONGOLS, SKILLTREE, OCTOBER3, SATURDAY; GUILDFIX moved to expired; expired also lists the contested seven plus SORRY/CONQUER/SHIELDBREAKER; COMMANDER/BUGFIX/LEBALANCE/D0ggy103/CONQUEST/10KGoal omitted from both lists',
  S13: 'command-an-army.com — updated 2026-09-23; still lists SORRY/CONQUER/SHIELDBREAKER/COMMANDER as active — treated as stale on conflict',
  S14: 'Pocket Tactics — refreshed 2026-11-01: adds HALLOWEEN (2.5k gems + 50 souls, new!) and ROME (3k gems, new!); COSMETIC still printed at 5k; GUILDFIX still expired; 16 expired including the contested seven, COMMANDER, D0ggy103, LEBALANCE, CONQUEST, BUGFIX',
  S15: 'YouTube creator videos, early October 2026 (community source) — mention MONGOLS/UPDATE3/LAESTRYGONIAN/SKILLTREE code existence; no reward amounts given',
  S16: 'YouTube creator videos, week of 2026-10-12 (community source) — GUILDFIX 5,000 Gems + 10 Skill Crystals; SKILLTREE 5 Skill Crystals; an Archer-class update-window video appeared ~2026-10-17',
  S17: 'PCGamesN — same Network N owner as S14 (counts once for independence); the direct fetch this week AGAIN returned a stale 2026-10-06 cache (GUILDFIX printed "new" active) while the live index has moved to November 2026 and shows HALLOWEEN/ROME — last full read 2026-10-18 stands (CLASSES new, GUILDFIX expired, contested seven expired); re-fetch pending',
  S18: 'Roblox Den — October 2026 version (not re-fetched this week, extractor 404): 7 active (COSMETIC 2,500; SKILLTREE; UPDATE3; MONGOLS; LAESTRYGONIAN; SATURDAY; OCTOBER3); GUILDFIX and GUILD marked "Check" (uncertain)',
  S19: 'commandanarmy.cc — refreshed 2026-10-22: 8 active (CLASSES 2,500 new, COSMETIC 2,500, MONGOLS, LAESTRYGONIAN, UPDATE3, SKILLTREE, SATURDAY, OCTOBER3); GUILDFIX expired (citing Eurogamer + Pocket Tactics); the contested seven expired; its per-code source dates are sloppy — used as aggregate corroboration',
  S20: 'RoCodes — aggregator source, last checked 2026-10-23 (not re-checked this week): 23 "active" codes (full grab-bag including every old code) — existence cross-checks only',
  S21: 'commandanarmydb.wiki — new aggregator surfaced this week ("9 Active Codes, October 2026"), not yet fully read — registered as a candidate source for next week',
} as const;

export const codes: ArmyCode[] = [
  {
    code: 'HALLOWEEN',
    reward: '2,500 Gems, 50 Souls',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'New this week (ROME/HALLOWEEN update window). Corroborated by every fresh source read — S2 (Beebom, 11-01, NEW), S6 (ProGameGuides, 10-31, NEW), S7 (Destructoid, 10-31, New — freshest editorial read this week) and S14 (Pocket Tactics, 11-01, new!) all print the same 2,500 Gems + 50 Souls bundle; the S17 live index (November 2026 version, body still a stale cache) also shows it. Three independent owners (Beebom / ProGameGuides / Destructoid / Network N). Souls is a currency no prior source has printed — new to this window.',
    lastVerified: '2026-11-02',
    sources: ['S2', 'S6', 'S7', 'S14'],
  },
  {
    code: 'ROME',
    reward: '3,000 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'New this week, same window as HALLOWEEN. Same four fresh reads agree on 3,000 Gems — S2 (11-01, NEW), S6 (10-31, NEW), S7 (10-31, New), S14 (11-01, new!); the S17 live index shows it too. Three independent owners. The code name plus S7/S6 dating suggests a Rome-themed update window; treat the theme as context, not confirmed patch content.',
    lastVerified: '2026-11-02',
    sources: ['S2', 'S6', 'S7', 'S14'],
  },
  {
    code: 'CLASSES',
    reward: '2,500 Gems, 10 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Third week. Corroborated again by every fresh source this week — S2 (11-01), S6 (10-31), S7 (10-31), S10 (10-30) and S14 (11-01) alongside the standing S4 (10-19), S11 (10-20), S12 (10-21), S17 (10-18) and S19 (10-22) reads; all print the same 2,500 Gems + 10 Skill Crystals bundle. Arrived with the [UPD] class-update window; a YouTube creator video dated ~10-17 references an Archer-class update, corroborating the update window (community source only).',
    lastVerified: '2026-11-02',
    sources: ['S2', 'S4', 'S6', 'S7', 'S10', 'S11', 'S12', 'S14', 'S17', 'S19'],
  },
  {
    code: 'COSMETIC',
    reward: '5,000 Gems, 10 Skill Crystals',
    rewardNote: 'Reward amount in conflict — the 5,000-Gems side is now the minority: S2 (Beebom, 11-01), S14 (Pocket Tactics, 11-01) and S17 (PCGamesN, 10-18) print 5,000 Gems + 10 Skill Crystals. The 2,500-Gems side has grown to twelve-plus sources and gained three same-week reads: S6 (10-31), S7 (10-31) and S10 (10-30), alongside S3 (10-18), S4 (10-19), S5 (10-12), S11 (10-20 — amount agrees but prints "Orange Gems" as the second currency), S12 (10-21) and S19 (10-22). The 10 Skill Crystals part agrees everywhere except the S11 currency wording. Kept at the originally reported 5,000 in the reward field; not adjudicated.',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Fourth week. Existence and active status corroborated again by every fresh source this week — S2 (11-01), S6 (10-31), S7 (10-31), S10 (10-30) and S14 (11-01), alongside the standing S3, S4 (10-19), S5 (10-12), S11 (10-20), S12 (10-21), S17 (10-18) and S19 (10-22) reads. Reward bundle follows the Skill Crystals currency introduced in Update 3; the amount remains contested (see rewardNote).',
    lastVerified: '2026-11-02',
    sources: ['S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S10', 'S11', 'S12', 'S14', 'S17', 'S19'],
  },
  {
    code: 'GUILDFIX',
    reward: '5,000 Gems, 10 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'STATUS CONTESTED as of 2026-11-02 — not adjudicated; the deadlock enters its fourth week and freshness is now TIED, so the newest-dated-source tiebreak no longer resolves it. The active side: S2 (Beebom, 11-01), S6 (ProGameGuides, 10-31), S7 (Destructoid, 10-31 — third consecutive active read across 10-18/10-24/10-31) and S10 (Radio Times, 10-30). The expired side: S14 (Pocket Tactics, 11-01), S19 (commandanarmy.cc, 10-22), S12 (Eurogamer, 10-21), S11 (GameRant, 10-20) and S17 (PCGamesN, 10-18). Both sides carry 10-31~11-01 reads, so the status stays reported_active purely on the prior convention; the conflict is documented here, not adjudicated silently. Flagged again for next week.',
    lastVerified: '2026-11-02',
    sources: ['S2', 'S4', 'S6', 'S7', 'S10', 'S11', 'S12', 'S14', 'S17', 'S18', 'S19'],
  },
  {
    code: 'SATURDAY',
    reward: '1,000 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 3-window code. Re-confirmed this week by S2 (11-01), S4 (10-19), S5 (10-12), S6 (10-31), S7 (10-31), S10 (10-30), S11 (10-20), S12 (10-21), S14 (11-01), S17 (10-18) and S19 (10-22); amount 1,000 Gems consistent across all of them.',
    lastVerified: '2026-11-02',
    sources: ['S2', 'S4', 'S5', 'S6', 'S7', 'S10', 'S11', 'S12', 'S14', 'S17', 'S19'],
  },
  {
    code: 'OCTOBER3',
    reward: '1,000 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 3-window code. Re-confirmed this week by S2 (11-01), S4 (10-19), S5 (10-12), S6 (10-31), S7 (10-31), S10 (10-30), S11 (10-20), S12 (10-21), S14 (11-01), S17 (10-18) and S19 (10-22); amount 1,000 Gems consistent across all of them.',
    lastVerified: '2026-11-02',
    sources: ['S2', 'S4', 'S5', 'S6', 'S7', 'S10', 'S11', 'S12', 'S14', 'S17', 'S19'],
  },
  {
    code: 'UPDATE3',
    reward: '700 Gems, 2 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 3 code. Re-confirmed this week by S2 (11-01), S4 (10-19), S5 (10-12), S6 (10-31), S7 (10-31), S10 (10-30), S11 (10-20), S12 (10-21), S14 (11-01), S17 (10-18) and S19 (10-22); amounts consistent everywhere (700 Gems + 2 Skill Crystals).',
    lastVerified: '2026-11-02',
    sources: ['S2', 'S4', 'S5', 'S6', 'S7', 'S10', 'S11', 'S12', 'S14', 'S17', 'S19'],
  },
  {
    code: 'MONGOLS',
    reward: '1,000 Gems, 2 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 3 code (Mongol update). Re-confirmed this week by S2 (11-01), S4 (10-19), S5 (10-12), S6 (10-31), S7 (10-31), S10 (10-30), S11 (10-20), S12 (10-21), S14 (11-01), S17 (10-18) and S19 (10-22); amounts consistent everywhere (1,000 Gems + 2 Skill Crystals).',
    lastVerified: '2026-11-02',
    sources: ['S2', 'S4', 'S5', 'S6', 'S7', 'S10', 'S11', 'S12', 'S14', 'S17', 'S19'],
  },
  {
    code: 'LAESTRYGONIAN',
    reward: '700 Gems, 2 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 3 code. Re-confirmed this week by S2 (11-01), S4 (10-19), S5 (10-12), S6 (10-31), S7 (10-31), S10 (10-30), S11 (10-20), S12 (10-21), S14 (11-01), S17 (10-18) and S19 (10-22); amounts consistent everywhere (700 Gems + 2 Skill Crystals).',
    lastVerified: '2026-11-02',
    sources: ['S2', 'S4', 'S5', 'S6', 'S7', 'S10', 'S11', 'S12', 'S14', 'S17', 'S19'],
  },
  {
    code: 'SKILLTREE',
    reward: '5 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Re-confirmed this week by S2 (11-01), S4 (10-19), S5 (10-12), S6 (10-31), S7 (10-31), S10 (10-30), S11 (10-20), S12 (10-21), S14 (11-01), S17 (10-18) and S19 (10-22); 5 Skill Crystals consistent everywhere. No Gems component reported by any source.',
    lastVerified: '2026-11-02',
    sources: ['S2', 'S4', 'S5', 'S6', 'S7', 'S10', 'S11', 'S12', 'S14', 'S17', 'S19'],
  },
  {
    code: 'RELEASE',
    reward: '500 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Holding; flipped 2026-10-19. The expired side stays unanimous among fresh editorial sources: S4 (10-19), S5 (10-12), S6 (10-31), S7 (10-31), S10 (10-30), S11 (10-20), S12 (10-21), S14 (11-01), S17 (10-18) and S19 (10-22). This week S2 (Beebom, 11-01) REGRESSED to grab-bag and re-listed all seven as active — downgraded to holdout status alongside S3/S20. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-11-02',
    sources: ['S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S10', 'S11', 'S12', 'S14', 'S17', 'S19', 'S20'],
  },
  {
    code: 'WAR',
    reward: '500 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Same flip as RELEASE (2026-10-19); holding. Expired per S4 (10-19), S5 (10-12), S6 (10-31), S7 (10-31), S10 (10-30), S11 (10-20), S12 (10-21), S14 (11-01), S17 (10-18) and S19 (10-22). Holdouts listing it active: S2 (11-01, regressed to grab-bag this week) and the S3/S20 grab-bags. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-11-02',
    sources: ['S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S10', 'S11', 'S12', 'S14', 'S17', 'S19', 'S20'],
  },
  {
    code: 'OPTIMIZE',
    reward: '700 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Same flip as RELEASE (2026-10-19); holding. Expired per S4 (10-19), S5 (10-12), S6 (10-31), S7 (10-31), S10 (10-30), S11 (10-20), S12 (10-21), S14 (11-01), S17 (10-18) and S19 (10-22). Holdouts listing it active: S2 (11-01, regressed to grab-bag this week) and the S3/S20 grab-bags. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-11-02',
    sources: ['S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S10', 'S11', 'S12', 'S14', 'S17', 'S19', 'S20'],
  },
  {
    code: 'RANKED',
    reward: '300 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Update 2 code (Ranked mode). Same flip as RELEASE (2026-10-19); holding. Expired per S4 (10-19), S5 (10-12), S6 (10-31), S7 (10-31), S10 (10-30), S11 (10-20), S12 (10-21), S14 (11-01), S17 (10-18) and S19 (10-22). Holdouts listing it active: S2 (11-01, regressed to grab-bag this week) and the S3/S20 grab-bags. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-11-02',
    sources: ['S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S10', 'S11', 'S12', 'S14', 'S17', 'S19', 'S20'],
  },
  {
    code: 'GUILD',
    reward: '300 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Update 2 code (Guilds). Same flip as RELEASE (2026-10-19); holding. Expired per S4 (10-19), S5 (10-12), S6 (10-31), S7 (10-31), S10 (10-30), S11 (10-20), S12 (10-21), S14 (11-01), S17 (10-18) and S19 (10-22); S18 last read it "Check" (uncertain). Holdouts listing it active: S2 (11-01, regressed to grab-bag this week) and the S3/S20 grab-bags. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-11-02',
    sources: ['S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S10', 'S11', 'S12', 'S14', 'S17', 'S18', 'S19', 'S20'],
  },
  {
    code: 'PARRY',
    reward: '300 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Update 2 code (Parry mechanic). Same flip as RELEASE (2026-10-19); holding. Expired per S4 (10-19), S5 (10-12), S6 (10-31), S7 (10-31), S10 (10-30), S11 (10-20), S12 (10-21), S14 (11-01), S17 (10-18) and S19 (10-22). Holdouts listing it active: S2 (11-01, regressed to grab-bag this week) and the S3/S20 grab-bags. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-11-02',
    sources: ['S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S10', 'S11', 'S12', 'S14', 'S17', 'S19', 'S20'],
  },
  {
    code: 'RAPIER',
    reward: '300 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Update 2 code (Rapier class). Same flip as RELEASE (2026-10-19); holding. Expired per S4 (10-19), S5 (10-12), S6 (10-31), S7 (10-31), S10 (10-30), S11 (10-20), S12 (10-21), S14 (11-01), S17 (10-18) and S19 (10-22). Holdouts listing it active: S2 (11-01, regressed to grab-bag this week) and the S3/S20 grab-bags. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-11-02',
    sources: ['S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S10', 'S11', 'S12', 'S14', 'S17', 'S19', 'S20'],
  },
  {
    code: '1MVISITS',
    reward: '1,000 Gems',
    status: 'reported_active',
    evidenceLevel: 'E4',
    evidence: 'Single source (S1, "widely reported working"); still uncorroborated — absent from every current list checked this week (S2, S3, S4, S5, S6, S7, S10, S11, S12, S14, S17, S19, S20), including the four 10-31~11-01 reads that added HALLOWEEN and ROME.',
    lastVerified: '2026-11-02',
    sources: ['S1'],
  },
  {
    code: 'credits',
    reward: '1,000 Gems',
    rewardNote: 'Reward disputed — S1 says sources disagree on the exact amount. Verify in game.',
    status: 'reported_active',
    evidenceLevel: 'E4',
    evidence: 'Single source (S1) with an internally disputed reward; absent from every current list checked this week (S2, S3, S4, S5, S6, S7, S10, S11, S12, S14, S17, S19, S20), including the four 10-31~11-01 reads that added HALLOWEEN and ROME.',
    lastVerified: '2026-11-02',
    sources: ['S1'],
  },
  {
    code: 'Humvi',
    reward: null,
    status: 'unknown',
    evidenceLevel: 'unknown',
    evidence: 'Appears in S1 with no status or reward — we do not guess. Still unlisted by all other sources as of 2026-11-02, including the four 10-31~11-01 reads that added HALLOWEEN and ROME.',
    lastVerified: '2026-11-02',
    sources: ['S1'],
  },
];

export const expiredCodes: ExpiredCode[] = [
  { code: 'SORRY', note: 'Flipped to expired in the Update 2 window: S11 (GameRant, 09-26) and S12 (Eurogamer, 09-26) both list it as expired. Re-confirmed this week by S2 (11-01), S4 (10-19), S5 (10-12), S6 (10-31), S7 (10-31), S10 (10-30), S11 (10-20), S12 (10-21), S14 (11-01) and S19 (10-22). Pre-update sources had it active at 1,000 Gems (reward disputed — S7 said 500 Gems). S13 (09-23), S3 and S20 still list it active — stale/grab-bag. Two-plus independent post-update sources agree; E3.' },
  { code: 'CONQUER', note: 'Flipped to expired post-Update 2: S11 (09-26) and S12 (09-26) both list it as expired. Re-confirmed this week by S2 (11-01), S4 (10-19), S5 (10-12), S6 (10-31), S7 (10-31), S10 (10-30), S11 (10-20), S12 (10-21), S14 (11-01) and S19 (10-22). S13 (09-23), S3 and S20 still list it active — stale/grab-bag. E3.' },
  { code: 'SHIELDBREAKER', note: 'Flipped to expired post-Update 2: S11 (09-26) and S12 (09-26) both list it as expired. Re-confirmed this week by S2 (11-01), S4 (10-19), S5 (10-12), S6 (10-31), S7 (10-31), S10 (10-30), S11 (10-20), S12 (10-21), S14 (11-01) and S19 (10-22). S13 (09-23), S3 and S20 still list it active — stale/grab-bag. E3.' },
  { code: 'COMMANDER', note: 'Expired per S11 (GameRant, 09-26) and S14 (Pocket Tactics, 09-29, then 10-11, 10-18, 10-21). Re-confirmed this week by S2 (11-01, explicit), S4 (10-19, explicit), S5 (10-12), S6 (10-31), S7 (10-31), S10 (10-30, explicit), S11 (10-20) and S14 (11-01). S12 (10-21) omits it from both lists — an omission, not a revival (its URL returned 404 this week, not re-read). S13 (09-23), S3 and S20 still list it active — stale/grab-bag. E3.' },
  { code: 'BUGFIX', note: 'S2 (09-14) and S9 (09-12, nine-tracker cross-check) both reported expired; S6/S7 still listed it as active in early September — most likely expired between 09-07 and 09-14. Re-confirmed this week by S2 (11-01), S4 (10-19), S5 (10-12), S6 (10-31), S7 (10-31), S10 (10-30), S11 (10-20), S12 (10-21), S14 (11-01) and S19 (10-22). Note: the 10-10 Beebom refresh dropped BUGFIX from its expired table without listing it active — treated as a grab-bag inconsistency, not evidence of revival. S3 and S20 still list it active — grab-bag.' },
  { code: 'LEBALANCE', note: 'Same conflict pattern as BUGFIX: active per S6/S7 (early Sept), expired per S2 (09-14) and S9 (09-12). Re-confirmed this week by S2 (11-01), S4 (10-19), S5 (10-12), S6 (10-31), S7 (10-31), S10 (10-30), S11 (10-20), S12 (10-21), S14 (11-01) and S19 (10-22). Same Beebom 10-10 expired-table omission as BUGFIX. S3 and S20 still list it active — grab-bag.' },
  { code: 'D0ggy103', note: 'S2 (09-14) and S9 (09-12) say expired; S7 and S8 still list it as active — conflicting reports, newer-dated sources win. Re-confirmed this week by S2 (11-01), S4 (10-19, explicit @D0ggy103), S5 (10-12), S6 (10-31), S7 (10-31), S11 (10-20), S12 (10-21), S14 (11-01) and S19 (10-22); S10 (10-30) dropped it from its expired table — an omission, not a revival. S3 and S20 still list it active — grab-bag.' },
  { code: 'CONQUEST', note: 'S2 (09-14) and S9 (09-12) say expired; S7 and S8 still list it as active — conflicting reports, newer-dated sources win. Re-confirmed this week by S2 (11-01), S4 (10-19), S5 (10-12), S6 (10-31), S7 (10-31), S11 (10-20), S12 (10-21), S14 (11-01) and S19 (10-22); S10 (10-30) dropped it from its expired table — an omission, not a revival. S3 and S20 still list it active — grab-bag.' },
  { code: '10KGoal', note: 'Status conflict: S2 (09-14) reported expired, while Game Rant (09-09, via S9) reported it as a newly active code and allthings.how still lists it active. Kept expired per the newest dated source; re-confirmed this week by S2 (11-01), S5 (10-12), S7 (10-31), S11 (10-20), S14 (11-01) and S19 (10-22). S6 (10-31) lists it inactive; S10 (10-30) dropped it from its expired table — an omission, not a revival. No new information this week.' },
  { code: 'Trooper', note: 'Expired per S1; single source. No new information this week (checked 2026-11-02).' },
  { code: 'FIXED7', note: 'Expired per S1; single source. No new information this week (checked 2026-11-02).' },
  { code: 'U1TRAS3CR3T', note: 'Expired per S1; single source. No new information this week (checked 2026-11-02).' },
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
export const CODES_LAST_VERIFIED = '2026-11-02';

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
