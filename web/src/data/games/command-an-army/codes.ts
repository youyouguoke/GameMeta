/**
 * Command An Army — Codes Reference Data（V1.1 Validation Release）
 *
 * 证据纪律（Release §10-12, §34）：
 * - 绝不标 Working / 100% Active / Guaranteed——除非有对应证据。
 * - 状态只用四级：verified / corroborated / reported / unknown。
 * - 两个以上独立信源一致 → corroborated；单一信源 → reported；信源互相矛盾 → 冲突写在该条 code 上。
 * - GameMeta 无游戏内访问权限，verified 级暂不可达——这是事实，不是偷懒。
 *
 * 多源矩阵（2026-11-30 联网复核，GUNPOWDER/SIEGE 第三周；圣诞活动 12-05~12-12 官方排期已出）：
 * S1 commandanarmy.me —— /codes 页 11-11 版：14 active（NAVAL 三码、HALLOWEEN 标 time-limited、ROME、CLASSES、COSMETIC 2,500「confirmed Oct 29」、GUILDFIX 5k 仍 active、October 批）；无 GUNPOWDER/SIEGE（页面早于 Siege 窗口）；九月池 15 码记为 10-19~10-26 退役
 * S2 Beebom —— 维持 11-14 版，无变化（GUNPOWDER/SIEGE NEW；全 grab-bag；expired 9）
 * S3 TryHardGuides —— 维持 [Gunpowder] 全 grab-bag（expired 表空）
 * S4 GamesRadar+ —— 11-16 版：GUNPOWDER/SIEGE new!、NAVAL 三码、HALLOWEEN、ROME、CLASSES、COSMETIC 2,500、GUILDFIX 5k 仍 active；expired 12
 * S5 games.gg —— codes URL 本周 404，维持 10-12 stale 读数
 * S6 ProGameGuides —— 维持 11-19 版（索引读）：active 仅 GUNPOWDER+SIEGE；inactive 28
 * S7 Destructoid —— 11-23 重定版（"We looked for new codes!"）：active 仍仅 GUNPOWDER/SIEGE；expired 28 大扫维持
 * S8 commandanarmygame.wiki —— 首页 11-30 读数 9 working（pre-Siege 形态），stale
 * S10 Radio Times —— 11-25 重发：新增 GUNPOWDER/SIEGE (NEW!)；16 active 含 GUILDFIX 5k 仍 active、COSMETIC 2.5k；expired 11 不变
 * S11 GameRant —— 未复抓，维持 11-02 版
 * S12 Eurogamer —— 维持 11-03 版（10 working 含 CLASSES/COSMETIC/October 批，HALLOWEENS typo；GUILDFIX 转 expired；expired 11 含争议七码）
 * S14 Pocket Tactics —— 11-20 版：15 active（COSMETIC 仍 5k）；expired 16 含 GUILDFIX
 * S17 PCGamesN —— 11-20 刷新：14 active 新增 GUNPOWDER/SIEGE (new!)，NAVAL 三码在列；COSMETIC 仍双表除名；expired 16 含 GUILDFIX
 * S18 Roblox Den —— 11-28 复抓：8 Active（GUNPOWDER/SIEGE/NAVAL 三码/HALLOWEEN/ROME/SATURDAY——SATURDAY 由 Check 升 Active）、6 Check（COSMETIC/SKILLTREE/UPDATE3/MONGOLS/LAESTRYGONIAN/OCTOBER3）、23 Expired（CLASSES/GUILDFIX/争议七码等）
 * S19 commandanarmy.cc —— 页面日期 11-19：形态不变（working 五码 = NAVAL 三码+HALLOWEEN+ROME；October 批/GUILDFIX expired）
 * S20 RoCodes —— 11-24 读：30 码全 grab-bag，holdout
 * S25 MrGuider —— 维持 11-14 grab-bag（COSMETIC 印 2,500），holdout
 * S26 UrGameTips —— 11-20 刷新：working 收缩至 3 码（@D0ggy103/GUNPOWDER/SIEGE）；expired 仅 COMMANDER/SHIELDBREAKER——D0ggy103 冲突仍在，holdout
 * S27 commandanarmy.blog —— 转新鲜（站点 11-29 更新；codes 页读数窗口 10-19~11-17）：16 confirmed（2+ dated trackers）含 GUNPOWDER/SIEGE（11-14 logged）、NAVAL 三码、GUILDFIX 5k（PCGamesN 为唯一 dissent）；15 retired、single-source 0；另记 SIEGE ENGINES 活动窗 11-14~11-21 已结束且无官方 code；CHRISTMAS EVENT 官方排期 12-05~12-12（11-27 API 复读自 11-28 顺延）
 * S28 bloxinformer.com（BloxInformer wiki，Codes Hunter 制作方）——本周新源（页面无日期，11-30 读）：Active 仅 GUNPOWDER/SIEGE (NEW)；Inactive 21 = NAVAL 三码/HALLOWEEN/ROME/CLASSES/COSMETIC 2.5k/GUILDFIX 5k/October 批/旧码——第三个独立 owner 加入 S6/S7 式大扫
 * 更正：S12(11-03) 实际将 CLASSES/COSMETIC/October 批列为 working（其 expired 11 仅含 GUILDFIX+争议七码+旧码）——上周 CLASSES/October 批逐条证据误将 S12 置 expired 侧，本周起更正归位。
 * 本周结论：
 * 无新码——GUNPOWDER/SIEGE 第三周，金额继续 unanimous；S10(11-25)/S17(11-20)/S27/S28 本周加入携带方；下一 code 窗口看 12-05 圣诞活动；
 * 无状态翻转——全部维持上周判定：
 * GUILDFIX 维持 reported_expired 第二周：expired 方 8（S6/S7/S12/S14/S17/S18/S19/S28），active 方 5（S1/S2/S4/S10/S27，另 S25 grab-bag）——S10(11-25) 与 S27（读数至 11-17）是 active 方最新读数，僵局未解，继续逐条记录；
 * NAVAL 三码/HALLOWEEN/ROME：active 方扩至 10~11（S1/S2/S3/S4/S10/S14/S17/S18/S19/S27，HALLOWEEN/ROME 另有 S12），expired 方 3（S6/S7/S28）——多数优势扩大，维持 reported_active；
 * CLASSES：9 active vs 5 expired（S12 归位 active 侧；S18/S28 在 expired 侧），维持 reported_active；
 * COSMETIC：status 8 active vs 4 expired（S18 Check），维持 reported_active；金额冲突第八周——5,000 方仅 S2(11-14)/S14(11-20)；2,500 方 S1/S4/S6/S7/S10/S12/S19/S25/S27/S28——不裁决，rewardNote 更新；
 * October 批六码：9 active vs 4 expired（SATURDAY 另获 S18 升 Active；其余五码 S18 Check），多数优势扩大，维持 reported_active；
 * 争议七码维持 reported_expired：expired 方 10 源；S26(11-20) 将其整体移出 working——holdout 阵营收缩至 S2/S3/S20/S22/S25 grab-bag；
 * D0ggy103：S26(11-20) 仍列 working（现为其 working 表首码）——holdout 冲突维持；
 * 1MVISITS/credits 维持 reported_expired（E4 单源，无新信息）；Humvi 维持 unknown；
 * PATCH（姊妹数据 halloween/escapes.ts）：官方新闻索引本周新见 hotfix 1.2.1(10-28)/1.2.2(10-29)/1.2.3(11-02)——最新已上线补丁为 1.2.3；1.3.0 仍处延期状态（开发者 11-19 声明 UE 5.8 升级 critical crash，无新日期；Community Update Nov 2026 仍为最新官方帖）。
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
  S1: 'commandanarmy.me — /codes page last updated 2026-11-11: 14 active (NAVAL trio, HALLOWEEN flagged time-limited, ROME, CLASSES, COSMETIC at 2,500 "confirmed Oct 29", GUILDFIX 5k still active, the October batch); no GUNPOWDER/SIEGE (page predates the Siege window); the September pool is recorded as retired between 10-19 and 10-26. The 11-03 farming-guide read still stands for 1MVISITS/credits/Humvi/Trooper/FIXED7/U1TRAS3CR3T (marked expired)',
  S2: 'Beebom codes list — refreshed 2026-11-14 (standing this week): GUNPOWDER (3,500 Gems + 15 Skill Crystals, NEW) and SIEGE (3,000 Gems + 12 Skill Crystals, NEW); below the new two it is still a full grab-bag (every older code listed active incl RANKED/GUILD/etc., NAVAL trio New tags dropped); expired table still 9 (SHIELDBREAKER/CONQUER/COMMANDER/SORRY/BUGFIX/LEBALANCE/10KGoal/D0ggy103/CONQUEST)',
  S3: 'Try Hard Guides — November 2026 [Gunpowder] edition (re-read 2026-11-30): active list leads with GUNPOWDER (NEW) and SIEGE (NEW), then the full grab-bag including the NAVAL trio onward and the contested seven; expired table empty — existence cross-checks only',
  S4: 'GamesRadar+ — last updated 2026-11-16: active includes GUNPOWDER/SIEGE (both new!), the NAVAL trio, HALLOWEEN, ROME, CLASSES, COSMETIC at 2,500 and GUILDFIX at 5,000, plus the whole October batch; expired 12 including the contested seven and @D0ggy103',
  S5: 'games.gg — codes URL returned 404 this week; last read remains the October 2026 version (working list dated 2026-10-12, stale): 7 working (COSMETIC 2,500 marked newest; CLASSES not yet listed); 17 expired including GUILDFIX and the contested seven',
  S6: 'Pro Game Guides — refreshed 2026-11-19 (standing this week, index read): active list is ONLY GUNPOWDER (3.5k Gems + 15 Skill Crystals, NEW) and SIEGE (3k Gems + 12 Skill Crystals, NEW); inactive table expanded to 28 — the NAVAL trio, HALLOWEEN, ROME, the whole October batch, the contested seven and every older code swept in',
  S7: 'Destructoid — updated 2026-11-23 ("We looked for new codes!"): active is ONLY GUNPOWDER (3.5k Gems + 15 Skill Crystals, New) and SIEGE; expired table holds 28 codes — the NAVAL trio, HALLOWEEN, ROME, the October batch, the contested seven and every previously expired code (10KGoal still absent)',
  S8: 'commandanarmygame.wiki — fan wiki; homepage read 2026-11-30 shows 9 working codes (a pre-Siege shape) — stale for the current window',
  S9: 'commandanarmycodes.wiki — cross-checks nine trackers, last checked 2026-09-12 (stale)',
  S10: 'Radio Times — republished 2026-11-25: NOW carries GUNPOWDER (3,500 Gems + 15 Skill Crystals, NEW!) and SIEGE (3,000 Gems + 12 Skill Crystals, NEW!); 16 active including the NAVAL trio, HALLOWEEN, ROME, COSMETIC 2.5k, CLASSES, GUILDFIX 5k still active, LAESTRYGONIAN, UPDATE3, MONGOLS, SKILLTREE, OCTOBER3, SATURDAY; expired 11 unchanged (RANKED/GUILD/PARRY/RAPIER/OPTIMIZE/WAR/RELEASE/SORRY/CONQUER/SHIELDBREAKER/COMMANDER)',
  S11: 'GameRant — refreshed 2026-11-02 (not re-fetched this week): active list includes CLASSES onward; expired lists GUILDFIX (5k Gems + 10 Skill Crystals) plus the contested seven and every older code',
  S12: 'Eurogamer — November 2026 edition, list dated "as of 3rd November 2026" (re-read 2026-11-30): 10 working — prints HALLOWEEN as "HALLOWEENS" (treated as that source own typo; amount matches at 2,500 Gems + 50 Souls), ROME 3,000, CLASSES 2,500 + 10 SC, COSMETIC 2,500, LAESTRYGONIAN, UPDATE3, MONGOLS, SKILLTREE, OCTOBER3, SATURDAY; GUILDFIX moved to expired; expired 11 including the contested seven; no NAVAL trio / GUNPOWDER / SIEGE (a pre-Naval read)',
  S13: 'command-an-army.com — updated 2026-09-23; still lists SORRY/CONQUER/SHIELDBREAKER/COMMANDER as active — treated as stale on conflict',
  S14: 'Pocket Tactics — updated 2026-11-20 ("We added two new Command an Army codes" = GUNPOWDER + SIEGE, new!, and "made sure the other codes still work"): 15 active including the NAVAL trio, HALLOWEEN, ROME, CLASSES, COSMETIC still at 5k, SATURDAY, OCTOBER3, UPDATE3, MONGOLS, LAESTRYGONIAN, SKILLTREE; GUILDFIX still expired; expired 16 including the contested seven, COMMANDER, D0ggy103, LEBALANCE, CONQUEST, BUGFIX',
  S15: 'YouTube creator videos, early October 2026 (community source) — mention MONGOLS/UPDATE3/LAESTRYGONIAN/SKILLTREE code existence; no reward amounts given',
  S16: 'YouTube creator videos, week of 2026-10-12 (community source) — GUILDFIX 5,000 Gems + 10 Skill Crystals; SKILLTREE 5 Skill Crystals; an Archer-class update-window video appeared ~2026-10-17; a November update-codes video appeared 2026-11-07 covering the NAVAL/SPARTANSARESOBACK/BUFFED window',
  S17: 'PCGamesN — same Network N owner as S14 (counts once for independence); updated 2026-11-20: 14 active — adds GUNPOWDER and SIEGE (both new!) and keeps the NAVAL trio, HALLOWEEN 2.5k + 50 souls, ROME 3k, CLASSES, SKILLTREE, MONGOLS, UPDATE3, LAESTRYGONIAN, SATURDAY, OCTOBER3 — COSMETIC still dropped from BOTH tables (omission, not a flip), GUILDFIX still expired; expired 16 incl GUILDFIX, RELEASE, WAR, OPTIMIZE, RAPIER, PARRY, GUILD, RANKED, SORRY, SHIELDBREAKER, CONQUER, COMMANDER, BUGFIX, LEBALANCE, CONQUEST, D0ggy103',
  S18: 'Roblox Den — re-fetched 2026-11-28 (page header "last checked 11/28/2026"): 8 Active (GUNPOWDER and SIEGE Active New, the NAVAL trio, HALLOWEEN, ROME and SATURDAY — SATURDAY upgraded from Check), 6 Check (COSMETIC, SKILLTREE, UPDATE3, MONGOLS, LAESTRYGONIAN, OCTOBER3), 23 Expired including CLASSES, GUILDFIX, GUILD, RANKED, PARRY, RAPIER, COMMANDER and the rest of the contested seven',
  S19: 'commandanarmy.cc — page dated 2026-11-19 (re-fetched this week): shape unchanged — working list is five codes (NAVAL trio + HALLOWEEN + ROME); the October/Update-3 batch (CLASSES, COSMETIC, MONGOLS, LAESTRYGONIAN, UPDATE3, SKILLTREE, SATURDAY, OCTOBER3) expired citing ProGameGuides (11-08) + Destructoid (11-09); GUILDFIX also expired',
  S20: 'RoCodes — aggregator, checked 2026-11-24: still a 30-code grab-bag (every old code "active" incl GUILDFIX and @D0ggy103) — existence cross-checks only',
  S21: 'commandanarmydb.wiki — aggregator, still serving its "Last checked Oct 19, 2026" edition: 9 active (October pool, GUILDFIX 5k active per its matrix) — stale for the current window',
  S22: 'Insider Gaming — surfaced ~2026-11-07: pure grab-bag (SORRY/CONQUER/OPTIMIZE/SHIELDBREAKER/WAR/RELEASE listed active, expired table empty) — registered as a holdout-style source, existence cross-checks only',
  S23: 'CenarioMT (Brazilian gaming site) — surfaced 2026-11-07, not re-fetched this week: corroborates NAVAL/SPARTANSARESOBACK/BUFFED as the November new codes; prints SPARTANSARESOBACK 2,500 Gems + 10 Skill Crystals and BUFFED 2,500 Gems + 6 Skill Crystals',
  S24: 'YouTube community videos, Siege Update window ~2026-11-14 (community source, E4): "GUNPOWDER — ALL NEW SIEGE UPDATE CODES" and a shorts clip "2 NEW Codes in Command an Army! … siege — 3000 Gems & 12 Skill Crystals" — corroborate the Siege Update window theme and the SIEGE amount',
  S25: 'MrGuider — updated 2026-11-14 (standing this week): a full grab-bag (GUNPOWDER/SIEGE added 11-14; every code down through the contested seven listed working; GUILDFIX 5k included; prints COSMETIC at 2,500), expired table N/A — registered as a holdout source, existence cross-checks only',
  S26: 'UrGameTips — updated 2026-11-20: working list SHRANK to three codes (@D0ggy103, GUNPOWDER, SIEGE); expired table only COMMANDER + SHIELDBREAKER — still the only current source listing @D0ggy103 as working; registered as a holdout source',
  S27: 'commandanarmy.blog — evidence-curated aggregator, turned fresh this week (site updated 2026-11-29; codes-page read window 2026-10-19 to 2026-11-17): 16 codes confirmed active by 2+ dated trackers — GUNPOWDER/SIEGE (logged 11-14 via Beebom 11-14 + RareTip 11-15 + Blox Code Hub 11-17), the NAVAL trio, HALLOWEEN, ROME, CLASSES, COSMETIC 2,500, GUILDFIX 5k (PCGamesN the lone dissenter) and the October batch; 15 retired, zero single-source; also logs the SIEGE ENGINES event window (11-14 to 11-21) closed with no official code, and the CHRISTMAS EVENT officially scheduled 2026-12-05 to 12-12',
  S28: 'BloxInformer wiki (bloxinformer.com, maker of the Codes Hunter extension) — NEW SOURCE this week (page undated, read 2026-11-30): Active is ONLY GUNPOWDER and SIEGE (both NEW); the Inactive table of 21 sweeps in the NAVAL trio, HALLOWEEN, ROME, CLASSES, COSMETIC 2.5k, GUILDFIX 5k, the October batch and the older codes — the THIRD independent owner (after S6 and S7) with the mass-expiry sweep',
} as const;

export const codes: ArmyCode[] = [
  {
    code: 'GUNPOWDER',
    reward: '3,500 Gems, 15 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Third week, no change in amounts. Now carried by ten-plus independent owners with identical figures: S2 (Beebom, 11-14, NEW), S3 (TryHardGuides, November [Gunpowder] edition), S4 (GamesRadar+, 11-16, new!), S6 (ProGameGuides, 11-19, NEW — its active list is only GUNPOWDER + SIEGE), S7 (Destructoid, 11-23, New), S10 (Radio Times, 11-25, NEW!), S14 (Pocket Tactics, 11-20, new!), S17 (PCGamesN, 11-20, new!), S27 (commandanarmy.blog matrix, logged 11-14 on three dated readings) and S28 (BloxInformer, read 11-30, NEW), plus holdout grabs S18 (Roblox Den, 11-28, Active New), S20 (11-24), S25 (11-14) and S26 (11-20). Every print agrees on 3,500 Gems + 15 Skill Crystals. The Siege Update theme stays context, not confirmed patch content — the official SIEGE ENGINES event window (11-14 to 11-21) closed with no patch notes and no official code per S27.',
    lastVerified: '2026-11-30',
    sources: ['S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S14', 'S17', 'S18', 'S20', 'S25', 'S26', 'S27', 'S28'],
  },
  {
    code: 'SIEGE',
    reward: '3,000 Gems, 12 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Third week, same window as GUNPOWDER. The same ten-plus independent owners agree on the exact bundle — S2 (11-14, NEW), S3 (November [Gunpowder] edition), S4 (11-16, new!), S6 (11-19, NEW), S7 (11-23, New), S10 (11-25, NEW!), S14 (11-20, new!), S17 (11-20, new!), S27 (logged 11-14) and S28 (read 11-30, NEW) — all printing 3,000 Gems + 12 Skill Crystals; the S24 YouTube shorts clip from the window independently prints "siege — 3000 Gems & 12 Skill Crystals" (community source, E4). Same theme caveat as GUNPOWDER: context, not confirmed patch content.',
    lastVerified: '2026-11-30',
    sources: ['S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S14', 'S17', 'S18', 'S24', 'S25', 'S26', 'S27', 'S28'],
  },
  {
    code: 'NAVAL',
    reward: '2,500 Gems, 10 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Fourth week. Fresh active reads now ten: S1 (11-11), S2 (11-14), S3 (November [Gunpowder] edition), S4 (11-16), S10 (11-25), S14 (11-20), S17 (11-20), S18 (11-28, Active), S19 (11-19) and the S27 matrix (confirmed by 2+ dated trackers); amounts unchanged at 2,500 Gems + 10 Skill Crystals. STATUS CONFLICT as of 2026-11-30: the expired side gained a third independent owner — S28 (BloxInformer, read 11-30) joined S6 (ProGameGuides, 11-19) and S7 (Destructoid, 11-23) — but the fresh split widened to 10 active vs 3 expired. Not adjudicated; maintained reported_active on the fresh-read majority; flagged again.',
    lastVerified: '2026-11-30',
    sources: ['S1', 'S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S14', 'S17', 'S18', 'S19', 'S27', 'S28'],
  },
  {
    code: 'SPARTANSARESOBACK',
    reward: '2,500 Gems, 10 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Fourth week, same window as NAVAL. The same ten fresh active reads — S1 (11-11), S2 (11-14), S3 (November [Gunpowder] edition), S4 (11-16), S10 (11-25), S14 (11-20), S17 (11-20), S18 (11-28, Active), S19 (11-19) and the S27 matrix — amounts unchanged. STATUS CONFLICT as of 2026-11-30: S28 (BloxInformer, read 11-30) joined S6 (11-19) and S7 (11-23) on the expired side (10 vs 3 fresh). Not adjudicated; maintained reported_active on the fresh-read majority; flagged again.',
    lastVerified: '2026-11-30',
    sources: ['S1', 'S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S14', 'S17', 'S18', 'S19', 'S27', 'S28'],
  },
  {
    code: 'BUFFED',
    reward: '2,500 Gems, 6 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Fourth week, same window as NAVAL and SPARTANSARESOBACK. The same ten fresh active reads — S1 (11-11), S2 (11-14), S3 (November [Gunpowder] edition), S4 (11-16), S10 (11-25), S14 (11-20), S17 (11-20), S18 (11-28, Active), S19 (11-19) and the S27 matrix — amounts unchanged at 2,500 Gems + 6 Skill Crystals. STATUS CONFLICT as of 2026-11-30: S28 (BloxInformer, read 11-30) joined S6 (11-19) and S7 (11-23) on the expired side (10 vs 3 fresh). Not adjudicated; maintained reported_active on the fresh-read majority; flagged again.',
    lastVerified: '2026-11-30',
    sources: ['S1', 'S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S14', 'S17', 'S18', 'S19', 'S27', 'S28'],
  },
  {
    code: 'HALLOWEEN',
    reward: '2,500 Gems, 50 Souls',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Fifth week. Fresh active reads now eleven: S1 (11-11, flagged time-limited — the event window closed and it says trust the in-game response), S2 (11-14), S3 (November [Gunpowder] edition), S4 (11-16), S10 (11-25), S12 (Eurogamer, 11-03 — prints the code as "HALLOWEENS", treated as that source own typo since the amount matches), S14 (11-20), S17 (11-20), S18 (11-28, Active), S19 (11-19) and the S27 matrix; reward wording holds at 2,500 Gems + 50 Souls. STATUS CONFLICT as of 2026-11-30: S28 (BloxInformer, read 11-30) joined S6 (11-19) and S7 (11-23) on the expired side (11 vs 3 fresh). Not adjudicated; maintained reported_active; flagged again.',
    lastVerified: '2026-11-30',
    sources: ['S1', 'S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S27', 'S28'],
  },
  {
    code: 'ROME',
    reward: '3,000 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Fifth week, same window as HALLOWEEN. The same eleven fresh active reads agree on 3,000 Gems — S1 (11-11), S2 (11-14), S3 (November [Gunpowder] edition), S4 (11-16), S10 (11-25), S12 (11-03), S14 (11-20), S17 (11-20), S18 (11-28, Active), S19 (11-19) and the S27 matrix. STATUS CONFLICT as of 2026-11-30: S28 (BloxInformer, read 11-30) joined S6 (11-19) and S7 (11-23) on the expired side (11 vs 3 fresh). Not adjudicated; maintained reported_active. The Rome theme remains context, not confirmed patch content.',
    lastVerified: '2026-11-30',
    sources: ['S1', 'S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S27', 'S28'],
  },
  {
    code: 'CLASSES',
    reward: '2,500 Gems, 10 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Seventh week. Fresh active reads now nine: S1 (11-11), S2 (11-14), S3 (November [Gunpowder] edition), S4 (11-16), S10 (11-25), S12 (Eurogamer, 11-03 — correctly placed on the active side this week; last week it was mis-filed under expired), S14 (11-20), S17 (11-20) and the S27 matrix — amounts still 2,500 Gems + 10 Skill Crystals. STATUS CONFLICT as of 2026-11-30: the expired side is five fresh reads — S6 (11-19), S7 (11-23), S18 (Roblox Den, 11-28, Expired), S19 (11-19) and S28 (BloxInformer, read 11-30) — 9 active vs 5 expired. Not adjudicated; maintained reported_active on the fresh-read majority; flagged again.',
    lastVerified: '2026-11-30',
    sources: ['S1', 'S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S27', 'S28'],
  },
  {
    code: 'COSMETIC',
    reward: '5,000 Gems, 10 Skill Crystals',
    rewardNote: 'Reward amount in conflict — eighth week. The 5,000-Gems side is a clear minority: S2 (Beebom, 11-14) and S14 (Pocket Tactics, 11-20) still print 5,000 Gems + 10 Skill Crystals. The 2,500-Gems side holds ten reads: S1 (commandanarmy.me, 11-11, "confirmed Oct 29 at 2,500"), S4 (GamesRadar+, 11-16), S6 (ProGameGuides, 11-19 — printing 2,500 while sweeping the code to expired), S7 (Destructoid, 11-23), S10 (Radio Times, 11-25), S12 (Eurogamer, 11-03), S19 (commandanarmy.cc, 11-19), S25 (MrGuider, 11-14, holdout), S27 (commandanarmy.blog matrix) and S28 (BloxInformer, read 11-30). S17 (PCGamesN, 11-20) still drops COSMETIC from BOTH tables — an omission, not a flip. The 10 Skill Crystals part agrees everywhere except the S11 currency wording. Kept at the originally reported 5,000 in the reward field; not adjudicated.',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Eighth week. Existence and active status corroborated again by S1 (11-11), S2 (11-14), S3 (November [Gunpowder] edition), S4 (11-16), S10 (11-25), S12 (11-03), S14 (11-20) and the S27 matrix; S17 (11-20) still omits the code from both tables; S18 (Roblox Den, 11-28) marks it "Check" (uncertain). Amount remains contested (see rewardNote). STATUS CONFLICT as of 2026-11-30: S28 (BloxInformer, read 11-30) joined S6 (11-19), S7 (11-23) and S19 (11-19) on the expired side — 8 fresh active vs 4 fresh expired on status. Not adjudicated; maintained reported_active; flagged again.',
    lastVerified: '2026-11-30',
    sources: ['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S10', 'S11', 'S12', 'S14', 'S17', 'S18', 'S19', 'S25', 'S27', 'S28'],
  },
  {
    code: 'GUILDFIX',
    reward: '5,000 Gems, 10 Skill Crystals',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'STATUS CONTESTED — second week at reported_expired under the fresh-read-majority convention. Expired side now EIGHT fresh reads: S6 (ProGameGuides, 11-19), S7 (Destructoid, 11-23), S12 (Eurogamer, 11-03), S14 (Pocket Tactics, 11-20), S17 (PCGamesN, 11-20), S18 (Roblox Den, 11-28), S19 (commandanarmy.cc, 11-19) and S28 (BloxInformer, read 11-30). Active side: S1 (commandanarmy.me, 11-11 — three other trackers carry it live per its own note), S2 (Beebom, 11-14), S4 (GamesRadar+, 11-16), S10 (Radio Times, 11-25) and the S27 matrix (confirmed by 2+ dated trackers through 11-17, PCGamesN the lone dissenter), plus holdout S25 (11-14 grab-bag). Last week the deadlock broke 6 vs 4 toward expired; this week it widened to 8 vs 5. Still a documented conflict — flagged again for next week; a flip back would need the active side to regain the fresh majority.',
    lastVerified: '2026-11-30',
    sources: ['S1', 'S2', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S25', 'S27', 'S28'],
  },
  {
    code: 'SATURDAY',
    reward: '1,000 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 3-window code. Fresh active reads now ten: S1 (11-11), S2 (11-14), S3 (November [Gunpowder] edition), S4 (11-16), S10 (11-25), S12 (Eurogamer, 11-03 — correctly placed on the active side this week), S14 (11-20), S17 (11-20), S18 (Roblox Den, 11-28 — upgraded from "Check" to Active) and the S27 matrix; amount 1,000 Gems consistent. STATUS CONFLICT as of 2026-11-30: the expired side is four fresh reads — S6 (11-19), S7 (11-23), S19 (11-19) and S28 (read 11-30) — 10 active vs 4 expired, the majority widened from last week. Not adjudicated; maintained reported_active on the majority; flagged again.',
    lastVerified: '2026-11-30',
    sources: ['S1', 'S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S27', 'S28'],
  },
  {
    code: 'OCTOBER3',
    reward: '1,000 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 3-window code. Fresh active reads now nine: S1 (11-11), S2 (11-14), S3 (November [Gunpowder] edition), S4 (11-16), S10 (11-25), S12 (Eurogamer, 11-03 — correctly placed on the active side this week), S14 (11-20), S17 (11-20) and the S27 matrix; amount 1,000 Gems consistent. STATUS CONFLICT as of 2026-11-30: the expired side is four fresh reads — S6 (11-19), S7 (11-23), S19 (11-19) and S28 (read 11-30) — 9 active vs 4 expired. S18 (Roblox Den, 11-28) marks it "Check" (uncertain). Not adjudicated; maintained reported_active on the majority; flagged again.',
    lastVerified: '2026-11-30',
    sources: ['S1', 'S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S27', 'S28'],
  },
  {
    code: 'UPDATE3',
    reward: '700 Gems, 2 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 3 code. Fresh active reads now nine: S1 (11-11), S2 (11-14), S3 (November [Gunpowder] edition), S4 (11-16), S10 (11-25), S12 (Eurogamer, 11-03 — correctly placed on the active side this week), S14 (11-20), S17 (11-20) and the S27 matrix; amounts consistent everywhere (700 Gems + 2 Skill Crystals). STATUS CONFLICT as of 2026-11-30: the expired side is four fresh reads — S6 (11-19), S7 (11-23), S19 (11-19) and S28 (read 11-30) — 9 active vs 4 expired. S18 (Roblox Den, 11-28) marks it "Check" (uncertain). Not adjudicated; maintained reported_active on the majority; flagged again.',
    lastVerified: '2026-11-30',
    sources: ['S1', 'S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S27', 'S28'],
  },
  {
    code: 'MONGOLS',
    reward: '1,000 Gems, 2 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 3 code (Mongol update). Fresh active reads now nine: S1 (11-11), S2 (11-14), S3 (November [Gunpowder] edition), S4 (11-16), S10 (11-25), S12 (Eurogamer, 11-03 — correctly placed on the active side this week), S14 (11-20), S17 (11-20) and the S27 matrix; amounts consistent everywhere (1,000 Gems + 2 Skill Crystals). STATUS CONFLICT as of 2026-11-30: the expired side is four fresh reads — S6 (11-19), S7 (11-23), S19 (11-19) and S28 (read 11-30) — 9 active vs 4 expired. S18 (Roblox Den, 11-28) marks it "Check" (uncertain). Not adjudicated; maintained reported_active on the majority; flagged again.',
    lastVerified: '2026-11-30',
    sources: ['S1', 'S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S27', 'S28'],
  },
  {
    code: 'LAESTRYGONIAN',
    reward: '700 Gems, 2 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 3 code. Fresh active reads now nine: S1 (11-11), S2 (11-14), S3 (November [Gunpowder] edition), S4 (11-16), S10 (11-25), S12 (Eurogamer, 11-03 — correctly placed on the active side this week), S14 (11-20), S17 (11-20) and the S27 matrix; amounts consistent everywhere (700 Gems + 2 Skill Crystals). STATUS CONFLICT as of 2026-11-30: the expired side is four fresh reads — S6 (11-19), S7 (11-23), S19 (11-19) and S28 (read 11-30) — 9 active vs 4 expired. S18 (Roblox Den, 11-28) marks it "Check" (uncertain). Not adjudicated; maintained reported_active on the majority; flagged again.',
    lastVerified: '2026-11-30',
    sources: ['S1', 'S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S27', 'S28'],
  },
  {
    code: 'SKILLTREE',
    reward: '5 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Fresh active reads now nine: S1 (11-11), S2 (11-14), S3 (November [Gunpowder] edition), S4 (11-16), S10 (11-25), S12 (Eurogamer, 11-03 — correctly placed on the active side this week), S14 (11-20), S17 (11-20) and the S27 matrix; 5 Skill Crystals consistent everywhere, no Gems component reported by any source. STATUS CONFLICT as of 2026-11-30: the expired side is four fresh reads — S6 (11-19), S7 (11-23), S19 (11-19) and S28 (read 11-30) — 9 active vs 4 expired. S18 (Roblox Den, 11-28) marks it "Check" (uncertain). Not adjudicated; maintained reported_active on the majority; flagged again.',
    lastVerified: '2026-11-30',
    sources: ['S1', 'S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S27', 'S28'],
  },
  {
    code: 'RELEASE',
    reward: '500 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Holding; flipped 2026-10-19. The expired side stays unanimous among fresh editorial sources and now counts ten: S4 (11-16), S6 (ProGameGuides, 11-19), S7 (Destructoid, 11-23), S10 (Radio Times, 11-25), S12 (Eurogamer, 11-03), S14 (11-20), S17 (11-20), S18 (Roblox Den, 11-28), S19 (11-19) and S28 (BloxInformer, read 11-30). Holdouts listing it active: S2 (11-14, still grab-bag), S3 (November [Gunpowder] edition, still grab-bag), S25 (11-14, grab-bag) and the S20 (11-24)/S22 grab-bags; S26 (11-20) dropped it from its working list entirely. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-11-30',
    sources: ['S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S20', 'S22', 'S25', 'S26', 'S28'],
  },
  {
    code: 'WAR',
    reward: '500 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Same flip as RELEASE (2026-10-19); holding. Expired per S4 (11-16), S6 (ProGameGuides, 11-19), S7 (Destructoid, 11-23), S10 (Radio Times, 11-25), S12 (Eurogamer, 11-03), S14 (11-20), S17 (11-20), S18 (Roblox Den, 11-28), S19 (11-19) and S28 (BloxInformer, read 11-30). Holdouts listing it active: S2 (11-14, still grab-bag), S3 (November [Gunpowder] edition, still grab-bag), S25 (11-14, grab-bag) and the S20 (11-24)/S22 grab-bags; S26 (11-20) dropped it from its working list entirely. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-11-30',
    sources: ['S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S20', 'S22', 'S25', 'S26', 'S28'],
  },
  {
    code: 'OPTIMIZE',
    reward: '700 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Same flip as RELEASE (2026-10-19); holding. Expired per S4 (11-16), S6 (ProGameGuides, 11-19), S7 (Destructoid, 11-23), S10 (Radio Times, 11-25), S12 (Eurogamer, 11-03), S14 (11-20), S17 (11-20), S18 (Roblox Den, 11-28), S19 (11-19) and S28 (BloxInformer, read 11-30). Holdouts listing it active: S2 (11-14, still grab-bag), S3 (November [Gunpowder] edition, still grab-bag), S25 (11-14, grab-bag) and the S20 (11-24)/S22 grab-bags; S26 (11-20) dropped it from its working list entirely. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-11-30',
    sources: ['S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S20', 'S22', 'S25', 'S26', 'S28'],
  },
  {
    code: 'RANKED',
    reward: '300 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Update 2 code (Ranked mode). Same flip as RELEASE (2026-10-19); holding. Expired per S4 (11-16), S6 (ProGameGuides, 11-19), S7 (Destructoid, 11-23), S10 (Radio Times, 11-25), S12 (Eurogamer, 11-03), S14 (11-20), S17 (11-20), S18 (Roblox Den, 11-28), S19 (11-19) and S28 (BloxInformer, read 11-30). Holdouts listing it active: S2 (11-14, still grab-bag), S3 (November [Gunpowder] edition, still grab-bag), S25 (11-14, grab-bag) and the S20 (11-24)/S22 grab-bags; S26 (11-20) dropped it from its working list entirely. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-11-30',
    sources: ['S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S20', 'S22', 'S25', 'S26', 'S28'],
  },
  {
    code: 'GUILD',
    reward: '300 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Update 2 code (Guilds). Same flip as RELEASE (2026-10-19); holding. Expired per S4 (11-16), S6 (ProGameGuides, 11-19), S7 (Destructoid, 11-23), S10 (Radio Times, 11-25), S12 (Eurogamer, 11-03), S14 (11-20), S17 (11-20), S18 (Roblox Den, 11-28), S19 (11-19) and S28 (BloxInformer, read 11-30). Holdouts listing it active: S2 (11-14, still grab-bag), S3 (November [Gunpowder] edition, still grab-bag), S25 (11-14, grab-bag) and the S20 (11-24)/S22 grab-bags; S26 (11-20) dropped it from its working list entirely. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-11-30',
    sources: ['S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S20', 'S22', 'S25', 'S26', 'S28'],
  },
  {
    code: 'PARRY',
    reward: '300 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Update 2 code (Parry mechanic). Same flip as RELEASE (2026-10-19); holding. Expired per S4 (11-16), S6 (ProGameGuides, 11-19), S7 (Destructoid, 11-23), S10 (Radio Times, 11-25), S12 (Eurogamer, 11-03), S14 (11-20), S17 (11-20), S18 (Roblox Den, 11-28), S19 (11-19) and S28 (BloxInformer, read 11-30). Holdouts listing it active: S2 (11-14, still grab-bag), S3 (November [Gunpowder] edition, still grab-bag), S25 (11-14, grab-bag) and the S20 (11-24)/S22 grab-bags; S26 (11-20) dropped it from its working list entirely. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-11-30',
    sources: ['S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S20', 'S22', 'S25', 'S26', 'S28'],
  },
  {
    code: 'RAPIER',
    reward: '300 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Update 2 code (Rapier class). Same flip as RELEASE (2026-10-19); holding. Expired per S4 (11-16), S6 (ProGameGuides, 11-19), S7 (Destructoid, 11-23), S10 (Radio Times, 11-25), S12 (Eurogamer, 11-03), S14 (11-20), S17 (11-20), S18 (Roblox Den, 11-28), S19 (11-19) and S28 (BloxInformer, read 11-30). Holdouts listing it active: S2 (11-14, still grab-bag), S3 (November [Gunpowder] edition, still grab-bag), S25 (11-14, grab-bag) and the S20 (11-24)/S22 grab-bags; S26 (11-20) dropped it from its working list entirely. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-11-30',
    sources: ['S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S20', 'S22', 'S25', 'S26', 'S28'],
  },
  {
    code: '1MVISITS',
    reward: '1,000 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E4',
    evidence: 'Single source throughout; the sole source self-flipped. S1 (commandanarmy.me) fresh 2026-11-03 read on its gems-farming guide now lists 1MVISITS among the codes "expired and not worth typing" — flipped from reported_active to reported_expired on that self-flip. The S1 /codes page (11-11) records the September pool as retired between 10-19 and 10-26 without re-listing this code. Still single-source (E4); absent from every current editorial list (S2, S4, S6, S7, S14, S17). No new information this week (checked 2026-11-30).',
    lastVerified: '2026-11-30',
    sources: ['S1'],
  },
  {
    code: 'credits',
    reward: '1,000 Gems',
    rewardNote: 'Reward disputed — S1 says sources disagree on the exact amount. Verify in game.',
    status: 'reported_expired',
    evidenceLevel: 'E4',
    evidence: 'Single source throughout; the sole source self-flipped. S1 (commandanarmy.me) fresh 2026-11-03 read now lists credits among the codes "expired and not worth typing" — flipped from reported_active to reported_expired on that self-flip, reward dispute note retained. The S1 /codes page (11-11) records the September pool as retired between 10-19 and 10-26 without re-listing this code. Still single-source (E4); absent from every current editorial list (S2, S4, S6, S7, S14, S17). No new information this week (checked 2026-11-30).',
    lastVerified: '2026-11-30',
    sources: ['S1'],
  },
  {
    code: 'Humvi',
    reward: null,
    status: 'unknown',
    evidenceLevel: 'unknown',
    evidence: 'Appears in S1 with no status or reward — we do not guess. The S1 fresh 2026-11-03 read also marks Humvi expired, but with no corroborating source and no reward or status detail anywhere, the entry stays unknown rather than guessed. No new information this week (checked 2026-11-30).',
    lastVerified: '2026-11-30',
    sources: ['S1'],
  },
];

export const expiredCodes: ExpiredCode[] = [
  { code: 'SORRY', note: 'Flipped to expired in the Update 2 window: S11 (GameRant, 09-26) and S12 (Eurogamer, 09-26) both list it as expired. Re-confirmed this week by S2 (11-14), S4 (11-16), S6 (ProGameGuides, 11-19), S7 (11-23), S10 (11-25), S12 (11-03), S14 (11-20), S17 (11-20), S18 (11-28) and S28 (read 11-30). Pre-update sources had it active at 1,000 Gems (reward disputed — S7 said 500 Gems). S13 (09-23), S3, S20 (11-24), S22 and S25 still list it active — stale/grab-bag. Two-plus independent post-update sources agree; E3.' },
  { code: 'CONQUER', note: 'Flipped to expired post-Update 2: S11 (09-26) and S12 (09-26) both list it as expired. Re-confirmed this week by S2 (11-14), S4 (11-16), S6 (ProGameGuides, 11-19), S7 (11-23), S10 (11-25), S12 (11-03), S14 (11-20), S17 (11-20), S18 (11-28) and S28 (read 11-30). S13 (09-23), S3, S20 (11-24), S22 and S25 still list it active — stale/grab-bag. E3.' },
  { code: 'SHIELDBREAKER', note: 'Flipped to expired post-Update 2: S11 (09-26) and S12 (09-26) both list it as expired. Re-confirmed this week by S2 (11-14), S4 (11-16), S6 (ProGameGuides, 11-19), S7 (11-23), S10 (11-25), S12 (11-03), S14 (11-20), S17 (11-20), S18 (11-28) and S28 (read 11-30); S26 (11-20) also lists it expired. S13 (09-23), S3, S20 (11-24), S22 and S25 still list it active — stale/grab-bag. E3.' },
  { code: 'COMMANDER', note: 'Expired per S11 (GameRant, 09-26) and S14 (Pocket Tactics, 09-29, then standing reads). Re-confirmed this week by S4 (11-16), S6 (ProGameGuides, 11-19), S7 (11-23), S10 (11-25), S11 (11-02), S14 (11-20), S17 (11-20) and S28 (read 11-30); S18 (Roblox Den, 11-28) and S26 (11-20) also list it expired. S13 (09-23), S3, S20 (11-24), S22 and S25 still list it active — stale/grab-bag. E3.' },
  { code: 'BUGFIX', note: 'S2 (09-14) and S9 (09-12, nine-tracker cross-check) both reported expired; S6/S7 still listed it as active in early September — most likely expired between 09-07 and 09-14. Re-confirmed this week by S2 (11-14), S4 (11-16), S6 (ProGameGuides, 11-19), S7 (11-23), S11 (11-02), S14 (11-20), S17 (11-20) and S18 (11-28). Note: the 10-10 Beebom refresh dropped BUGFIX from its expired table without listing it active — treated as a grab-bag inconsistency, not evidence of revival. S3, S20 (11-24), S22 and S25 still list it active — grab-bag.' },
  { code: 'LEBALANCE', note: 'Same conflict pattern as BUGFIX: active per S6/S7 (early Sept), expired per S2 (09-14) and S9 (09-12). Re-confirmed this week by S2 (11-14), S4 (11-16), S6 (ProGameGuides, 11-19), S7 (11-23), S11 (11-02), S14 (11-20), S17 (11-20) and S18 (11-28). Same Beebom 10-10 expired-table omission as BUGFIX. S3, S20 (11-24), S22 and S25 still list it active — grab-bag.' },
  { code: 'D0ggy103', note: 'S2 (09-14) and S9 (09-12) say expired; S7 and S8 still list it as active — conflicting reports, newer-dated sources win. Re-confirmed this week by S2 (11-14), S4 (11-16, explicit @D0ggy103), S6 (ProGameGuides, 11-19), S7 (11-23), S11 (11-02), S14 (11-20), S17 (11-20) and S18 (11-28); S10 (11-25) still omits it from its expired table — an omission, not a revival. HOLDOUT CONFLICT stands as of 2026-11-30: S26 (UrGameTips, 11-20) still lists @D0ggy103 as WORKING — now the first entry of its shrunk three-code working list; recorded, not adopted. S3, S20 (11-24), S22 and S25 also list it active — grab-bag.' },
  { code: 'CONQUEST', note: 'S2 (09-14) and S9 (09-12) say expired; S7 and S8 still list it as active — conflicting reports, newer-dated sources win. Re-confirmed this week by S2 (11-14), S4 (11-16), S6 (ProGameGuides, 11-19), S7 (11-23), S11 (11-02), S14 (11-20), S17 (11-20) and S18 (11-28); S10 (11-25) still omits it from its expired table — an omission, not a revival. S3, S20 (11-24), S22 and S25 still list it active — grab-bag.' },
  { code: '10KGoal', note: 'Status conflict: S2 (09-14) reported expired, while Game Rant (09-09, via S9) reported it as a newly active code and allthings.how still lists it active. Kept expired per the newest dated source; re-confirmed this week by S2 (11-14, still in its expired table); no other fresh source lists it either way. No new information this week (checked 2026-11-30).' },
  { code: 'Trooper', note: 'Expired per S1; single source. S1 fresh 2026-11-03 read still marks it expired ("expired and not worth typing"). No new information this week (checked 2026-11-30).' },
  { code: 'FIXED7', note: 'Expired per S1; single source. S1 fresh 2026-11-03 read still marks it expired. No new information this week (checked 2026-11-30).' },
  { code: 'U1TRAS3CR3T', note: 'Expired per S1; single source. S1 fresh 2026-11-03 read still marks it expired. No new information this week (checked 2026-11-30).' },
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
export const CODES_LAST_VERIFIED = '2026-11-30';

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
