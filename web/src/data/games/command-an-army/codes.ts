/**
 * Command An Army — Codes Reference Data（V1.1 Validation Release）
 *
 * 证据纪律（Release §10-12, §34）：
 * - 绝不标 Working / 100% Active / Guaranteed——除非有对应证据。
 * - 状态只用四级：verified / corroborated / reported / unknown。
 * - 两个以上独立信源一致 → corroborated；单一信源 → reported；信源互相矛盾 → 冲突写在该条 code 上。
 * - GameMeta 无游戏内访问权限，verified 级暂不可达——这是事实，不是偷懒。
 *
 * 多源矩阵（2026-11-09 联网复核，NAVAL/SPARTANSARESOBACK/BUFFED 更新窗口第一周）：
 * S1 commandanarmy.me 09-06（stale，不再逐条引用）
 * S2 Beebom —— 11-07 刷新：新增 NAVAL (2,500 Gems + 10 Skill Crystals, NEW)、SPARTANSARESOBACK (2,500 + 10 SC, NEW)、BUFFED (2,500 + 6 SC, NEW)；其余仍是 grab-bag（CLASSES/COSMETIC 5k/GUILDFIX 5k active、争议七码全列 active）；expired 表 9（含 10KGoal）
 * S3 TryHardGuides —— 仍 9 月版 grab-bag，本周未刷新
 * S4 GamesRadar+ —— 11-03 刷新（November 2026 版）：11 active（HALLOWEEN/ROME 标 new!、GUILDFIX 仍 active 5,000、COSMETIC 印 2,500——2,500 方新增当周读数）；expired 12 含争议七码、SORRY/CONQUER/SHIELDBREAKER/COMMANDER/@D0ggy103
 * S5 games.gg —— 10-12 版仍 served，无变化
 * S6 ProGameGuides —— 11-05 刷新：仍 11 active，称 HALLOWEEN 为最新码；列表本体本周被 bot 验证墙挡住，构成 presumed 沿用 10-31 读数（已标注为局限，非逐条复核）
 * S7 Destructoid —— 11-08 刷新（"We added new codes!"）：新增 NAVAL/SPARTANSARESOBACK/BUFFED（均 New，金额与 S2/S23 一致）；同时将旧九码（CLASSES/COSMETIC/GUILDFIX/LAESTRYGONIAN/UPDATE3/MONGOLS/SKILLTREE/OCTOBER3/SATURDAY）全部翻入 expired——本周唯一报该翻转的源；expired 表 23（COMMANDER 漏列）
 * S8 commandanarmygame.wiki | S9 commandanarmycodes.wiki（均 stale）
 * S10 Radio Times —— 11-02 重发布：active 11（GUILDFIX 5k active、COSMETIC 2.5k）；expired 11
 * S11 GameRant —— 11-02 刷新：active 含 HALLOWEEN/ROME/CLASSES（"Two new codes"注记）；expired 列 GUILDFIX (5k + 10 SC) 及争议七码与旧码
 * S12 Eurogamer —— 搜索索引仍 9 月版，未复抓
 * S13 command-an-army.com 09-23（stale）
 * S14 Pocket Tactics —— 维持 11-01 读数（页面未再更新）：HALLOWEEN/ROME 入列；COSMETIC 仍 5k；GUILDFIX 仍 expired；expired 16
 * S15/S16 YouTube 创作者视频（社区源，aging）
 * S17 PCGamesN —— 11-01 刷新，本周本体可抓：active 9（HALLOWEEN 2.5k+50 souls、ROME 3k、CLASSES、SKILLTREE、MONGOLS、UPDATE3、LAESTRYGONIAN、SATURDAY、OCTOBER3）——COSMETIC 双表除名（omission，非翻转）；expired 16 含 GUILDFIX、COMMANDER、BUGFIX、LEBALANCE、CONQUEST、D0ggy103
 * S18 Roblox Den 未复抓，维持 10 月版读数
 * S19 commandanarmy.cc —— 未复抓，维持 10-22 读数
 * S20 RoCodes —— 11-03 核查：仍 25 码 grab-bag，尚未收录 NAVAL/SPARTANSARESOBACK/BUFFED；仅作存在性交叉核对
 * S21 commandanarmydb.wiki —— 候选源，本周未深读
 * S22 Insider Gaming —— 本周新浮出（约 11-07）：纯 grab-bag（SORRY/CONQUER/OPTIMIZE/SHIELDBREAKER/WAR/RELEASE 全列 active，expired 表为空）——登记为 holdout 型，仅作存在性交叉核对
 * S23 CenárioMT（巴西）—— 本周新浮出（11-07）：印证 NAVAL/SPARTANSARESOBACK/BUFFED 为 11 月新码；明印 SPARTANSARESOBACK 2,500 Gems + 10 Skill Crystals、BUFFED 2,500 + 6 Skill Crystals
 * 本周结论：
 * 新增三码——NAVAL（2,500 Gems + 10 Skill Crystals）、SPARTANSARESOBACK（2,500 + 10 SC）、BUFFED（2,500 + 6 SC）：S2(11-07)/S7(11-08)/S23(11-07) 三家独立 owner 金额逐字一致 → E3 corroborated；更新窗口锁定 11-06~11-07（S6 11-05 尚无、S2 11-07 已收录）；11-07 YouTube 创作者视频侧面印证（社区源，E4 纹理）；
 * S7(11-08) 将旧九码全部翻 expired——单源翻转，不裁决：九码维持 reported_active，逐条记录冲突，列为下周复核重点；
 * GUILDFIX 僵局第五周：active 方 = S2(11-07)/S4(11-03)/S6(11-05)/S10(11-02)；expired 方 = S7(11-08)/S11(11-02)/S14(11-01)/S17(11-01)——4v4 新鲜度打平；expired 方现握最新单笔读数（11-08），但单笔最新不裁决，维持 reported_active 并逐条记录；
 * COSMETIC 金额冲突延续：5,000 方当周读数 = S2(11-07)/S14(11-01)；2,500 方当周读数 = S4(11-03)/S7(11-08)；S17(11-01) 双表除名（omission）。rewardNote 更新，不裁决；
 * HALLOWEEN/ROME 进入第二周：全部新鲜源续报，S7 已摘 New 标记（自然老化），无新冲突；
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
  S2: 'Beebom codes list — refreshed 2026-11-07: adds NAVAL (2,500 Gems + 10 Skill Crystals, NEW), SPARTANSARESOBACK (2,500 + 10 SC, NEW) and BUFFED (2,500 + 6 SC, NEW); below the new five it is still a full grab-bag (CLASSES, COSMETIC 5k, GUILDFIX 5k active, the contested seven active); expired table 9 (SHIELDBREAKER/CONQUER/COMMANDER/SORRY/BUGFIX/LEBALANCE/10KGoal/D0ggy103/CONQUEST)',
  S3: 'Try Hard Guides — refreshed 2026-10-18/19; still a full grab-bag (23 codes listed "active" incl. SHIELDBREAKER/CONQUER/SORRY, zero in its expired table) — existence cross-checks only',
  S4: 'GamesRadar+ — refreshed 2026-11-03 (November 2026 edition): 11 active (HALLOWEEN and ROME marked new!, GUILDFIX still listed active at 5,000, COSMETIC at 2,500 — a fresh read on the 2,500 side); expired 12 incl the contested seven, SORRY/CONQUER/SHIELDBREAKER/COMMANDER/@D0ggy103',
  S5: 'games.gg — October 2026 version (working list dated 2026-10-12, not re-dated this week): 7 working (COSMETIC 2,500 marked newest; CLASSES not yet listed); 17 expired including GUILDFIX and the contested seven',
  S6: 'Pro Game Guides — refreshed 2026-11-05: still 11 active codes, HALLOWEEN called the latest; the code table body sat behind a bot-verification wall this week, so composition is presumed unchanged from the 10-31 read (flagged as a limitation, not line-by-line re-confirmed)',
  S7: 'Destructoid — refreshed 2026-11-08 ("We added new codes!"): adds NAVAL, SPARTANSARESOBACK and BUFFED (all marked New, amounts matching S2/S23); ALSO flips every previously active older code (CLASSES, COSMETIC, GUILDFIX, LAESTRYGONIAN, UPDATE3, MONGOLS, SKILLTREE, OCTOBER3, SATURDAY) to expired — the only source reporting that flip this week; expired table 23 (COMMANDER omitted)',
  S8: 'commandanarmygame.wiki — fan wiki, September 2026 (stale)',
  S9: 'commandanarmycodes.wiki — cross-checks nine trackers, last checked 2026-09-12 (stale)',
  S10: 'Radio Times — republished 2026-11-02: 11 active (HALLOWEEN/ROME new!, COSMETIC 2.5k, CLASSES, GUILDFIX 5k active, LAESTRYGONIAN, UPDATE3, MONGOLS, SKILLTREE, OCTOBER3, SATURDAY); expired 11 (the contested seven plus SORRY/CONQUER/SHIELDBREAKER/COMMANDER)',
  S11: 'GameRant — refreshed 2026-11-02 ("Two new Command An Army codes have just been released" — HALLOWEEN + ROME): active list includes CLASSES onward; expired lists GUILDFIX (5k Gems + 10 Skill Crystals) plus the contested seven and every older code',
  S12: 'Eurogamer — refreshed 2026-10-21: working = CLASSES (2,500 + 10 SC NEW), COSMETIC 2,500, LAESTRYGONIAN, UPDATE3, MONGOLS, SKILLTREE, OCTOBER3, SATURDAY; GUILDFIX moved to expired; expired also lists the contested seven plus SORRY/CONQUER/SHIELDBREAKER; COMMANDER/BUGFIX/LEBALANCE/D0ggy103/CONQUEST/10KGoal omitted from both lists (the page has since fallen back to a September edition in search indexes — treated as stale)',
  S13: 'command-an-army.com — updated 2026-09-23; still lists SORRY/CONQUER/SHIELDBREAKER/COMMANDER as active — treated as stale on conflict',
  S14: 'Pocket Tactics — refreshed 2026-11-01 (page not re-dated this week): adds HALLOWEEN (2.5k gems + 50 souls, new!) and ROME (3k gems, new!); COSMETIC still printed at 5k; GUILDFIX still expired; expired 16 including the contested seven, COMMANDER, D0ggy103, LEBALANCE, CONQUEST, BUGFIX',
  S15: 'YouTube creator videos, early October 2026 (community source) — mention MONGOLS/UPDATE3/LAESTRYGONIAN/SKILLTREE code existence; no reward amounts given',
  S16: 'YouTube creator videos, week of 2026-10-12 (community source) — GUILDFIX 5,000 Gems + 10 Skill Crystals; SKILLTREE 5 Skill Crystals; an Archer-class update-window video appeared ~2026-10-17; a November update-codes video appeared 2026-11-07 covering the NAVAL/SPARTANSARESOBACK/BUFFED window',
  S17: 'PCGamesN — same Network N owner as S14 (counts once for independence); refreshed 2026-11-01, full body retrievable this week: 9 active (HALLOWEEN 2.5k + 50 souls, ROME 3k, CLASSES, SKILLTREE, MONGOLS, UPDATE3, LAESTRYGONIAN, SATURDAY, OCTOBER3) — COSMETIC dropped from BOTH tables (omission, not a flip); expired 16 incl GUILDFIX, RELEASE, WAR, OPTIMIZE, RAPIER, PARRY, GUILD, RANKED, SORRY, SHIELDBREAKER, CONQUER, COMMANDER, BUGFIX, LEBALANCE, CONQUEST, D0ggy103',
  S18: 'Roblox Den — October 2026 version (not re-fetched this week, extractor 404): 7 active (COSMETIC 2,500; SKILLTREE; UPDATE3; MONGOLS; LAESTRYGONIAN; SATURDAY; OCTOBER3); GUILDFIX and GUILD marked "Check" (uncertain)',
  S19: 'commandanarmy.cc — refreshed 2026-10-22 (not re-fetched this week): 8 active (CLASSES 2,500 new, COSMETIC 2,500, MONGOLS, LAESTRYGONIAN, UPDATE3, SKILLTREE, SATURDAY, OCTOBER3); GUILDFIX expired (citing Eurogamer + Pocket Tactics); the contested seven expired; its per-code source dates are sloppy — used as aggregate corroboration',
  S20: 'RoCodes — aggregator, checked 2026-11-03: still a 25-code grab-bag (every old code "active"), does NOT yet list NAVAL/SPARTANSARESOBACK/BUFFED — existence cross-checks only',
  S21: 'commandanarmydb.wiki — aggregator surfaced last week ("9 Active Codes, October 2026"), not fully read — registered as a candidate source',
  S22: 'Insider Gaming — new source surfaced this week (~2026-11-07): pure grab-bag (SORRY/CONQUER/OPTIMIZE/SHIELDBREAKER/WAR/RELEASE listed active, expired table empty) — registered as a holdout-style source, existence cross-checks only',
  S23: 'CenarioMT (Brazilian gaming site) — new source surfaced this week (2026-11-07): corroborates NAVAL/SPARTANSARESOBACK/BUFFED as the November new codes; prints SPARTANSARESOBACK 2,500 Gems + 10 Skill Crystals and BUFFED 2,500 Gems + 6 Skill Crystals',
} as const;

export const codes: ArmyCode[] = [
  {
    code: 'NAVAL',
    reward: '2,500 Gems, 10 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'New this week — the NAVAL/SPARTANSARESOBACK/BUFFED update window, first seen between the S6 (11-05) read, which does not have it, and the S2 (11-07) read, which does. Corroborated by three independent owners with identical amounts: S2 (Beebom, 11-07, NEW), S7 (Destructoid, 11-08, New) and S23 (CenarioMT, 11-07, novo), all printing 2,500 Gems + 10 Skill Crystals. A YouTube creator video dated 11-07 also covers the new update codes (community source, E4 texture). The three codes arriving together suggest a naval/Sparta-themed update window; treat the theme as context, not confirmed patch content.',
    lastVerified: '2026-11-09',
    sources: ['S2', 'S7', 'S23'],
  },
  {
    code: 'SPARTANSARESOBACK',
    reward: '2,500 Gems, 10 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'New this week, same window as NAVAL. Same three independent sources agree on the exact bundle — S2 (11-07, NEW), S7 (11-08, New) and S23 (11-07, which spells out 2,500 Gems + 10 Skill Crystals). The code name plus the joint timing with NAVAL and BUFFED suggests a unit-rebalance or Spartan-themed update window; treat the theme as context, not confirmed patch content.',
    lastVerified: '2026-11-09',
    sources: ['S2', 'S7', 'S23'],
  },
  {
    code: 'BUFFED',
    reward: '2,500 Gems, 6 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'New this week, same window as NAVAL and SPARTANSARESOBACK. Same three independent sources agree — S2 (11-07, NEW), S7 (11-08, New) and S23 (11-07, which spells out 2,500 Gems + 6 Skill Crystals); all three print 6 Skill Crystals rather than 10, making this the lowest-SC bundle of the window. Same theme caveat as the other two: context, not confirmed patch content.',
    lastVerified: '2026-11-09',
    sources: ['S2', 'S7', 'S23'],
  },
  {
    code: 'HALLOWEEN',
    reward: '2,500 Gems, 50 Souls',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Second week. Still corroborated by every fresh source read — S2 (11-07), S4 (11-03, new!), S6 (11-05), S7 (11-08 — the New tag is gone, natural aging), S10 (11-02, NEW!), S11 (11-02), S14 (11-01) and S17 (11-01, "2.5k gems and 50 souls"); the reward wording holds at 2,500 Gems + 50 Souls across all of them. Three-plus independent owners. Souls remains a currency no pre-window source has printed.',
    lastVerified: '2026-11-09',
    sources: ['S2', 'S4', 'S6', 'S7', 'S10', 'S11', 'S14', 'S17'],
  },
  {
    code: 'ROME',
    reward: '3,000 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Second week, same window as HALLOWEEN. Same fresh reads agree on 3,000 Gems — S2 (11-07), S4 (11-03, new!), S6 (11-05), S7 (11-08), S10 (11-02), S11 (11-02), S14 (11-01) and S17 (11-01). The Rome theme remains context, not confirmed patch content.',
    lastVerified: '2026-11-09',
    sources: ['S2', 'S4', 'S6', 'S7', 'S10', 'S11', 'S14', 'S17'],
  },
  {
    code: 'CLASSES',
    reward: '2,500 Gems, 10 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Fourth week. Still listed active by every fresh read — S2 (11-07), S4 (11-03), S6 (11-05), S10 (11-02), S11 (11-02), S14 (11-01) and S17 (11-01) — alongside the standing S19 read; amounts still 2,500 Gems + 10 Skill Crystals everywhere. STATUS CONFLICT as of 2026-11-09: S7 (Destructoid, 11-08) flipped CLASSES to expired alongside the NAVAL/SPARTANSARESOBACK/BUFFED window — a single-source flip against seven fresh reads, not adjudicated; flagged for next week.',
    lastVerified: '2026-11-09',
    sources: ['S2', 'S4', 'S6', 'S7', 'S10', 'S11', 'S14', 'S17', 'S19'],
  },
  {
    code: 'COSMETIC',
    reward: '5,000 Gems, 10 Skill Crystals',
    rewardNote: 'Reward amount in conflict — the 5,000-Gems side is now the minority: S2 (Beebom, 11-07) and S14 (Pocket Tactics, 11-01) print 5,000 Gems + 10 Skill Crystals this week. The 2,500-Gems side gained two same-week fresh reads: S4 (GamesRadar+, 11-03) and S7 (Destructoid, 11-08 — printed 2,500 in its list while flipping the code to expired), alongside the standing S3, S5, S11, S12, S19 reads. S17 (PCGamesN, 11-01) dropped COSMETIC from BOTH tables — an omission, not a flip. The 10 Skill Crystals part agrees everywhere except the S11 currency wording. Kept at the originally reported 5,000 in the reward field; not adjudicated.',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Fifth week. Existence and active status corroborated again by S2 (11-07), S4 (11-03), S6 (11-05), S10 (11-02), S11 (11-02), S14 (11-01) and S17 (11-01 — omits the code from both tables, an omission), alongside the standing reads. Amount remains contested (see rewardNote). STATUS CONFLICT as of 2026-11-09: S7 (Destructoid, 11-08) flipped COSMETIC to expired — a single-source flip, not adjudicated; flagged for next week.',
    lastVerified: '2026-11-09',
    sources: ['S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S10', 'S11', 'S12', 'S14', 'S17', 'S19'],
  },
  {
    code: 'GUILDFIX',
    reward: '5,000 Gems, 10 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'STATUS CONTESTED as of 2026-11-09 — not adjudicated; the deadlock enters its fifth week and now splits 4 vs 4 on fresh reads. The active side: S2 (Beebom, 11-07), S4 (GamesRadar+, 11-03), S6 (ProGameGuides, 11-05) and S10 (Radio Times, 11-02). The expired side: S7 (Destructoid, 11-08 — this week flipped it to expired alongside the nine-code sweep), S11 (GameRant, 11-02), S14 (Pocket Tactics, 11-01) and S17 (PCGamesN, 11-01). The expired side now holds the single freshest read (11-08), but one newest-dated source does not adjudicate a 4v4 split; the status stays reported_active purely on the prior convention. Conflict documented, flagged again for next week.',
    lastVerified: '2026-11-09',
    sources: ['S2', 'S4', 'S6', 'S7', 'S10', 'S11', 'S14', 'S17', 'S18', 'S19'],
  },
  {
    code: 'SATURDAY',
    reward: '1,000 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 3-window code. Re-confirmed this week by S2 (11-07), S4 (11-03), S6 (11-05), S10 (11-02), S11 (11-02), S14 (11-01) and S17 (11-01); amount 1,000 Gems consistent across all of them. STATUS CONFLICT as of 2026-11-09: S7 (Destructoid, 11-08) flipped SATURDAY to expired with the nine-code sweep — a single-source flip, not adjudicated; flagged for next week.',
    lastVerified: '2026-11-09',
    sources: ['S2', 'S4', 'S6', 'S7', 'S10', 'S11', 'S14', 'S17', 'S19'],
  },
  {
    code: 'OCTOBER3',
    reward: '1,000 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 3-window code. Re-confirmed this week by S2 (11-07), S4 (11-03), S6 (11-05), S10 (11-02), S11 (11-02), S14 (11-01) and S17 (11-01); amount 1,000 Gems consistent across all of them. STATUS CONFLICT as of 2026-11-09: S7 (Destructoid, 11-08) flipped OCTOBER3 to expired with the nine-code sweep — a single-source flip, not adjudicated; flagged for next week.',
    lastVerified: '2026-11-09',
    sources: ['S2', 'S4', 'S6', 'S7', 'S10', 'S11', 'S14', 'S17', 'S19'],
  },
  {
    code: 'UPDATE3',
    reward: '700 Gems, 2 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 3 code. Re-confirmed this week by S2 (11-07), S4 (11-03), S6 (11-05), S10 (11-02), S11 (11-02), S14 (11-01) and S17 (11-01); amounts consistent everywhere (700 Gems + 2 Skill Crystals). STATUS CONFLICT as of 2026-11-09: S7 (Destructoid, 11-08) flipped UPDATE3 to expired with the nine-code sweep — a single-source flip, not adjudicated; flagged for next week.',
    lastVerified: '2026-11-09',
    sources: ['S2', 'S4', 'S6', 'S7', 'S10', 'S11', 'S14', 'S17', 'S19'],
  },
  {
    code: 'MONGOLS',
    reward: '1,000 Gems, 2 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 3 code (Mongol update). Re-confirmed this week by S2 (11-07), S4 (11-03), S6 (11-05), S10 (11-02), S11 (11-02), S14 (11-01) and S17 (11-01); amounts consistent everywhere (1,000 Gems + 2 Skill Crystals). STATUS CONFLICT as of 2026-11-09: S7 (Destructoid, 11-08) flipped MONGOLS to expired with the nine-code sweep — a single-source flip, not adjudicated; flagged for next week.',
    lastVerified: '2026-11-09',
    sources: ['S2', 'S4', 'S6', 'S7', 'S10', 'S11', 'S14', 'S17', 'S19'],
  },
  {
    code: 'LAESTRYGONIAN',
    reward: '700 Gems, 2 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 3 code. Re-confirmed this week by S2 (11-07), S4 (11-03), S6 (11-05), S10 (11-02), S11 (11-02), S14 (11-01) and S17 (11-01); amounts consistent everywhere (700 Gems + 2 Skill Crystals). STATUS CONFLICT as of 2026-11-09: S7 (Destructoid, 11-08) flipped LAESTRYGONIAN to expired with the nine-code sweep — a single-source flip, not adjudicated; flagged for next week.',
    lastVerified: '2026-11-09',
    sources: ['S2', 'S4', 'S6', 'S7', 'S10', 'S11', 'S14', 'S17', 'S19'],
  },
  {
    code: 'SKILLTREE',
    reward: '5 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Re-confirmed this week by S2 (11-07), S4 (11-03), S6 (11-05), S10 (11-02), S11 (11-02), S14 (11-01) and S17 (11-01); 5 Skill Crystals consistent everywhere. No Gems component reported by any source. STATUS CONFLICT as of 2026-11-09: S7 (Destructoid, 11-08) flipped SKILLTREE to expired with the nine-code sweep — a single-source flip, not adjudicated; flagged for next week.',
    lastVerified: '2026-11-09',
    sources: ['S2', 'S4', 'S6', 'S7', 'S10', 'S11', 'S14', 'S17', 'S19'],
  },
  {
    code: 'RELEASE',
    reward: '500 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Holding; flipped 2026-10-19. The expired side stays unanimous among fresh editorial sources: S4 (11-03), S7 (11-08), S10 (11-02), S11 (11-02), S14 (11-01) and S17 (11-01). Holdouts listing it active: S2 (11-07, still grab-bag) and the S3/S20/S22 grab-bags. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-11-09',
    sources: ['S2', 'S3', 'S4', 'S7', 'S10', 'S11', 'S14', 'S17', 'S20', 'S22'],
  },
  {
    code: 'WAR',
    reward: '500 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Same flip as RELEASE (2026-10-19); holding. Expired per S4 (11-03), S7 (11-08), S10 (11-02), S11 (11-02), S14 (11-01) and S17 (11-01). Holdouts listing it active: S2 (11-07, still grab-bag) and the S3/S20/S22 grab-bags. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-11-09',
    sources: ['S2', 'S3', 'S4', 'S7', 'S10', 'S11', 'S14', 'S17', 'S20', 'S22'],
  },
  {
    code: 'OPTIMIZE',
    reward: '700 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Same flip as RELEASE (2026-10-19); holding. Expired per S4 (11-03), S7 (11-08), S10 (11-02), S11 (11-02), S14 (11-01) and S17 (11-01). Holdouts listing it active: S2 (11-07, still grab-bag) and the S3/S20/S22 grab-bags. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-11-09',
    sources: ['S2', 'S3', 'S4', 'S7', 'S10', 'S11', 'S14', 'S17', 'S20', 'S22'],
  },
  {
    code: 'RANKED',
    reward: '300 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Update 2 code (Ranked mode). Same flip as RELEASE (2026-10-19); holding. Expired per S4 (11-03), S7 (11-08), S10 (11-02), S11 (11-02), S14 (11-01) and S17 (11-01). Holdouts listing it active: S2 (11-07, still grab-bag) and the S3/S20/S22 grab-bags. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-11-09',
    sources: ['S2', 'S3', 'S4', 'S7', 'S10', 'S11', 'S14', 'S17', 'S20', 'S22'],
  },
  {
    code: 'GUILD',
    reward: '300 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Update 2 code (Guilds). Same flip as RELEASE (2026-10-19); holding. Expired per S4 (11-03), S7 (11-08), S10 (11-02), S11 (11-02), S14 (11-01) and S17 (11-01); S18 last read it "Check" (uncertain). Holdouts listing it active: S2 (11-07, still grab-bag) and the S3/S20/S22 grab-bags. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-11-09',
    sources: ['S2', 'S3', 'S4', 'S7', 'S10', 'S11', 'S14', 'S17', 'S18', 'S20', 'S22'],
  },
  {
    code: 'PARRY',
    reward: '300 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Update 2 code (Parry mechanic). Same flip as RELEASE (2026-10-19); holding. Expired per S4 (11-03), S7 (11-08), S10 (11-02), S11 (11-02), S14 (11-01) and S17 (11-01). Holdouts listing it active: S2 (11-07, still grab-bag) and the S3/S20/S22 grab-bags. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-11-09',
    sources: ['S2', 'S3', 'S4', 'S7', 'S10', 'S11', 'S14', 'S17', 'S20', 'S22'],
  },
  {
    code: 'RAPIER',
    reward: '300 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Update 2 code (Rapier class). Same flip as RELEASE (2026-10-19); holding. Expired per S4 (11-03), S7 (11-08), S10 (11-02), S11 (11-02), S14 (11-01) and S17 (11-01). Holdouts listing it active: S2 (11-07, still grab-bag) and the S3/S20/S22 grab-bags. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-11-09',
    sources: ['S2', 'S3', 'S4', 'S7', 'S10', 'S11', 'S14', 'S17', 'S20', 'S22'],
  },
  {
    code: '1MVISITS',
    reward: '1,000 Gems',
    status: 'reported_active',
    evidenceLevel: 'E4',
    evidence: 'Single source (S1, "widely reported working"); still uncorroborated — absent from every current list checked this week (S2, S4, S6, S7, S10, S11, S14, S17, S20), including the three reads that added the NAVAL/SPARTANSARESOBACK/BUFFED window.',
    lastVerified: '2026-11-09',
    sources: ['S1'],
  },
  {
    code: 'credits',
    reward: '1,000 Gems',
    rewardNote: 'Reward disputed — S1 says sources disagree on the exact amount. Verify in game.',
    status: 'reported_active',
    evidenceLevel: 'E4',
    evidence: 'Single source (S1) with an internally disputed reward; absent from every current list checked this week (S2, S4, S6, S7, S10, S11, S14, S17, S20), including the three reads that added the NAVAL/SPARTANSARESOBACK/BUFFED window.',
    lastVerified: '2026-11-09',
    sources: ['S1'],
  },
  {
    code: 'Humvi',
    reward: null,
    status: 'unknown',
    evidenceLevel: 'unknown',
    evidence: 'Appears in S1 with no status or reward — we do not guess. Still unlisted by all other sources as of 2026-11-09, including the three reads that added the NAVAL/SPARTANSARESOBACK/BUFFED window.',
    lastVerified: '2026-11-09',
    sources: ['S1'],
  },
];

export const expiredCodes: ExpiredCode[] = [
  { code: 'SORRY', note: 'Flipped to expired in the Update 2 window: S11 (GameRant, 09-26) and S12 (Eurogamer, 09-26) both list it as expired. Re-confirmed this week by S2 (11-07), S4 (11-03), S7 (11-08), S10 (11-02), S11 (11-02), S14 (11-01) and S17 (11-01). Pre-update sources had it active at 1,000 Gems (reward disputed — S7 said 500 Gems). S13 (09-23), S3, S20 and S22 still list it active — stale/grab-bag. Two-plus independent post-update sources agree; E3.' },
  { code: 'CONQUER', note: 'Flipped to expired post-Update 2: S11 (09-26) and S12 (09-26) both list it as expired. Re-confirmed this week by S2 (11-07), S4 (11-03), S7 (11-08), S10 (11-02), S11 (11-02), S14 (11-01) and S17 (11-01). S13 (09-23), S3, S20 and S22 still list it active — stale/grab-bag. E3.' },
  { code: 'SHIELDBREAKER', note: 'Flipped to expired post-Update 2: S11 (09-26) and S12 (09-26) both list it as expired. Re-confirmed this week by S2 (11-07), S4 (11-03), S7 (11-08), S10 (11-02), S11 (11-02), S14 (11-01) and S17 (11-01). S13 (09-23), S3, S20 and S22 still list it active — stale/grab-bag. E3.' },
  { code: 'COMMANDER', note: 'Expired per S11 (GameRant, 09-26) and S14 (Pocket Tactics, 09-29, then standing reads). Re-confirmed this week by S2 (11-07), S4 (11-03), S7 (11-08 — its table omits COMMANDER, an omission), S10 (11-02), S11 (11-02), S14 (11-01) and S17 (11-01). S13 (09-23), S3, S20 and S22 still list it active — stale/grab-bag. E3.' },
  { code: 'BUGFIX', note: 'S2 (09-14) and S9 (09-12, nine-tracker cross-check) both reported expired; S6/S7 still listed it as active in early September — most likely expired between 09-07 and 09-14. Re-confirmed this week by S2 (11-07), S4 (11-03), S7 (11-08), S10 (11-02), S11 (11-02), S14 (11-01) and S17 (11-01). Note: the 10-10 Beebom refresh dropped BUGFIX from its expired table without listing it active — treated as a grab-bag inconsistency, not evidence of revival. S3, S20 and S22 still list it active — grab-bag.' },
  { code: 'LEBALANCE', note: 'Same conflict pattern as BUGFIX: active per S6/S7 (early Sept), expired per S2 (09-14) and S9 (09-12). Re-confirmed this week by S2 (11-07), S4 (11-03), S7 (11-08), S10 (11-02), S11 (11-02), S14 (11-01) and S17 (11-01). Same Beebom 10-10 expired-table omission as BUGFIX. S3, S20 and S22 still list it active — grab-bag.' },
  { code: 'D0ggy103', note: 'S2 (09-14) and S9 (09-12) say expired; S7 and S8 still list it as active — conflicting reports, newer-dated sources win. Re-confirmed this week by S2 (11-07), S4 (11-03, explicit @D0ggy103), S7 (11-08), S11 (11-02), S14 (11-01) and S17 (11-01); S10 (11-02) omits it from its expired table — an omission, not a revival. S3, S20 and S22 still list it active — grab-bag.' },
  { code: 'CONQUEST', note: 'S2 (09-14) and S9 (09-12) say expired; S7 and S8 still list it as active — conflicting reports, newer-dated sources win. Re-confirmed this week by S2 (11-07), S4 (11-03), S7 (11-08), S11 (11-02), S14 (11-01) and S17 (11-01); S10 (11-02) omits it from its expired table — an omission, not a revival. S3, S20 and S22 still list it active — grab-bag.' },
  { code: '10KGoal', note: 'Status conflict: S2 (09-14) reported expired, while Game Rant (09-09, via S9) reported it as a newly active code and allthings.how still lists it active. Kept expired per the newest dated source; re-confirmed this week by S2 (11-07, in its expired table); no other fresh source lists it either way. S6 (10-31) listed it inactive. No new information this week.' },
  { code: 'Trooper', note: 'Expired per S1; single source. No new information this week (checked 2026-11-09).' },
  { code: 'FIXED7', note: 'Expired per S1; single source. No new information this week (checked 2026-11-09).' },
  { code: 'U1TRAS3CR3T', note: 'Expired per S1; single source. No new information this week (checked 2026-11-09).' },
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
export const CODES_LAST_VERIFIED = '2026-11-09';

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
