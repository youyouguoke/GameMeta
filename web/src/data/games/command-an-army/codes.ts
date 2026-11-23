/**
 * Command An Army — Codes Reference Data（V1.1 Validation Release）
 *
 * 证据纪律（Release §10-12, §34）：
 * - 绝不标 Working / 100% Active / Guaranteed——除非有对应证据。
 * - 状态只用四级：verified / corroborated / reported / unknown。
 * - 两个以上独立信源一致 → corroborated；单一信源 → reported；信源互相矛盾 → 冲突写在该条 code 上。
 * - GameMeta 无游戏内访问权限，verified 级暂不可达——这是事实，不是偷懒。
 *
 * 多源矩阵（2026-11-23 联网复核，GUNPOWDER/SIEGE「Siege Update」窗口第二周）：
 * S1 commandanarmy.me —— farming guide 新读数 11-03：grab-bag 复活九月旧码；并明确将 1MVISITS/credits/Humvi/FIXED7/U1TRAS3CR3T/Trooper 标为 "expired and not worth typing"——唯一源自身翻转 → 1MVISITS/credits 随之翻 reported_expired
 * S2 Beebom —— 维持 11-14 版，无变化（GUNPOWDER/SIEGE NEW；下方仍全 grab-bag；expired 仍 9）
 * S3 TryHardGuides —— 重定版 [Gunpowder] 版（11-23 读）：active 首列 GUNPOWDER(NEW)/SIEGE(NEW)，仍全 grab-bag（NAVAL 三码起全列 active）——存在性交叉核对
 * S4 GamesRadar+ —— 本周重定版（11-23 读）：GUNPOWDER/SIEGE new!、NAVAL 三码、HALLOWEEN、ROME、CLASSES、COSMETIC 2,500 全 active
 * S5 games.gg —— 仍 10-12 版 served，stale
 * S6 ProGameGuides —— 11-19 刷新回归（上周索引回落 October 版本周恢复）：active 仅剩 GUNPOWDER+SIEGE；inactive 扩至 28（NAVAL 三码、HALLOWEEN/ROME、October 批、争议七码、旧码全部扫入）——第二个独立 owner 加入 Destructoid 式大扫
 * S7 Destructoid —— November 2026 版（11-23 读）：维持 GUNPOWDER active (New) / 28 码 expired 大扫（含 SIEGE 之外全部）
 * S8 commandanarmygame.wiki | S9 commandanarmydb.codes.wiki（均 stale）
 * S10 Radio Times —— 维持 11-10 版，无变化
 * S11 GameRant —— 维持 11-02 版，无变化
 * S12 Eurogamer —— 索引回升 November 2026 版（"as of 3rd November 2026"，11-23 读）：10 working（HALLOWEEN 印作 "HALLOWEENS"——疑该源 typo，金额一致；COSMETIC 2,500；无 NAVAL 三码/GUNPOWDER/SIEGE，pre-Naval 读数）；GUILDFIX 转 expired；expired 11 含争议七码
 * S13 command-an-army.com（stale）
 * S14 Pocket Tactics —— 11-20 刷新（"We added two new Command an Army codes"=GUNPOWDER/SIEGE new!，并 "made sure the other codes still work"）：15 active（NAVAL 三码、HALLOWEEN、ROME、CLASSES、COSMETIC 仍 5k、SATURDAY、OCTOBER3、UPDATE3、MONGOLS、LAESTRYGONIAN、SKILLTREE）；GUILDFIX 仍 expired；expired 16（含争议七码、COMMANDER、D0ggy103、LEBALANCE、CONQUEST、BUGFIX）
 * S15/S16 YouTube 创作者视频（维持前读）
 * S17 PCGamesN —— 维持 11-13 版，无变化（GUILDFIX 仍 expired；COSMETIC 仍双表除名）
 * S18 Roblox Den —— 11-19 复抓（"last checked 11/19"）：GUNPOWDER/SIEGE Active (New)；MONGOLS/LAESTRYGONIAN/OCTOBER3 标 Check（不确定）；CLASSES/GUILDFIX/GUILD/RANKED/PARRY/RAPIER/COMMANDER Expired；表头 14 active / 17 expired
 * S19 commandanarmy.cc —— 11-10 更新复抓：大翻转——working 五码 = NAVAL 三码 + HALLOWEEN + ROME；October/Update-3 批（CLASSES/COSMETIC/MONGOLS/LAESTRYGONIAN/UPDATE3/SKILLTREE/SATURDAY/OCTOBER3）全部转 expired（逐码标注引 ProGameGuides 11-08 + Destructoid 11-09）；GUILDFIX 亦 expired
 * S20 RoCodes —— 维持 11-03 读数
 * S21 commandanarmydb.wiki —— 仍 10-19 版（"Last checked Oct 19"），stale
 * S22 Insider Gaming —— 维持 11-07 grab-bag 版
 * S23 CenarioMT —— 未复抓，维持 11-07 读数
 * S24 YouTube 社区视频（Siege Update 窗口，维持前读）
 * S25 MrGuider —— 本周新浮现源，11-14 更新：24 码全 grab-bag（争议七码全部印 active），expired 表 N/A——登记为 holdout 源，存在性核对之外不采纳
 * S26 UrGameTips —— 本周新浮现源，11-15 更新：收 GUNPOWDER/SIEGE；16 working 含 @D0ggy103（与全部编辑源冲突）；expired 仅 COMMANDER/SHIELDBREAKER——登记为 holdout 源
 * S27 commandanarmy.blog —— 本周新浮现证据策展聚合（读数区间 10-19~11-01，pre-Naval，现 stale）：当时 confirmed 11 码含 GUILDFIX 5k——记录其存在，现窗口不采纳
 * 本周结论：
 * 无新码——GUNPOWDER/SIEGE 第二周，金额继续 unanimous（六家以上独立源逐字一致）；
 * GUILDFIX 僵局第六周破局：新鲜读数 expired 方 = S6(11-19)/S7/S12(11-03)/S14(11-20)/S17(11-13)/S19(11-10) 共 6，active 方 = S2(11-14)/S4(本周)/S10(11-10)/S25(11-14) 共 4——按新鲜多数惯例翻 reported_expired，仍逐条记录争议；
 * S6(11-19) 加入 S7 大扫：NAVAL 三码/HALLOWEEN/ROME/October 批的 expired 方首次成为两个独立 owner——但 active 方仍占新鲜多数（NAVAL 三码 7v2、HALLOWEEN/ROME 8v2、October 批 5v4），全部维持 reported_active，逐条记录；
 * 争议七码维持 reported_expired：expired 方新增 S6(11-19)/S12(11-03)/S19(11-10)；holdout 仍 S2/S3/S25/S26/S20/S22 grab-bag；
 * 1MVISITS/credits：唯一源 S1 自身 11-03 转 expired → 两条均由 reported_active 翻 reported_expired（仍 E4 单源）；Humvi 仍 unknown（S1 亦标 expired，但无 status/奖励信息，不猜）；
 * COSMETIC 金额冲突延续第七周：5,000 方 = S2(11-14)/S14(11-20 仍印 5k)；2,500 方 = S4(本周)/S6(11-19)/S7/S10/S12/S19——不裁决，rewardNote 更新；
 * D0ggy103 新冲突：S26(11-15) 将其列入 working——记录为 holdout 冲突；
 * PATCH（姊妹数据 halloween/escapes.ts）：Patch 1.3.0 官方宣布延期——开发者 11-19 声明 UE 5.8 升级引发 critical crash，无新日期；最新已上线补丁仍为 1.2.0 Tower Farm Terror（10-27）。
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
  S1: 'commandanarmy.me — independent fan guide; fresh read 2026-11-03 on its gems-farming guide: revives the September codes as a grab-bag, but explicitly marks 1MVISITS, credits, Humvi, FIXED7, U1TRAS3CR3T and Trooper "expired and not worth typing" — the sole source for those entries self-flipped them to expired',
  S2: 'Beebom codes list — refreshed 2026-11-14: adds GUNPOWDER (3,500 Gems + 15 Skill Crystals, NEW) and SIEGE (3,000 Gems + 12 Skill Crystals, NEW); below the new two it is still a full grab-bag (every older code listed active incl RANKED/GUILD/etc., NAVAL trio New tags dropped); expired table still 9 (SHIELDBREAKER/CONQUER/COMMANDER/SORRY/BUGFIX/LEBALANCE/10KGoal/D0ggy103/CONQUEST)',
  S3: 'Try Hard Guides — re-dated November 2026 [Gunpowder] edition (read 2026-11-23): active list leads with GUNPOWDER (NEW) and SIEGE (NEW), then the full grab-bag including the NAVAL trio onward — existence cross-checks only',
  S4: 'GamesRadar+ — re-dated this week (read 2026-11-23): active includes GUNPOWDER/SIEGE (both new!), the NAVAL trio, HALLOWEEN, ROME, CLASSES and COSMETIC at 2,500 — still carrying the whole October batch active',
  S5: 'games.gg — October 2026 version (working list dated 2026-10-12, not re-dated this week): 7 working (COSMETIC 2,500 marked newest; CLASSES not yet listed); 17 expired including GUILDFIX and the contested seven',
  S6: 'Pro Game Guides — REFRESHED 2026-11-19 (back from its October index fallback): active list is ONLY GUNPOWDER (3.5k Gems + 15 Skill Crystals, NEW) and SIEGE (3k Gems + 12 Skill Crystals, NEW); inactive table expanded to 28 — the NAVAL trio, HALLOWEEN, ROME, the whole October batch, the contested seven and every older code swept in — the SECOND independent owner (after S7) to report this mass-expiry flip',
  S7: 'Destructoid — November 2026 edition (read 2026-11-23, same shape as the 11-14 refresh): active is ONLY GUNPOWDER (3.5k Gems + 15 Skill Crystals, New) and SIEGE; expired table holds 28 codes — the NAVAL trio, HALLOWEEN, ROME, the October batch, the contested seven and every previously expired code (10KGoal still absent)',
  S8: 'commandanarmygame.wiki — fan wiki, September 2026 (stale)',
  S9: 'commandanarmycodes.wiki — cross-checks nine trackers, last checked 2026-09-12 (stale)',
  S10: 'Radio Times — republished 2026-11-10 (standing this week): adds the NAVAL trio (all NEW!); 14 active (HALLOWEEN, ROME, COSMETIC 2.5k, CLASSES, GUILDFIX 5k active, LAESTRYGONIAN, UPDATE3, MONGOLS, SKILLTREE, OCTOBER3, SATURDAY); no GUNPOWDER/SIEGE yet; expired 11 (RANKED/GUILD/PARRY/RAPIER/OPTIMIZE/WAR/RELEASE/SORRY/CONQUER/SHIELDBREAKER/COMMANDER)',
  S11: 'GameRant — refreshed 2026-11-02 ("Two new Command An Army codes have just been released" — HALLOWEEN + ROME): active list includes CLASSES onward; expired lists GUILDFIX (5k Gems + 10 Skill Crystals) plus the contested seven and every older code',
  S12: 'Eurogamer — November 2026 edition now served in search indexes again (read 2026-11-23, list dated "as of 3rd November 2026"): 10 working — prints HALLOWEEN as "HALLOWEENS" (treated as that source own typo; amount matches at 2,500 Gems + 50 Souls), ROME 3,000, CLASSES 2,500 + 10 SC, COSMETIC 2,500, LAESTRYGONIAN, UPDATE3, MONGOLS, SKILLTREE, OCTOBER3, SATURDAY; GUILDFIX moved to expired; expired 11 including the contested seven; no NAVAL trio / GUNPOWDER / SIEGE (a pre-Naval read)',
  S13: 'command-an-army.com — updated 2026-09-23; still lists SORRY/CONQUER/SHIELDBREAKER/COMMANDER as active — treated as stale on conflict',
  S14: 'Pocket Tactics — refreshed 2026-11-20 ("We added two new Command an Army codes" = GUNPOWDER + SIEGE, new!, and "made sure the other codes still work"): 15 active including the NAVAL trio, HALLOWEEN, ROME, CLASSES, COSMETIC still at 5k, SATURDAY, OCTOBER3, UPDATE3, MONGOLS, LAESTRYGONIAN, SKILLTREE; GUILDFIX still expired; expired 16 including the contested seven, COMMANDER, D0ggy103, LEBALANCE, CONQUEST, BUGFIX',
  S15: 'YouTube creator videos, early October 2026 (community source) — mention MONGOLS/UPDATE3/LAESTRYGONIAN/SKILLTREE code existence; no reward amounts given',
  S16: 'YouTube creator videos, week of 2026-10-12 (community source) — GUILDFIX 5,000 Gems + 10 Skill Crystals; SKILLTREE 5 Skill Crystals; an Archer-class update-window video appeared ~2026-10-17; a November update-codes video appeared 2026-11-07 covering the NAVAL/SPARTANSARESOBACK/BUFFED window',
  S17: 'PCGamesN — same Network N owner as S14 (counts once for independence); refreshed 2026-11-13 (standing this week): 12 active (NAVAL trio, HALLOWEEN 2.5k + 50 souls, ROME 3k, CLASSES, SKILLTREE, MONGOLS, UPDATE3, LAESTRYGONIAN, SATURDAY, OCTOBER3) — COSMETIC still dropped from BOTH tables (omission, not a flip), GUILDFIX still expired; no GUNPOWDER/SIEGE yet; expired 16 incl GUILDFIX, RELEASE, WAR, OPTIMIZE, RAPIER, PARRY, GUILD, RANKED, SORRY, SHIELDBREAKER, CONQUER, COMMANDER, BUGFIX, LEBALANCE, CONQUEST, D0ggy103',
  S18: 'Roblox Den — re-fetched 2026-11-19 (page header "last checked 11/19/2026", 14 active / 17 expired): GUNPOWDER and SIEGE Active (New); MONGOLS, LAESTRYGONIAN and OCTOBER3 marked "Check" (uncertain); CLASSES, GUILDFIX, GUILD, RANKED, PARRY, RAPIER and COMMANDER marked Expired — a mixed read leaning toward the S6/S7 sweep for the older batch',
  S19: 'commandanarmy.cc — refreshed 2026-11-10 (re-fetched this week): FLIPPED — working list is now only five codes (NAVAL trio + HALLOWEEN + ROME); the October/Update-3 batch (CLASSES, COSMETIC, MONGOLS, LAESTRYGONIAN, UPDATE3, SKILLTREE, SATURDAY, OCTOBER3) moved to expired, each citing ProGameGuides (11-08) + Destructoid (11-09); GUILDFIX also expired',
  S20: 'RoCodes — aggregator, checked 2026-11-03: still a 25-code grab-bag (every old code "active"), does NOT yet list NAVAL/SPARTANSARESOBACK/BUFFED — existence cross-checks only',
  S21: 'commandanarmydb.wiki — aggregator, still serving its "Last checked Oct 19, 2026" edition (read 2026-11-23): 9 active (October pool, GUILDFIX 5k active per its matrix) — stale for the current window',
  S22: 'Insider Gaming — new source surfaced last week (~2026-11-07): pure grab-bag (SORRY/CONQUER/OPTIMIZE/SHIELDBREAKER/WAR/RELEASE listed active, expired table empty) — registered as a holdout-style source, existence cross-checks only',
  S23: 'CenarioMT (Brazilian gaming site) — surfaced 2026-11-07, not re-fetched this week: corroborates NAVAL/SPARTANSARESOBACK/BUFFED as the November new codes; prints SPARTANSARESOBACK 2,500 Gems + 10 Skill Crystals and BUFFED 2,500 Gems + 6 Skill Crystals',
  S24: 'YouTube community videos, Siege Update window ~2026-11-14 (community source, E4): "GUNPOWDER — ALL NEW SIEGE UPDATE CODES" and a shorts clip "2 NEW Codes in Command an Army! … siege — 3000 Gems & 12 Skill Crystals" — corroborate the Siege Update window theme and the SIEGE amount',
  S25: 'MrGuider — new source surfaced this week, updated 2026-11-14: a 24-code full grab-bag (every code from GUNPOWDER down through the contested seven listed "working"; GUILDFIX 5k included), expired table N/A — registered as a holdout source, existence cross-checks only',
  S26: 'UrGameTips — new source surfaced this week, updated 2026-11-15: added GUNPOWDER/SIEGE; 16 working codes including @D0ggy103 (in conflict with every editorial source, which lists it expired); expired table only COMMANDER + SHIELDBREAKER — registered as a holdout source',
  S27: 'commandanarmy.blog — new evidence-curated aggregator surfaced this week: builds a per-code source matrix from dated trackers read 2026-10-19 to 2026-11-01 (11 confirmed active incl GUILDFIX 5k, 15 retired); its read window predates the Naval and Siege windows, so it is stale for the current pool — registered for its methodology, not its current values',
} as const;

export const codes: ArmyCode[] = [
  {
    code: 'GUNPOWDER',
    reward: '3,500 Gems, 15 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Second week, no change in amounts. Now carried by six-plus independent owners with identical figures: S2 (Beebom, 11-14, NEW), S3 (TryHardGuides, November [Gunpowder] edition), S4 (GamesRadar+, re-dated this week, new!), S6 (ProGameGuides, 11-19, NEW — its active list is only GUNPOWDER + SIEGE), S7 (Destructoid, November 2026, New), S14 (Pocket Tactics, 11-20, new!), plus holdout grabs S18 (Roblox Den, 11-19, Active New), S25 (11-14) and S26 (11-15). Every print agrees on 3,500 Gems + 15 Skill Crystals. The Siege Update theme stays context, not confirmed patch content.',
    lastVerified: '2026-11-23',
    sources: ['S2', 'S3', 'S4', 'S6', 'S7', 'S14', 'S18', 'S25', 'S26'],
  },
  {
    code: 'SIEGE',
    reward: '3,000 Gems, 12 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Second week, same window as GUNPOWDER. Same six-plus independent owners agree on the exact bundle — S2 (11-14, NEW), S3 (November [Gunpowder] edition), S4 (re-dated this week, new!), S6 (11-19, NEW), S7 (November 2026, New), S14 (11-20, new!) — all printing 3,000 Gems + 12 Skill Crystals; the S24 YouTube shorts clip from the window independently prints "siege — 3000 Gems & 12 Skill Crystals" (community source, E4). Same theme caveat as GUNPOWDER: context, not confirmed patch content.',
    lastVerified: '2026-11-23',
    sources: ['S2', 'S3', 'S4', 'S6', 'S7', 'S14', 'S18', 'S24', 'S25', 'S26'],
  },
  {
    code: 'NAVAL',
    reward: '2,500 Gems, 10 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Third week. Fresh active reads now seven: S2 (11-14), S3 (November [Gunpowder] edition), S4 (re-dated this week), S14 (11-20 — the freshest read, "made sure the other codes still work"), S19 (11-10), S25 (11-14) and S26 (11-15); amounts unchanged at 2,500 Gems + 10 Skill Crystals. STATUS CONFLICT as of 2026-11-23: the expired side gained a second independent owner — S6 (ProGameGuides, 11-19) joined S7 (Destructoid) in sweeping NAVAL into a 28-code inactive table — but the fresh split stands at 7 active vs 2 expired. Not adjudicated; maintained reported_active on the fresh-read majority; flagged again.',
    lastVerified: '2026-11-23',
    sources: ['S2', 'S3', 'S4', 'S6', 'S7', 'S14', 'S19', 'S25', 'S26'],
  },
  {
    code: 'SPARTANSARESOBACK',
    reward: '2,500 Gems, 10 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Third week, same window as NAVAL. Same seven fresh active reads — S2 (11-14), S3 (November [Gunpowder] edition), S4 (re-dated this week), S14 (11-20), S19 (11-10), S25 (11-14) and S26 (11-15) — amounts unchanged. STATUS CONFLICT as of 2026-11-23: S6 (ProGameGuides, 11-19) joined S7 (Destructoid) on the expired side (7 vs 2 fresh). Not adjudicated; maintained reported_active on the fresh-read majority; flagged again.',
    lastVerified: '2026-11-23',
    sources: ['S2', 'S3', 'S4', 'S6', 'S7', 'S14', 'S19', 'S25', 'S26'],
  },
  {
    code: 'BUFFED',
    reward: '2,500 Gems, 6 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Third week, same window as NAVAL and SPARTANSARESOBACK. Same seven fresh active reads — S2 (11-14), S3 (November [Gunpowder] edition), S4 (re-dated this week), S14 (11-20), S19 (11-10), S25 (11-14) and S26 (11-15) — amounts unchanged at 2,500 Gems + 6 Skill Crystals. STATUS CONFLICT as of 2026-11-23: S6 (ProGameGuides, 11-19) joined S7 (Destructoid) on the expired side (7 vs 2 fresh). Not adjudicated; maintained reported_active on the fresh-read majority; flagged again.',
    lastVerified: '2026-11-23',
    sources: ['S2', 'S3', 'S4', 'S6', 'S7', 'S14', 'S19', 'S25', 'S26'],
  },
  {
    code: 'HALLOWEEN',
    reward: '2,500 Gems, 50 Souls',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Fourth week. Fresh active reads now eight: S2 (11-14), S3 (November [Gunpowder] edition), S4 (re-dated this week), S12 (Eurogamer November edition, list dated 11-03 — prints the code as "HALLOWEENS", treated as that source own typo since the amount matches), S14 (11-20), S19 (11-10), S25 (11-14) and S26 (11-15); reward wording holds at 2,500 Gems + 50 Souls. STATUS CONFLICT as of 2026-11-23: S6 (ProGameGuides, 11-19) joined S7 (Destructoid) on the expired side (8 vs 2 fresh). Not adjudicated; maintained reported_active; flagged again.',
    lastVerified: '2026-11-23',
    sources: ['S2', 'S3', 'S4', 'S6', 'S7', 'S12', 'S14', 'S19', 'S25', 'S26'],
  },
  {
    code: 'ROME',
    reward: '3,000 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Fourth week, same window as HALLOWEEN. Same eight fresh active reads agree on 3,000 Gems — S2 (11-14), S3 (November [Gunpowder] edition), S4 (re-dated this week), S12 (11-03), S14 (11-20), S19 (11-10), S25 (11-14) and S26 (11-15). STATUS CONFLICT as of 2026-11-23: S6 (ProGameGuides, 11-19) joined S7 (Destructoid) on the expired side (8 vs 2 fresh). Not adjudicated; maintained reported_active. The Rome theme remains context, not confirmed patch content.',
    lastVerified: '2026-11-23',
    sources: ['S2', 'S3', 'S4', 'S6', 'S7', 'S12', 'S14', 'S19', 'S25', 'S26'],
  },
  {
    code: 'CLASSES',
    reward: '2,500 Gems, 10 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Sixth week. Fresh active reads: S2 (11-14), S3 (November [Gunpowder] edition), S4 (re-dated this week), S10 (11-10) and S14 (11-20) — amounts still 2,500 Gems + 10 Skill Crystals, alongside the standing S19-era corroboration. STATUS CONFLICT escalated as of 2026-11-23: the expired side is now multi-owner — S6 (ProGameGuides, 11-19), S7 (Destructoid) and S12 (Eurogamer, 11-03), with S19 (11-10) also flipping it expired citing S6/S7 — 5 fresh active vs 4 fresh expired. S18 (Roblox Den, 11-19) also marks it Expired. Not adjudicated; maintained reported_active on the narrow fresh-read majority; flagged again.',
    lastVerified: '2026-11-23',
    sources: ['S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S18', 'S19'],
  },
  {
    code: 'COSMETIC',
    reward: '5,000 Gems, 10 Skill Crystals',
    rewardNote: 'Reward amount in conflict — the 5,000-Gems side is now a clear minority: S2 (Beebom, 11-14) and S14 (Pocket Tactics, 11-20) still print 5,000 Gems + 10 Skill Crystals. The 2,500-Gems side holds six fresh reads: S4 (GamesRadar+, re-dated this week), S6 (ProGameGuides, 11-19 — printing 2,500 while sweeping the code to expired), S7 (Destructoid), S10 (Radio Times, 11-10), S12 (Eurogamer, 11-03) and S19 (commandanarmy.cc, 11-10), alongside the standing S3, S5, S11 reads. S17 (PCGamesN, 11-13) still drops COSMETIC from BOTH tables — an omission, not a flip. The 10 Skill Crystals part agrees everywhere except the S11 currency wording. Kept at the originally reported 5,000 in the reward field; not adjudicated.',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Seventh week. Existence and active status corroborated again by S2 (11-14), S3 (November [Gunpowder] edition), S4 (re-dated this week), S10 (11-10) and S14 (11-20); S17 (11-13) still omits the code from both tables. Amount remains contested (see rewardNote). STATUS CONFLICT as of 2026-11-23: S6 (ProGameGuides, 11-19) joined S7 (Destructoid) on the expired side — 5 fresh active vs 2 fresh expired on status. Not adjudicated; maintained reported_active; flagged again.',
    lastVerified: '2026-11-23',
    sources: ['S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S10', 'S11', 'S12', 'S14', 'S17', 'S19'],
  },
  {
    code: 'GUILDFIX',
    reward: '5,000 Gems, 10 Skill Crystals',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'STATUS CONTESTED — deadlock breaks this week and the entry flips to reported_expired under the fresh-read-majority convention. Expired side now SIX fresh reads: S6 (ProGameGuides, 11-19, back with its 28-code inactive table), S7 (Destructoid, November 2026), S12 (Eurogamer, 11-03), S14 (Pocket Tactics, 11-20), S17 (PCGamesN, 11-13) and S19 (commandanarmy.cc, 11-10); S18 (Roblox Den, 11-19) also marks it Expired. Active side: S2 (Beebom, 11-14), S4 (GamesRadar+, re-dated this week), S10 (Radio Times, 11-10) and S25 (MrGuider, 11-14). Six weeks of 3v2/4v3 stalemate end at 6 vs 4 toward expired (plus S18 leaning expired). Still a documented conflict — flagged again for next week; a flip back would need the active side to regain the fresh majority.',
    lastVerified: '2026-11-23',
    sources: ['S2', 'S4', 'S6', 'S7', 'S10', 'S11', 'S12', 'S14', 'S17', 'S18', 'S19', 'S25'],
  },
  {
    code: 'SATURDAY',
    reward: '1,000 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 3-window code. Fresh active reads: S2 (11-14), S3 (November [Gunpowder] edition), S4 (re-dated this week), S10 (11-10) and S14 (11-20); amount 1,000 Gems consistent. STATUS CONFLICT escalated as of 2026-11-23: the expired side is now multi-owner — S6 (ProGameGuides, 11-19), S7 (Destructoid), S12 (Eurogamer, 11-03) and S19 (11-10, citing S6/S7) — 5 vs 4 fresh. S18 (Roblox Den, 11-19) marks it "Check" (uncertain). Not adjudicated; maintained reported_active on the narrow majority; flagged again.',
    lastVerified: '2026-11-23',
    sources: ['S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S18', 'S19'],
  },
  {
    code: 'OCTOBER3',
    reward: '1,000 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 3-window code. Fresh active reads: S2 (11-14), S3 (November [Gunpowder] edition), S4 (re-dated this week), S10 (11-10) and S14 (11-20); amount 1,000 Gems consistent. STATUS CONFLICT escalated as of 2026-11-23: expired side now multi-owner — S6 (11-19), S7, S12 (11-03) and S19 (11-10) — 5 vs 4 fresh. S18 (Roblox Den, 11-19) marks it "Check" (uncertain). Not adjudicated; maintained reported_active on the narrow majority; flagged again.',
    lastVerified: '2026-11-23',
    sources: ['S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S18', 'S19'],
  },
  {
    code: 'UPDATE3',
    reward: '700 Gems, 2 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 3 code. Fresh active reads: S2 (11-14), S3 (November [Gunpowder] edition), S4 (re-dated this week), S10 (11-10) and S14 (11-20); amounts consistent everywhere (700 Gems + 2 Skill Crystals). STATUS CONFLICT escalated as of 2026-11-23: expired side now multi-owner — S6 (11-19), S7, S12 (11-03) and S19 (11-10) — 5 vs 4 fresh. S18 (Roblox Den, 11-19) marks it "Check" (uncertain). Not adjudicated; maintained reported_active on the narrow majority; flagged again.',
    lastVerified: '2026-11-23',
    sources: ['S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S18', 'S19'],
  },
  {
    code: 'MONGOLS',
    reward: '1,000 Gems, 2 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 3 code (Mongol update). Fresh active reads: S2 (11-14), S3 (November [Gunpowder] edition), S4 (re-dated this week), S10 (11-10) and S14 (11-20); amounts consistent everywhere (1,000 Gems + 2 Skill Crystals). STATUS CONFLICT escalated as of 2026-11-23: expired side now multi-owner — S6 (11-19), S7, S12 (11-03) and S19 (11-10) — 5 vs 4 fresh. S18 (Roblox Den, 11-19) marks it "Check" (uncertain). Not adjudicated; maintained reported_active on the narrow majority; flagged again.',
    lastVerified: '2026-11-23',
    sources: ['S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S18', 'S19'],
  },
  {
    code: 'LAESTRYGONIAN',
    reward: '700 Gems, 2 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 3 code. Fresh active reads: S2 (11-14), S3 (November [Gunpowder] edition), S4 (re-dated this week), S10 (11-10) and S14 (11-20); amounts consistent everywhere (700 Gems + 2 Skill Crystals). STATUS CONFLICT escalated as of 2026-11-23: expired side now multi-owner — S6 (11-19), S7, S12 (11-03) and S19 (11-10) — 5 vs 4 fresh. S18 (Roblox Den, 11-19) marks it "Check" (uncertain). Not adjudicated; maintained reported_active on the narrow majority; flagged again.',
    lastVerified: '2026-11-23',
    sources: ['S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S18', 'S19'],
  },
  {
    code: 'SKILLTREE',
    reward: '5 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Fresh active reads: S2 (11-14), S3 (November [Gunpowder] edition), S4 (re-dated this week), S10 (11-10) and S14 (11-20); 5 Skill Crystals consistent everywhere, no Gems component reported by any source. STATUS CONFLICT escalated as of 2026-11-23: expired side now multi-owner — S6 (11-19), S7, S12 (11-03) and S19 (11-10) — 5 vs 4 fresh. Not adjudicated; maintained reported_active on the narrow majority; flagged again.',
    lastVerified: '2026-11-23',
    sources: ['S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S19'],
  },
  {
    code: 'RELEASE',
    reward: '500 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Holding; flipped 2026-10-19. The expired side stays unanimous among fresh editorial sources and gained reads: S4 (re-dated this week), S6 (ProGameGuides, 11-19), S7 (November 2026), S10 (11-10), S12 (Eurogamer, 11-03), S14 (11-20), S17 (11-13) and S19 (11-10). Holdouts listing it active: S2 (11-14, still grab-bag), S3 (November [Gunpowder] edition, still grab-bag), S25 (11-14, grab-bag), S26 (11-15, grab-bag) and the S20/S22 grab-bags. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-11-23',
    sources: ['S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S19', 'S20', 'S22', 'S25', 'S26'],
  },
  {
    code: 'WAR',
    reward: '500 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Same flip as RELEASE (2026-10-19); holding. Expired per S4 (re-dated this week), S6 (ProGameGuides, 11-19), S7 (November 2026), S10 (11-10), S12 (Eurogamer, 11-03), S14 (11-20), S17 (11-13) and S19 (11-10). Holdouts listing it active: S2 (11-14, still grab-bag), S3 (November [Gunpowder] edition, still grab-bag), S25 (11-14, grab-bag), S26 (11-15, grab-bag) and the S20/S22 grab-bags. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-11-23',
    sources: ['S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S19', 'S20', 'S22', 'S25', 'S26'],
  },
  {
    code: 'OPTIMIZE',
    reward: '700 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Same flip as RELEASE (2026-10-19); holding. Expired per S4 (re-dated this week), S6 (ProGameGuides, 11-19), S7 (November 2026), S10 (11-10), S12 (Eurogamer, 11-03), S14 (11-20), S17 (11-13) and S19 (11-10). Holdouts listing it active: S2 (11-14, still grab-bag), S3 (November [Gunpowder] edition, still grab-bag), S25 (11-14, grab-bag), S26 (11-15, grab-bag) and the S20/S22 grab-bags. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-11-23',
    sources: ['S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S19', 'S20', 'S22', 'S25', 'S26'],
  },
  {
    code: 'RANKED',
    reward: '300 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Update 2 code (Ranked mode). Same flip as RELEASE (2026-10-19); holding. Expired per S4 (re-dated this week), S6 (ProGameGuides, 11-19), S7 (November 2026), S10 (11-10), S12 (Eurogamer, 11-03), S14 (11-20), S17 (11-13) and S19 (11-10). Holdouts listing it active: S2 (11-14, still grab-bag), S3 (November [Gunpowder] edition, still grab-bag), S25 (11-14, grab-bag), S26 (11-15, grab-bag) and the S20/S22 grab-bags. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-11-23',
    sources: ['S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S19', 'S20', 'S22', 'S25', 'S26'],
  },
  {
    code: 'GUILD',
    reward: '300 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Update 2 code (Guilds). Same flip as RELEASE (2026-10-19); holding. Expired per S4 (re-dated this week), S6 (ProGameGuides, 11-19), S7 (November 2026), S10 (11-10), S12 (Eurogamer, 11-03), S14 (11-20), S17 (11-13) and S19 (11-10); S18 (Roblox Den, 11-19) also marks it Expired. Holdouts listing it active: S2 (11-14, still grab-bag), S3 (November [Gunpowder] edition, still grab-bag), S25 (11-14, grab-bag), S26 (11-15, grab-bag) and the S20/S22 grab-bags. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-11-23',
    sources: ['S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S20', 'S22', 'S25', 'S26'],
  },
  {
    code: 'PARRY',
    reward: '300 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Update 2 code (Parry mechanic). Same flip as RELEASE (2026-10-19); holding. Expired per S4 (re-dated this week), S6 (ProGameGuides, 11-19), S7 (November 2026), S10 (11-10), S12 (Eurogamer, 11-03), S14 (11-20), S17 (11-13) and S19 (11-10). Holdouts listing it active: S2 (11-14, still grab-bag), S3 (November [Gunpowder] edition, still grab-bag), S25 (11-14, grab-bag), S26 (11-15, grab-bag) and the S20/S22 grab-bags. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-11-23',
    sources: ['S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S19', 'S20', 'S22', 'S25', 'S26'],
  },
  {
    code: 'RAPIER',
    reward: '300 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Update 2 code (Rapier class). Same flip as RELEASE (2026-10-19); holding. Expired per S4 (re-dated this week), S6 (ProGameGuides, 11-19), S7 (November 2026), S10 (11-10), S12 (Eurogamer, 11-03), S14 (11-20), S17 (11-13) and S19 (11-10). Holdouts listing it active: S2 (11-14, still grab-bag), S3 (November [Gunpowder] edition, still grab-bag), S25 (11-14, grab-bag), S26 (11-15, grab-bag) and the S20/S22 grab-bags. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-11-23',
    sources: ['S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S19', 'S20', 'S22', 'S25', 'S26'],
  },
  {
    code: '1MVISITS',
    reward: '1,000 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E4',
    evidence: 'Single source throughout; the sole source self-flipped. S1 (commandanarmy.me) fresh 2026-11-03 read on its gems-farming guide now lists 1MVISITS among the codes "expired and not worth typing" — flipped from reported_active to reported_expired on that self-flip. Still single-source (E4); absent from every current editorial list (S2, S4, S6, S7, S14, S17).',
    lastVerified: '2026-11-23',
    sources: ['S1'],
  },
  {
    code: 'credits',
    reward: '1,000 Gems',
    rewardNote: 'Reward disputed — S1 says sources disagree on the exact amount. Verify in game.',
    status: 'reported_expired',
    evidenceLevel: 'E4',
    evidence: 'Single source throughout; the sole source self-flipped. S1 (commandanarmy.me) fresh 2026-11-03 read now lists credits among the codes "expired and not worth typing" — flipped from reported_active to reported_expired on that self-flip, reward dispute note retained. Still single-source (E4); absent from every current editorial list (S2, S4, S6, S7, S14, S17).',
    lastVerified: '2026-11-23',
    sources: ['S1'],
  },
  {
    code: 'Humvi',
    reward: null,
    status: 'unknown',
    evidenceLevel: 'unknown',
    evidence: 'Appears in S1 with no status or reward — we do not guess. The S1 fresh 2026-11-03 read also marks Humvi expired, but with no corroborating source and no reward or status detail anywhere, the entry stays unknown rather than guessed.',
    lastVerified: '2026-11-23',
    sources: ['S1'],
  },
];

export const expiredCodes: ExpiredCode[] = [
  { code: 'SORRY', note: 'Flipped to expired in the Update 2 window: S11 (GameRant, 09-26) and S12 (Eurogamer, 09-26) both list it as expired. Re-confirmed this week by S2 (11-14), S4 (re-dated this week), S6 (ProGameGuides, 11-19), S7 (November 2026), S10 (11-10), S12 (11-03), S14 (11-20) and S17 (11-13). Pre-update sources had it active at 1,000 Gems (reward disputed — S7 said 500 Gems). S13 (09-23), S3, S20, S22, S25 and S26 still list it active — stale/grab-bag. Two-plus independent post-update sources agree; E3.' },
  { code: 'CONQUER', note: 'Flipped to expired post-Update 2: S11 (09-26) and S12 (09-26) both list it as expired. Re-confirmed this week by S2 (11-14), S4 (re-dated this week), S6 (ProGameGuides, 11-19), S7 (November 2026), S10 (11-10), S12 (11-03), S14 (11-20) and S17 (11-13). S13 (09-23), S3, S20, S22, S25 and S26 still list it active — stale/grab-bag. E3.' },
  { code: 'SHIELDBREAKER', note: 'Flipped to expired post-Update 2: S11 (09-26) and S12 (09-26) both list it as expired. Re-confirmed this week by S2 (11-14), S4 (re-dated this week), S6 (ProGameGuides, 11-19), S7 (November 2026), S10 (11-10), S12 (11-03), S14 (11-20) and S17 (11-13); S26 (11-15) also lists it expired. S13 (09-23), S3, S20, S22 and S25 still list it active — stale/grab-bag. E3.' },
  { code: 'COMMANDER', note: 'Expired per S11 (GameRant, 09-26) and S14 (Pocket Tactics, 09-29, then standing reads). Re-confirmed this week by S4 (re-dated this week), S6 (ProGameGuides, 11-19), S7 (November 2026), S10 (11-10), S11 (11-02), S14 (11-20) and S17 (11-13); S18 (Roblox Den, 11-19) and S26 (11-15) also list it expired. S13 (09-23), S3, S20, S22 and S25 still list it active — stale/grab-bag. E3.' },
  { code: 'BUGFIX', note: 'S2 (09-14) and S9 (09-12, nine-tracker cross-check) both reported expired; S6/S7 still listed it as active in early September — most likely expired between 09-07 and 09-14. Re-confirmed this week by S2 (11-14), S4 (re-dated this week), S6 (ProGameGuides, 11-19), S7 (November 2026), S11 (11-02), S14 (11-20) and S17 (11-13). Note: the 10-10 Beebom refresh dropped BUGFIX from its expired table without listing it active — treated as a grab-bag inconsistency, not evidence of revival. S3, S20, S22 and S25 still list it active — grab-bag.' },
  { code: 'LEBALANCE', note: 'Same conflict pattern as BUGFIX: active per S6/S7 (early Sept), expired per S2 (09-14) and S9 (09-12). Re-confirmed this week by S2 (11-14), S4 (re-dated this week), S6 (ProGameGuides, 11-19), S7 (November 2026), S11 (11-02), S14 (11-20) and S17 (11-13). Same Beebom 10-10 expired-table omission as BUGFIX. S3, S20, S22 and S25 still list it active — grab-bag.' },
  { code: 'D0ggy103', note: 'S2 (09-14) and S9 (09-12) say expired; S7 and S8 still list it as active — conflicting reports, newer-dated sources win. Re-confirmed this week by S2 (11-14), S4 (re-dated this week, explicit @D0ggy103), S6 (ProGameGuides, 11-19), S7 (November 2026), S11 (11-02), S14 (11-20) and S17 (11-13); S10 (11-10) still omits it from its expired table — an omission, not a revival. NEW CONFLICT as of 2026-11-23: S26 (UrGameTips, 11-15) lists @D0ggy103 as WORKING — the only current source on the active side; recorded, not adopted. S3, S20, S22 and S25 also list it active — grab-bag.' },
  { code: 'CONQUEST', note: 'S2 (09-14) and S9 (09-12) say expired; S7 and S8 still list it as active — conflicting reports, newer-dated sources win. Re-confirmed this week by S2 (11-14), S4 (re-dated this week), S6 (ProGameGuides, 11-19), S7 (November 2026), S11 (11-02), S14 (11-20) and S17 (11-13); S10 (11-10) still omits it from its expired table — an omission, not a revival. S3, S20, S22 and S25 still list it active — grab-bag.' },
  { code: '10KGoal', note: 'Status conflict: S2 (09-14) reported expired, while Game Rant (09-09, via S9) reported it as a newly active code and allthings.how still lists it active. Kept expired per the newest dated source; re-confirmed this week by S2 (11-14, still in its expired table); no other fresh source lists it either way. No new information this week (checked 2026-11-23).' },
  { code: 'Trooper', note: 'Expired per S1; single source. S1 fresh 2026-11-03 read still marks it expired ("expired and not worth typing"). No new information this week (checked 2026-11-23).' },
  { code: 'FIXED7', note: 'Expired per S1; single source. S1 fresh 2026-11-03 read still marks it expired. No new information this week (checked 2026-11-23).' },
  { code: 'U1TRAS3CR3T', note: 'Expired per S1; single source. S1 fresh 2026-11-03 read still marks it expired. No new information this week (checked 2026-11-23).' },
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
export const CODES_LAST_VERIFIED = '2026-11-23';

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
