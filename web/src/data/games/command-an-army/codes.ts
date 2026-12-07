/**
 * Command An Army — Codes Reference Data（V1.1 Validation Release）
 *
 * 证据纪律（Release §10-12, §34）：
 * - 绝不标 Working / 100% Active / Guaranteed——除非有对应证据。
 * - 状态只用四级：verified / corroborated / reported / unknown。
 * - 两个以上独立信源一致 → corroborated；单一信源 → reported；信源互相矛盾 → 冲突写在该条 code 上。
 * - GameMeta 无游戏内访问权限，verified 级暂不可达——这是事实，不是偷懒。
 *
 * 多源矩阵（2026-12-07 联网复核，圣诞活动窗口 12-05~12-12 第一周——四新码落地）：
 * S1 commandanarmy.me —— 维持 11-11 版：14 active（NAVAL 三码、HALLOWEEN、ROME、CLASSES、COSMETIC 2,500、GUILDFIX 5k、October 批）；无 GUNPOWDER/SIEGE/圣诞新码
 * S2 Beebom —— 维持 11-14 版（标题改 December 但更新行仍 Nov 14）：GUNPOWDER/SIEGE NEW；全 grab-bag；expired 9
 * S3 TryHardGuides —— 维持 [Gunpowder] 全 grab-bag（expired 表空）
 * S4 GamesRadar+ —— 12-01 刷新（checked for new codes, added the latest promo, removed some expired codes）：active 收缩至 8（GUNPOWDER latest!/SIEGE/NAVAL 三码/HALLOWEEN/ROME/SATURDAY）；CLASSES/COSMETIC/GUILDFIX/LAESTRYGONIAN/UPDATE3/MONGOLS/SKILLTREE/OCTOBER3 全转 expired；无四新码（早于 12-05 掉落）
 * S5 games.gg —— 本周抓取再失败（上周 404），维持 10-12 stale 读数
 * S6 ProGameGuides —— 维持 11-19 版：active 仅 GUNPOWDER+SIEGE；inactive 28
 * S7 Destructoid —— 12-05 重定版（"We looked for new codes!"）：active 新增 CHRISTMAS/DUNGEONS/VIKINGS/MIDDLEAGES（均 New，2.5k Gems + 10 SC）+ GUNPOWDER/SIEGE；expired 28（NAVAL 三码/HALLOWEEN/ROME/CLASSES/COSMETIC/GUILDFIX/October 批/争议码——COMMANDER 本周缺席 expired 表，记为遗漏）
 * S8 commandanarmygame.wiki —— 首页仍 9 working（pre-Siege 形态），stale
 * S10 Radio Times —— 维持 11-25 版（16 active 含 GUILDFIX 5k、COSMETIC 2.5k；expired 11）
 * S11 GameRant —— 未复抓，维持 11-02 版
 * S12 Eurogamer —— 维持 11-03 版（10 working 含 CLASSES/COSMETIC/October 批，HALLOWEENS typo；expired 11 含争议七码）
 * S14 Pocket Tactics —— 12-04 刷新：active 收缩至 8（GUNPOWDER/SIEGE/NAVAL 三码/HALLOWEEN/ROME/SATURDAY）；OCTOBER3/LAESTRYGONIAN/UPDATE3/MONGOLS/SKILLTREE/COSMETIC/CLASSES/GUILDFIX 转 expired；无四新码（早于 12-05）
 * S17 PCGamesN —— 本周 live 抓取返回十月陈旧缓存，搜索索引见 November 版标题；维持 11-20 读数，无圣诞码确认
 * S18 Roblox Den —— 12-07 复抓（页头 last checked 12/06，读前 2 小时）：13 Active——四个 just-released 新码（原始 HTML 逐码确认 = CHRISTMAS/DUNGEONS/VIKINGS/MIDDLEAGES）2,500 Gems + 10 SC「Confirmed working by Roblox Den users」+ GUNPOWDER/SIEGE/NAVAL 三码/HALLOWEEN/ROME/SATURDAY；5 Check（SKILLTREE/UPDATE3/MONGOLS/LAESTRYGONIAN/OCTOBER3）；18 Expired 含 CLASSES/COSMETIC/GUILDFIX
 * S19 commandanarmy.cc —— codes 页仍 November 版，维持（working 五码 = NAVAL 三码+HALLOWEEN+ROME）
 * S20 RoCodes —— 本周抓取失败，维持 11-24 grab-bag（30 码全 active）
 * S25 MrGuider —— 12-05 刷新：脱离 grab-bag 阵营——working 收缩至 6 码（CHRISTMAS/DUNGEONS/VIKINGS/MIDDLEAGES [Added December 5] + GUNPOWDER/SIEGE [November 14]），其余全部转 expired（NAVAL 三码/HALLOWEEN/ROME/CLASSES/COSMETIC/GUILDFIX/October 批/争议七码/D0ggy103）
 * S26 UrGameTips —— 12-01 更新：working 仍 3 码（@D0ggy103/GUNPOWDER/SIEGE）；expired 仅 COMMANDER/SHIELDBREAKER——D0ggy103 holdout 维持；无四新码
 * S27 commandanarmy.blog —— codes 页仍 11-20（16 confirmed）；站点快照 12-01；CHRISTMAS EVENT 窗口 12-05~12-12 已上线（Roblox Virtual Events API 追踪，11-27 复读自 11-28 顺延）；矩阵尚未收录四新码
 * S28 BloxInformer —— 本周定位至 /wikis/command-an-army/codes/：Active 仍仅 GUNPOWDER/SIEGE（NEW）；Inactive 21 大扫维持（NAVAL 三码/HALLOWEEN/ROME/CLASSES/COSMETIC 2.5k/GUILDFIX 5k/October 批）；无四新码
 * S29 YouTube 社区视频（圣诞窗口 ~12-05，E4）——"MASSIVE UPDATE! Christmas Update & 4 NEW Codes" shorts、"New Dungeons, Crusaders And Vikings! Also Maids?! (NEW Codes)"（MIDDLEAGES 印 2500 Gems + 10 Skill Crystals）、12-05 实测视频——corroborate 四新码存在与金额
 * 本周结论：
 * 新增四码：CHRISTMAS/DUNGEONS/VIKINGS/MIDDLEAGES——圣诞活动（官方窗口 12-05~12-12，S27 API 追踪）掉落；S7(12-05)/S25(12-05)/S18(12-06) 三个独立 owner + S29 社区视频一致印 2,500 Gems + 10 Skill Crystals → E3 corroborated，reported_active；无任何源列 expired；
 * 状态翻转七码（fresh-read 多数决，与 GUILDFIX 先例同一约定）：CLASSES（6 active vs 8 expired）、COSMETIC（6 vs 8）、OCTOBER3/UPDATE3/MONGOLS/LAESTRYGONIAN/SKILLTREE（各 6 vs 7，S18 Check）——S4(12-01)/S14(12-04)/S7(12-05)/S25(12-05)/S18(12-06) 五个最新读数一致大扫 → reported_expired，逐条记录；
 * SATURDAY 维持 reported_active（10 active vs 5 expired——S4/S14/S18 仍 active）；
 * GUILDFIX 维持 reported_expired 第三周：expired 方扩至 10（+S4 12-01/+S14 12-04/+S25 12-05），active 方剩 4（S1/S2/S10/S27）；
 * NAVAL 三码/HALLOWEEN/ROME 维持 reported_active：active 方 10~11，expired 方 4（S6/S7/S25/S28——S25 12-05 新加入 expired 侧）；
 * COSMETIC 金额冲突第九周：5,000 方仅剩 S2(11-14)（S14 转 expired 后不再印金额）；2,500 方 S1/S4/S6/S7/S10/S12/S19/S25/S27/S28——不裁决，rewardNote 更新；
 * 争议七码维持 reported_expired：expired 方 11（+S25）；holdout 阵营收缩至 S2/S3 grab-bag + S20/S22；S26(12-01) 仍不列；
 * D0ggy103：S26(12-01) 仍列 working——holdout 冲突维持；S25 转 expired；
 * 1MVISITS/credits 维持 reported_expired（E4 单源，无新信息）；Humvi 维持 unknown；
 * PATCH（姊妹数据 halloween/escapes.ts）：Patch 1.3.0 已于 11-30 正式上线（官方 patch notes）——UE 5.8 升级落地、Sewer Hatch Escape 新增至四张地图、Bolt Cutter 生成量与耐久双削、两种新 Resident、matchmaking loadout  swapping；1.3.0 延期状态解除，最新已上线补丁为 1.3.0（11-30）；escapes.ts 路线事实仍未对 1.1.x~1.3.0 复验，PATCH_VERSION 维持 1.0.2。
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
  S4: 'GamesRadar+ — refreshed 2026-12-01 (checked for new codes, added the latest promo, removed some expired codes): active shrank to 8 — GUNPOWDER (latest!), SIEGE, the NAVAL trio, HALLOWEEN, ROME and SATURDAY; CLASSES, COSMETIC, GUILDFIX, LAESTRYGONIAN, UPDATE3, MONGOLS, SKILLTREE and OCTOBER3 all moved to the expired table (now 21 incl the contested seven, COMMANDER and @D0ggy103); no Christmas codes yet (the read predates the 12-05 drop)',
  S5: 'games.gg — codes URL returned 404 this week; last read remains the October 2026 version (working list dated 2026-10-12, stale): 7 working (COSMETIC 2,500 marked newest; CLASSES not yet listed); 17 expired including GUILDFIX and the contested seven',
  S6: 'Pro Game Guides — refreshed 2026-11-19 (standing this week, index read): active list is ONLY GUNPOWDER (3.5k Gems + 15 Skill Crystals, NEW) and SIEGE (3k Gems + 12 Skill Crystals, NEW); inactive table expanded to 28 — the NAVAL trio, HALLOWEEN, ROME, the whole October batch, the contested seven and every older code swept in',
  S7: 'Destructoid — updated 2026-12-05 ("We looked for new codes!"): active adds the four Christmas-window codes CHRISTMAS, DUNGEONS, VIKINGS and MIDDLEAGES (all flagged New at 2.5k Gems + 10 Skill Crystals) alongside GUNPOWDER (3.5k + 15, New) and SIEGE (3k + 12, New); expired table holds 28 — the NAVAL trio, HALLOWEEN, ROME, CLASSES, COSMETIC, GUILDFIX, the whole October batch and the contested codes (COMMANDER is absent from the expired table this week — an omission, not a revival)',
  S8: 'commandanarmygame.wiki — fan wiki; homepage read 2026-11-30 shows 9 working codes (a pre-Siege shape) — stale for the current window',
  S9: 'commandanarmycodes.wiki — cross-checks nine trackers, last checked 2026-09-12 (stale)',
  S10: 'Radio Times — republished 2026-11-25: NOW carries GUNPOWDER (3,500 Gems + 15 Skill Crystals, NEW!) and SIEGE (3,000 Gems + 12 Skill Crystals, NEW!); 16 active including the NAVAL trio, HALLOWEEN, ROME, COSMETIC 2.5k, CLASSES, GUILDFIX 5k still active, LAESTRYGONIAN, UPDATE3, MONGOLS, SKILLTREE, OCTOBER3, SATURDAY; expired 11 unchanged (RANKED/GUILD/PARRY/RAPIER/OPTIMIZE/WAR/RELEASE/SORRY/CONQUER/SHIELDBREAKER/COMMANDER)',
  S11: 'GameRant — refreshed 2026-11-02 (not re-fetched this week): active list includes CLASSES onward; expired lists GUILDFIX (5k Gems + 10 Skill Crystals) plus the contested seven and every older code',
  S12: 'Eurogamer — November 2026 edition, list dated "as of 3rd November 2026" (re-read 2026-11-30): 10 working — prints HALLOWEEN as "HALLOWEENS" (treated as that source own typo; amount matches at 2,500 Gems + 50 Souls), ROME 3,000, CLASSES 2,500 + 10 SC, COSMETIC 2,500, LAESTRYGONIAN, UPDATE3, MONGOLS, SKILLTREE, OCTOBER3, SATURDAY; GUILDFIX moved to expired; expired 11 including the contested seven; no NAVAL trio / GUNPOWDER / SIEGE (a pre-Naval read)',
  S13: 'command-an-army.com — updated 2026-09-23; still lists SORRY/CONQUER/SHIELDBREAKER/COMMANDER as active — treated as stale on conflict',
  S14: 'Pocket Tactics — updated 2026-12-04 ("We looked for new [GUNPOWDER] Command An Army codes, checked our existing codes, and removed some expired codes"): active shrank to 8 — GUNPOWDER, SIEGE, the NAVAL trio, HALLOWEEN, ROME and SATURDAY; OCTOBER3, LAESTRYGONIAN, UPDATE3, MONGOLS, SKILLTREE, COSMETIC, CLASSES and GUILDFIX all moved to the expired table (now 23); no Christmas codes yet (the read predates the 12-05 drop)',
  S15: 'YouTube creator videos, early October 2026 (community source) — mention MONGOLS/UPDATE3/LAESTRYGONIAN/SKILLTREE code existence; no reward amounts given',
  S16: 'YouTube creator videos, week of 2026-10-12 (community source) — GUILDFIX 5,000 Gems + 10 Skill Crystals; SKILLTREE 5 Skill Crystals; an Archer-class update-window video appeared ~2026-10-17; a November update-codes video appeared 2026-11-07 covering the NAVAL/SPARTANSARESOBACK/BUFFED window',
  S17: 'PCGamesN — same Network N owner as S14 (counts once for independence); live fetch this week returned a stale October cache and search-index reads show a November edition, so the standing 2026-11-20 read is kept: 14 active — GUNPOWDER and SIEGE (both new!), the NAVAL trio, HALLOWEEN 2.5k + 50 souls, ROME 3k, CLASSES, SKILLTREE, MONGOLS, UPDATE3, LAESTRYGONIAN, SATURDAY, OCTOBER3 — COSMETIC still dropped from BOTH tables (omission, not a flip), GUILDFIX still expired; expired 16; no Christmas codes confirmed',
  S18: 'Roblox Den — re-fetched 2026-12-07 (page header "last checked 2 hours ago", 12/06): 13 Active — four just-released codes (raw HTML confirms CHRISTMAS, DUNGEONS, VIKINGS, MIDDLEAGES) at "Likely rewards: 2,500 Gems and 10 Skill Crystals. Confirmed working by Roblox Den users", plus GUNPOWDER, SIEGE, the NAVAL trio, HALLOWEEN, ROME and SATURDAY; 5 Check (SKILLTREE, UPDATE3, MONGOLS, LAESTRYGONIAN, OCTOBER3); 18 Expired including CLASSES, COSMETIC, GUILDFIX and the contested seven',
  S19: 'commandanarmy.cc — page dated 2026-11-19 (re-fetched this week): shape unchanged — working list is five codes (NAVAL trio + HALLOWEEN + ROME); the October/Update-3 batch (CLASSES, COSMETIC, MONGOLS, LAESTRYGONIAN, UPDATE3, SKILLTREE, SATURDAY, OCTOBER3) expired citing ProGameGuides (11-08) + Destructoid (11-09); GUILDFIX also expired',
  S20: 'RoCodes — aggregator, checked 2026-11-24: still a 30-code grab-bag (every old code "active" incl GUILDFIX and @D0ggy103) — existence cross-checks only',
  S21: 'commandanarmydb.wiki — aggregator, still serving its "Last checked Oct 19, 2026" edition: 9 active (October pool, GUILDFIX 5k active per its matrix) — stale for the current window',
  S22: 'Insider Gaming — surfaced ~2026-11-07: pure grab-bag (SORRY/CONQUER/OPTIMIZE/SHIELDBREAKER/WAR/RELEASE listed active, expired table empty) — registered as a holdout-style source, existence cross-checks only',
  S23: 'CenarioMT (Brazilian gaming site) — surfaced 2026-11-07, not re-fetched this week: corroborates NAVAL/SPARTANSARESOBACK/BUFFED as the November new codes; prints SPARTANSARESOBACK 2,500 Gems + 10 Skill Crystals and BUFFED 2,500 Gems + 6 Skill Crystals',
  S24: 'YouTube community videos, Siege Update window ~2026-11-14 (community source, E4): "GUNPOWDER — ALL NEW SIEGE UPDATE CODES" and a shorts clip "2 NEW Codes in Command an Army! … siege — 3000 Gems & 12 Skill Crystals" — corroborate the Siege Update window theme and the SIEGE amount',
  S25: 'MrGuider — updated 2026-12-05: LEFT the grab-bag camp — working list shrank to six codes (CHRISTMAS, DUNGEONS, VIKINGS, MIDDLEAGES [Added: December 5, 2026] + GUNPOWDER, SIEGE [Added: November 14, 2026]), every other code moved to the expired table (the NAVAL trio, HALLOWEEN, ROME, CLASSES, COSMETIC 2,500, GUILDFIX, the October batch, the contested seven and D0ggy103); the third independent owner carrying the four new codes',
  S26: 'UrGameTips — updated 2026-12-01: working list still three codes (@D0ggy103, GUNPOWDER, SIEGE); expired table only COMMANDER + SHIELDBREAKER — still the only current source listing @D0ggy103 as working; registered as a holdout source; no Christmas codes',
  S27: 'commandanarmy.blog — evidence-curated aggregator; codes page still dated 2026-11-20 (read window 2026-10-19 to 2026-11-17), site snapshot refreshed 2026-12-01: 16 codes confirmed active by 2+ dated trackers — GUNPOWDER/SIEGE (logged 11-14 via Beebom 11-14 + RareTip 11-15 + Blox Code Hub 11-17), the NAVAL trio, HALLOWEEN, ROME, CLASSES, COSMETIC 2,500, GUILDFIX 5k (PCGamesN the lone dissenter) and the October batch; 15 retired, zero single-source; its Roblox Virtual Events API tracking shows the CHRISTMAS EVENT window 2026-12-05 to 12-12 now live — the four new codes are not in its matrix yet',
  S28: 'BloxInformer wiki (bloxinformer.com/wikis/command-an-army/codes, maker of the Codes Hunter extension) — page undated, read 2026-12-07: Active is ONLY GUNPOWDER and SIEGE (both NEW); the Inactive table of 21 sweeps in the NAVAL trio, HALLOWEEN, ROME, CLASSES, COSMETIC 2.5k, GUILDFIX 5k, the October batch and the older codes — the mass-expiry sweep holds; no Christmas codes yet',
  S29: 'YouTube community videos, Christmas Update window ~2026-12-05 (community source, E4): "MASSIVE UPDATE! Christmas Update & 4 NEW Codes in Command An Army" (shorts), "New Dungeons, Crusaders And Vikings! Also Maids?! (NEW Codes)" printing MIDDLEAGES — 2500 Gems + 10 Skill Crystals, and a codes video tested 2026-12-05 — corroborate the four-code Christmas drop and the 2,500 Gems + 10 Skill Crystals amount',
} as const;

export const codes: ArmyCode[] = [
  {
    code: 'CHRISTMAS',
    reward: '2,500 Gems, 10 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'NEW this week — first week. Dropped with the Christmas Event whose official window (2026-12-05 to 12-12, tracked via the Roblox Virtual Events API by S27) opened 12-05. Three independent editorial owners carry it with identical amounts: S7 (Destructoid, refreshed 12-05, flagged New), S25 (MrGuider, refreshed 12-05, Added December 5) and S18 (Roblox Den, re-fetched 12-07, page last-checked 12-06 — one of four just-released codes at 2,500 Gems + 10 Skill Crystals, marked Active and confirmed working by Roblox Den users per its own table; raw HTML cross-checked). Community videos from the window (S29, E4) corroborate the four-code Christmas drop. No source lists it expired. GameMeta has no in-game access — not verified.',
    lastVerified: '2026-12-07',
    sources: ['S7', 'S18', 'S25', 'S29'],
  },
  {
    code: 'DUNGEONS',
    reward: '2,500 Gems, 10 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'NEW this week — first week, same Christmas-window drop as CHRISTMAS (official event window 2026-12-05 to 12-12 per the S27 API tracking). The same three independent editorial owners agree on the exact bundle: S7 (Destructoid, 12-05, New), S25 (MrGuider, 12-05, Added December 5) and S18 (Roblox Den, 12-06, Active, confirmed working by users) — all print 2,500 Gems + 10 Skill Crystals. The name matches the dungeon content creators showcase in the window (S29, E4) — context, not confirmed patch content. No source lists it expired. Not verified in game by GameMeta.',
    lastVerified: '2026-12-07',
    sources: ['S7', 'S18', 'S25', 'S29'],
  },
  {
    code: 'VIKINGS',
    reward: '2,500 Gems, 10 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'NEW this week — first week, same Christmas-window drop as CHRISTMAS (official event window 2026-12-05 to 12-12 per the S27 API tracking). The same three independent editorial owners agree on the exact bundle: S7 (Destructoid, 12-05, New), S25 (MrGuider, 12-05, Added December 5) and S18 (Roblox Den, 12-06, Active, confirmed working by users) — all print 2,500 Gems + 10 Skill Crystals. The Viking theme appears in window creator coverage (S29, E4) — context, not confirmed patch content. No source lists it expired. Not verified in game by GameMeta.',
    lastVerified: '2026-12-07',
    sources: ['S7', 'S18', 'S25', 'S29'],
  },
  {
    code: 'MIDDLEAGES',
    reward: '2,500 Gems, 10 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'NEW this week — first week, same Christmas-window drop as CHRISTMAS (official event window 2026-12-05 to 12-12 per the S27 API tracking). The same three independent editorial owners agree on the exact bundle: S7 (Destructoid, 12-05, New), S25 (MrGuider, 12-05, Added December 5) and S18 (Roblox Den, 12-06, Active, confirmed working by users) — all print 2,500 Gems + 10 Skill Crystals; the S29 creator video independently prints MIDDLEAGES — 2500 Gems + 10 Skill Crystals (E4). No source lists it expired. Not verified in game by GameMeta.',
    lastVerified: '2026-12-07',
    sources: ['S7', 'S18', 'S25', 'S29'],
  },
  {
    code: 'GUNPOWDER',
    reward: '3,500 Gems, 15 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Fourth week, no change in amounts. Carried by ten-plus independent owners with identical figures, now including the fresh December reads: S2 (Beebom, 11-14, NEW), S3 (TryHardGuides, November [Gunpowder] edition), S4 (GamesRadar+, 12-01, latest!), S6 (ProGameGuides, 11-19, NEW), S7 (Destructoid, 12-05, New), S10 (Radio Times, 11-25, NEW!), S14 (Pocket Tactics, 12-04), S17 (PCGamesN, standing 11-20, new!), S18 (Roblox Den, 12-06, Active), S25 (MrGuider, 12-05), S27 (commandanarmy.blog matrix, logged 11-14) and S28 (BloxInformer, read 12-07, NEW), plus holdout grabs S20 (11-24) and S26 (12-01). Every print agrees on 3,500 Gems + 15 Skill Crystals. The four new Christmas-window codes (CHRISTMAS/DUNGEONS/VIKINGS/MIDDLEAGES) now headline the active lists at S7/S18/S25, but none of them displaces GUNPOWDER as the largest single payout.',
    lastVerified: '2026-12-07',
    sources: ['S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S14', 'S17', 'S18', 'S20', 'S25', 'S26', 'S27', 'S28'],
  },
  {
    code: 'SIEGE',
    reward: '3,000 Gems, 12 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Fourth week, same window as GUNPOWDER. The same ten-plus independent owners agree on the exact bundle — S2 (11-14, NEW), S3 (November [Gunpowder] edition), S4 (12-01), S6 (11-19, NEW), S7 (12-05, New), S10 (11-25, NEW!), S14 (12-04), S17 (standing 11-20, new!), S18 (12-06, Active), S25 (12-05), S27 (logged 11-14) and S28 (read 12-07, NEW) — all printing 3,000 Gems + 12 Skill Crystals; the S24 YouTube shorts clip from the Siege window independently prints "siege — 3000 Gems & 12 Skill Crystals" (community source, E4). Same theme caveat as GUNPOWDER: context, not confirmed patch content.',
    lastVerified: '2026-12-07',
    sources: ['S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S14', 'S17', 'S18', 'S24', 'S25', 'S26', 'S27', 'S28'],
  },
  {
    code: 'NAVAL',
    reward: '2,500 Gems, 10 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Fifth week. Fresh active reads hold at ten: S1 (11-11), S2 (11-14), S3 (November [Gunpowder] edition), S4 (GamesRadar+, 12-01), S10 (11-25), S14 (Pocket Tactics, 12-04), S17 (standing 11-20), S18 (Roblox Den, 12-06, Active), S19 (11-19) and the S27 matrix (confirmed by 2+ dated trackers); amounts unchanged at 2,500 Gems + 10 Skill Crystals. STATUS CONFLICT as of 2026-12-07: the expired side gained a fourth owner — S25 (MrGuider, 12-05) joined S6 (11-19), S7 (12-05) and S28 (read 12-07) — but the fresh split holds at 10 active vs 4 expired. Not adjudicated; maintained reported_active on the fresh-read majority; flagged again.',
    lastVerified: '2026-12-07',
    sources: ['S1', 'S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S14', 'S17', 'S18', 'S19', 'S27', 'S28'],
  },
  {
    code: 'SPARTANSARESOBACK',
    reward: '2,500 Gems, 10 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Fifth week, same window as NAVAL. The same ten fresh active reads — S1 (11-11), S2 (11-14), S3 (November [Gunpowder] edition), S4 (12-01), S10 (11-25), S14 (12-04), S17 (standing 11-20), S18 (12-06, Active), S19 (11-19) and the S27 matrix — amounts unchanged. STATUS CONFLICT as of 2026-12-07: S25 (MrGuider, 12-05) joined S6 (11-19), S7 (12-05) and S28 (read 12-07) on the expired side (10 vs 4 fresh). Not adjudicated; maintained reported_active on the fresh-read majority; flagged again.',
    lastVerified: '2026-12-07',
    sources: ['S1', 'S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S14', 'S17', 'S18', 'S19', 'S27', 'S28'],
  },
  {
    code: 'BUFFED',
    reward: '2,500 Gems, 6 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Fifth week, same window as NAVAL and SPARTANSARESOBACK. The same ten fresh active reads — S1 (11-11), S2 (11-14), S3 (November [Gunpowder] edition), S4 (12-01), S10 (11-25), S14 (12-04), S17 (standing 11-20), S18 (12-06, Active), S19 (11-19) and the S27 matrix — amounts unchanged at 2,500 Gems + 6 Skill Crystals. STATUS CONFLICT as of 2026-12-07: S25 (MrGuider, 12-05) joined S6 (11-19), S7 (12-05) and S28 (read 12-07) on the expired side (10 vs 4 fresh). Not adjudicated; maintained reported_active on the fresh-read majority; flagged again.',
    lastVerified: '2026-12-07',
    sources: ['S1', 'S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S14', 'S17', 'S18', 'S19', 'S27', 'S28'],
  },
  {
    code: 'HALLOWEEN',
    reward: '2,500 Gems, 50 Souls',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Sixth week. Fresh active reads hold at eleven: S1 (11-11, flagged time-limited — the event window closed and it says trust the in-game response), S2 (11-14), S3 (November [Gunpowder] edition), S4 (12-01), S10 (11-25), S12 (Eurogamer, 11-03 — prints the code as "HALLOWEENS", treated as that source own typo since the amount matches), S14 (12-04), S17 (standing 11-20), S18 (12-06, Active), S19 (11-19) and the S27 matrix; reward wording holds at 2,500 Gems + 50 Souls. STATUS CONFLICT as of 2026-12-07: S25 (MrGuider, 12-05) joined S6 (11-19), S7 (12-05) and S28 (read 12-07) on the expired side (11 vs 4 fresh). Not adjudicated; maintained reported_active; flagged again.',
    lastVerified: '2026-12-07',
    sources: ['S1', 'S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S27', 'S28'],
  },
  {
    code: 'ROME',
    reward: '3,000 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Sixth week, same window as HALLOWEEN. The same eleven fresh active reads agree on 3,000 Gems — S1 (11-11), S2 (11-14), S3 (November [Gunpowder] edition), S4 (12-01), S10 (11-25), S12 (11-03), S14 (12-04), S17 (standing 11-20), S18 (12-06, Active), S19 (11-19) and the S27 matrix. STATUS CONFLICT as of 2026-12-07: S25 (MrGuider, 12-05) joined S6 (11-19), S7 (12-05) and S28 (read 12-07) on the expired side (11 vs 4 fresh). Not adjudicated; maintained reported_active. The Rome theme remains context, not confirmed patch content.',
    lastVerified: '2026-12-07',
    sources: ['S1', 'S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S27', 'S28'],
  },
  {
    code: 'CLASSES',
    reward: '2,500 Gems, 10 Skill Crystals',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'FLIPPED 2026-12-07 from reported_active under the fresh-read-majority convention (same rule as the GUILDFIX flip). The expired side now counts eight fresh reads — S4 (GamesRadar+, 12-01), S6 (ProGameGuides, 11-19), S7 (Destructoid, 12-05), S14 (Pocket Tactics, 12-04), S18 (Roblox Den, 12-06), S19 (commandanarmy.cc, 11-19), S25 (MrGuider, 12-05) and S28 (BloxInformer, read 12-07) — against six active reads: S1 (11-11), S2 (11-14), S3 (November [Gunpowder] edition), S10 (Radio Times, 11-25), S12 (Eurogamer, 11-03) and the S27 matrix (through 11-17). Every active read predates the 12-01~12-06 sweep; the five newest reads all place it expired. Amount 2,500 Gems + 10 Skill Crystals was never disputed. Flagged for next week — a flip back would need the active side to regain the fresh majority.',
    lastVerified: '2026-12-07',
    sources: ['S1', 'S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S27', 'S28'],
  },
  {
    code: 'COSMETIC',
    reward: '5,000 Gems, 10 Skill Crystals',
    rewardNote: 'Reward amount in conflict — ninth week. The 5,000-Gems side is down to one standing read: S2 (Beebom, 11-14) still prints 5,000 Gems + 10 Skill Crystals; S14 (Pocket Tactics) printed 5,000 through 11-20 but moved COSMETIC to expired on 12-04 without printing an amount. The 2,500-Gems side holds ten reads: S1 (commandanarmy.me, 11-11, "confirmed Oct 29 at 2,500"), S4 (GamesRadar+, 12-01, expired table), S6 (ProGameGuides, 11-19), S7 (Destructoid, 12-05), S10 (Radio Times, 11-25), S12 (Eurogamer, 11-03), S19 (commandanarmy.cc, 11-19), S25 (MrGuider, 12-05), S27 (commandanarmy.blog matrix) and S28 (BloxInformer, read 12-07). S17 (PCGamesN, standing 11-20) still drops COSMETIC from BOTH tables — an omission, not a flip. The 10 Skill Crystals part agrees everywhere except the S11 currency wording. Kept at the originally reported 5,000 in the reward field; not adjudicated.',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'FLIPPED 2026-12-07 on status under the fresh-read-majority convention. Existence was never in doubt; the expired side now counts eight fresh reads — S4 (GamesRadar+, 12-01), S6 (11-19), S7 (Destructoid, 12-05), S14 (Pocket Tactics, 12-04), S18 (Roblox Den, 12-06, Expired per raw HTML — downgraded from last week Check), S19 (11-19), S25 (MrGuider, 12-05) and S28 (read 12-07) — against six active reads: S1 (11-11), S2 (11-14), S3 (November [Gunpowder] edition), S10 (11-25), S12 (11-03) and the S27 matrix (through 11-17), all predating the sweep; S17 still omits the code from both tables. Amount remains contested (see rewardNote). Flagged for next week.',
    lastVerified: '2026-12-07',
    sources: ['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S10', 'S11', 'S12', 'S14', 'S17', 'S18', 'S19', 'S25', 'S27', 'S28'],
  },
  {
    code: 'GUILDFIX',
    reward: '5,000 Gems, 10 Skill Crystals',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'STATUS CONTESTED — third week at reported_expired under the fresh-read-majority convention. Expired side now TEN fresh reads: S4 (GamesRadar+, 12-01), S6 (ProGameGuides, 11-19), S7 (Destructoid, 12-05), S12 (Eurogamer, 11-03), S14 (Pocket Tactics, 12-04), S17 (PCGamesN, standing 11-20), S18 (Roblox Den, 12-06), S19 (commandanarmy.cc, 11-19), S25 (MrGuider, 12-05) and S28 (BloxInformer, read 12-07). Active side down to four: S1 (commandanarmy.me, 11-11 — three other trackers carry it live per its own note), S2 (Beebom, 11-14), S10 (Radio Times, 11-25) and the S27 matrix (confirmed by 2+ dated trackers through 11-17, PCGamesN the lone dissenter). Last week the split was 8 vs 5; this week it widened to 10 vs 4 — the December refreshes (S4/S14/S25) all swept it to expired. Still a documented conflict — flagged again for next week; a flip back would need the active side to regain the fresh majority.',
    lastVerified: '2026-12-07',
    sources: ['S1', 'S2', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S25', 'S27', 'S28'],
  },
  {
    code: 'SATURDAY',
    reward: '1,000 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 3-window code — the LAST October-batch code still standing. Fresh active reads hold at ten: S1 (11-11), S2 (11-14), S3 (November [Gunpowder] edition), S4 (GamesRadar+, 12-01), S10 (11-25), S12 (Eurogamer, 11-03), S14 (Pocket Tactics, 12-04), S17 (standing 11-20), S18 (Roblox Den, 12-06, Active per raw HTML) and the S27 matrix; amount 1,000 Gems consistent. STATUS CONFLICT as of 2026-12-07: the expired side is five fresh reads — S6 (11-19), S7 (12-05), S19 (11-19), S25 (12-05) and S28 (read 12-07) — 10 active vs 5 expired. Its five batch siblings (OCTOBER3/UPDATE3/MONGOLS/LAESTRYGONIAN/SKILLTREE) all flipped to reported_expired this week; SATURDAY holds on S4/S14/S18 carrying it active in December. Not adjudicated; maintained reported_active on the majority; flagged again.',
    lastVerified: '2026-12-07',
    sources: ['S1', 'S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S27', 'S28'],
  },
  {
    code: 'OCTOBER3',
    reward: '1,000 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'FLIPPED 2026-12-07 from reported_active under the fresh-read-majority convention. Expired side now seven fresh reads — S4 (GamesRadar+, 12-01), S6 (11-19), S7 (Destructoid, 12-05), S14 (Pocket Tactics, 12-04), S19 (11-19), S25 (MrGuider, 12-05) and S28 (read 12-07) — against six active reads: S1 (11-11), S2 (11-14), S3 (November [Gunpowder] edition), S10 (11-25), S12 (11-03) and the S27 matrix (through 11-17), all predating the 12-01~12-06 sweep; S18 (Roblox Den, 12-06) marks it Check (uncertain). Amount 1,000 Gems was consistent everywhere while active. Flagged for next week.',
    lastVerified: '2026-12-07',
    sources: ['S1', 'S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S27', 'S28'],
  },
  {
    code: 'UPDATE3',
    reward: '700 Gems, 2 Skill Crystals',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'FLIPPED 2026-12-07 from reported_active under the fresh-read-majority convention. Expired side now seven fresh reads — S4 (GamesRadar+, 12-01), S6 (11-19), S7 (Destructoid, 12-05), S14 (Pocket Tactics, 12-04), S19 (11-19), S25 (MrGuider, 12-05) and S28 (read 12-07) — against six active reads: S1 (11-11), S2 (11-14), S3 (November [Gunpowder] edition), S10 (11-25), S12 (11-03) and the S27 matrix (through 11-17), all predating the 12-01~12-06 sweep; S18 (Roblox Den, 12-06) marks it Check (uncertain). Amounts (700 Gems + 2 Skill Crystals) were consistent everywhere while active. Flagged for next week.',
    lastVerified: '2026-12-07',
    sources: ['S1', 'S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S27', 'S28'],
  },
  {
    code: 'MONGOLS',
    reward: '1,000 Gems, 2 Skill Crystals',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'FLIPPED 2026-12-07 from reported_active under the fresh-read-majority convention. Expired side now seven fresh reads — S4 (GamesRadar+, 12-01), S6 (11-19), S7 (Destructoid, 12-05), S14 (Pocket Tactics, 12-04), S19 (11-19), S25 (MrGuider, 12-05) and S28 (read 12-07) — against six active reads: S1 (11-11), S2 (11-14), S3 (November [Gunpowder] edition), S10 (11-25), S12 (11-03) and the S27 matrix (through 11-17), all predating the 12-01~12-06 sweep; S18 (Roblox Den, 12-06) marks it Check (uncertain). Amounts (1,000 Gems + 2 Skill Crystals) were consistent everywhere while active. Flagged for next week.',
    lastVerified: '2026-12-07',
    sources: ['S1', 'S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S27', 'S28'],
  },
  {
    code: 'LAESTRYGONIAN',
    reward: '700 Gems, 2 Skill Crystals',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'FLIPPED 2026-12-07 from reported_active under the fresh-read-majority convention. Expired side now seven fresh reads — S4 (GamesRadar+, 12-01), S6 (11-19), S7 (Destructoid, 12-05), S14 (Pocket Tactics, 12-04), S19 (11-19), S25 (MrGuider, 12-05) and S28 (read 12-07) — against six active reads: S1 (11-11), S2 (11-14), S3 (November [Gunpowder] edition), S10 (11-25), S12 (11-03) and the S27 matrix (through 11-17), all predating the 12-01~12-06 sweep; S18 (Roblox Den, 12-06) marks it Check (uncertain). Amounts (700 Gems + 2 Skill Crystals) were consistent everywhere while active. Flagged for next week.',
    lastVerified: '2026-12-07',
    sources: ['S1', 'S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S27', 'S28'],
  },
  {
    code: 'SKILLTREE',
    reward: '5 Skill Crystals',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'FLIPPED 2026-12-07 from reported_active under the fresh-read-majority convention. Expired side now seven fresh reads — S4 (GamesRadar+, 12-01), S6 (11-19), S7 (Destructoid, 12-05), S14 (Pocket Tactics, 12-04), S19 (11-19), S25 (MrGuider, 12-05) and S28 (read 12-07) — against six active reads: S1 (11-11), S2 (11-14), S3 (November [Gunpowder] edition), S10 (11-25), S12 (11-03) and the S27 matrix (through 11-17), all predating the 12-01~12-06 sweep; S18 (Roblox Den, 12-06) marks it Check (uncertain). 5 Skill Crystals was consistent everywhere, no Gems component reported by any source. Flagged for next week.',
    lastVerified: '2026-12-07',
    sources: ['S1', 'S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S27', 'S28'],
  },
  {
    code: 'RELEASE',
    reward: '500 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Holding; flipped 2026-10-19. The expired side stays unanimous among fresh editorial sources and now counts ten: S4 (11-16), S6 (ProGameGuides, 11-19), S7 (Destructoid, 11-23), S10 (Radio Times, 11-25), S12 (Eurogamer, 11-03), S14 (11-20), S17 (11-20), S18 (Roblox Den, 11-28), S19 (11-19), S25 (MrGuider, 12-05 — left the grab-bag camp and now lists it expired) and S28 (BloxInformer, read 12-07). Holdouts listing it active: S2 (11-14, still grab-bag), S3 (November [Gunpowder] edition, still grab-bag) and the S20 (11-24)/S22 grab-bags; S26 (12-01) dropped it from its working list entirely. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-12-07',
    sources: ['S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S20', 'S22', 'S25', 'S26', 'S28'],
  },
  {
    code: 'WAR',
    reward: '500 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Same flip as RELEASE (2026-10-19); holding. Expired per S4 (11-16), S6 (ProGameGuides, 11-19), S7 (Destructoid, 11-23), S10 (Radio Times, 11-25), S12 (Eurogamer, 11-03), S14 (11-20), S17 (11-20), S18 (Roblox Den, 11-28), S19 (11-19), S25 (MrGuider, 12-05 — left the grab-bag camp and now lists it expired) and S28 (BloxInformer, read 12-07). Holdouts listing it active: S2 (11-14, still grab-bag), S3 (November [Gunpowder] edition, still grab-bag) and the S20 (11-24)/S22 grab-bags; S26 (12-01) dropped it from its working list entirely. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-12-07',
    sources: ['S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S20', 'S22', 'S25', 'S26', 'S28'],
  },
  {
    code: 'OPTIMIZE',
    reward: '700 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Same flip as RELEASE (2026-10-19); holding. Expired per S4 (11-16), S6 (ProGameGuides, 11-19), S7 (Destructoid, 11-23), S10 (Radio Times, 11-25), S12 (Eurogamer, 11-03), S14 (11-20), S17 (11-20), S18 (Roblox Den, 11-28), S19 (11-19), S25 (MrGuider, 12-05 — left the grab-bag camp and now lists it expired) and S28 (BloxInformer, read 12-07). Holdouts listing it active: S2 (11-14, still grab-bag), S3 (November [Gunpowder] edition, still grab-bag) and the S20 (11-24)/S22 grab-bags; S26 (12-01) dropped it from its working list entirely. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-12-07',
    sources: ['S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S20', 'S22', 'S25', 'S26', 'S28'],
  },
  {
    code: 'RANKED',
    reward: '300 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Update 2 code (Ranked mode). Same flip as RELEASE (2026-10-19); holding. Expired per S4 (11-16), S6 (ProGameGuides, 11-19), S7 (Destructoid, 11-23), S10 (Radio Times, 11-25), S12 (Eurogamer, 11-03), S14 (11-20), S17 (11-20), S18 (Roblox Den, 11-28), S19 (11-19), S25 (MrGuider, 12-05 — left the grab-bag camp and now lists it expired) and S28 (BloxInformer, read 12-07). Holdouts listing it active: S2 (11-14, still grab-bag), S3 (November [Gunpowder] edition, still grab-bag) and the S20 (11-24)/S22 grab-bags; S26 (12-01) dropped it from its working list entirely. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-12-07',
    sources: ['S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S20', 'S22', 'S25', 'S26', 'S28'],
  },
  {
    code: 'GUILD',
    reward: '300 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Update 2 code (Guilds). Same flip as RELEASE (2026-10-19); holding. Expired per S4 (11-16), S6 (ProGameGuides, 11-19), S7 (Destructoid, 11-23), S10 (Radio Times, 11-25), S12 (Eurogamer, 11-03), S14 (11-20), S17 (11-20), S18 (Roblox Den, 11-28), S19 (11-19), S25 (MrGuider, 12-05 — left the grab-bag camp and now lists it expired) and S28 (BloxInformer, read 12-07). Holdouts listing it active: S2 (11-14, still grab-bag), S3 (November [Gunpowder] edition, still grab-bag) and the S20 (11-24)/S22 grab-bags; S26 (12-01) dropped it from its working list entirely. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-12-07',
    sources: ['S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S20', 'S22', 'S25', 'S26', 'S28'],
  },
  {
    code: 'PARRY',
    reward: '300 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Update 2 code (Parry mechanic). Same flip as RELEASE (2026-10-19); holding. Expired per S4 (11-16), S6 (ProGameGuides, 11-19), S7 (Destructoid, 11-23), S10 (Radio Times, 11-25), S12 (Eurogamer, 11-03), S14 (11-20), S17 (11-20), S18 (Roblox Den, 11-28), S19 (11-19), S25 (MrGuider, 12-05 — left the grab-bag camp and now lists it expired) and S28 (BloxInformer, read 12-07). Holdouts listing it active: S2 (11-14, still grab-bag), S3 (November [Gunpowder] edition, still grab-bag) and the S20 (11-24)/S22 grab-bags; S26 (12-01) dropped it from its working list entirely. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-12-07',
    sources: ['S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S20', 'S22', 'S25', 'S26', 'S28'],
  },
  {
    code: 'RAPIER',
    reward: '300 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Update 2 code (Rapier class). Same flip as RELEASE (2026-10-19); holding. Expired per S4 (11-16), S6 (ProGameGuides, 11-19), S7 (Destructoid, 11-23), S10 (Radio Times, 11-25), S12 (Eurogamer, 11-03), S14 (11-20), S17 (11-20), S18 (Roblox Den, 11-28), S19 (11-19), S25 (MrGuider, 12-05 — left the grab-bag camp and now lists it expired) and S28 (BloxInformer, read 12-07). Holdouts listing it active: S2 (11-14, still grab-bag), S3 (November [Gunpowder] edition, still grab-bag) and the S20 (11-24)/S22 grab-bags; S26 (12-01) dropped it from its working list entirely. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-12-07',
    sources: ['S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S20', 'S22', 'S25', 'S26', 'S28'],
  },
  {
    code: '1MVISITS',
    reward: '1,000 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E4',
    evidence: 'Single source throughout; the sole source self-flipped. S1 (commandanarmy.me) fresh 2026-11-03 read on its gems-farming guide now lists 1MVISITS among the codes "expired and not worth typing" — flipped from reported_active to reported_expired on that self-flip. The S1 /codes page (11-11) records the September pool as retired between 10-19 and 10-26 without re-listing this code. Still single-source (E4); absent from every current editorial list (S2, S4, S6, S7, S14, S17). No new information this week (checked 2026-12-07).',
    lastVerified: '2026-12-07',
    sources: ['S1'],
  },
  {
    code: 'credits',
    reward: '1,000 Gems',
    rewardNote: 'Reward disputed — S1 says sources disagree on the exact amount. Verify in game.',
    status: 'reported_expired',
    evidenceLevel: 'E4',
    evidence: 'Single source throughout; the sole source self-flipped. S1 (commandanarmy.me) fresh 2026-11-03 read now lists credits among the codes "expired and not worth typing" — flipped from reported_active to reported_expired on that self-flip, reward dispute note retained. The S1 /codes page (11-11) records the September pool as retired between 10-19 and 10-26 without re-listing this code. Still single-source (E4); absent from every current editorial list (S2, S4, S6, S7, S14, S17). No new information this week (checked 2026-12-07).',
    lastVerified: '2026-12-07',
    sources: ['S1'],
  },
  {
    code: 'Humvi',
    reward: null,
    status: 'unknown',
    evidenceLevel: 'unknown',
    evidence: 'Appears in S1 with no status or reward — we do not guess. The S1 fresh 2026-11-03 read also marks Humvi expired, but with no corroborating source and no reward or status detail anywhere, the entry stays unknown rather than guessed. No new information this week (checked 2026-12-07).',
    lastVerified: '2026-12-07',
    sources: ['S1'],
  },
];

export const expiredCodes: ExpiredCode[] = [
  { code: 'SORRY', note: 'Flipped to expired in the Update 2 window: S11 (GameRant, 09-26) and S12 (Eurogamer, 09-26) both list it as expired. Re-confirmed this week by S2 (11-14), S4 (11-16), S6 (ProGameGuides, 11-19), S7 (11-23), S10 (11-25), S12 (11-03), S14 (11-20), S17 (11-20), S18 (11-28) and S28 (read 11-30). Pre-update sources had it active at 1,000 Gems (reward disputed — S7 said 500 Gems). S13 (09-23), S3 and S22 still list it active — stale/grab-bag; S25 (MrGuider, 12-05) moved it to expired. Two-plus independent post-update sources agree; E3.' },
  { code: 'CONQUER', note: 'Flipped to expired post-Update 2: S11 (09-26) and S12 (09-26) both list it as expired. Re-confirmed this week by S2 (11-14), S4 (11-16), S6 (ProGameGuides, 11-19), S7 (11-23), S10 (11-25), S12 (11-03), S14 (11-20), S17 (11-20), S18 (11-28) and S28 (read 11-30). S13 (09-23), S3, S20 (11-24) and S22 still list it active — stale/grab-bag; S25 (MrGuider, 12-05) moved it to expired. E3.' },
  { code: 'SHIELDBREAKER', note: 'Flipped to expired post-Update 2: S11 (09-26) and S12 (09-26) both list it as expired. Re-confirmed this week by S2 (11-14), S4 (11-16), S6 (ProGameGuides, 11-19), S7 (11-23), S10 (11-25), S12 (11-03), S14 (11-20), S17 (11-20), S18 (11-28) and S28 (read 11-30); S26 (11-20) also lists it expired. S13 (09-23), S3, S20 (11-24) and S22 still list it active — stale/grab-bag; S25 (MrGuider, 12-05) moved it to expired. E3.' },
  { code: 'COMMANDER', note: 'Expired per S11 (GameRant, 09-26) and S14 (Pocket Tactics, 09-29, then standing reads). Re-confirmed this week by S4 (11-16), S6 (ProGameGuides, 11-19), S7 (11-23), S10 (11-25), S11 (11-02), S14 (11-20), S17 (11-20) and S28 (read 11-30); S18 (Roblox Den, 11-28) and S26 (11-20) also list it expired. S13 (09-23), S3, S20 (11-24) and S22 still list it active — stale/grab-bag; S25 (MrGuider, 12-05) moved it to expired. E3.' },
  { code: 'BUGFIX', note: 'S2 (09-14) and S9 (09-12, nine-tracker cross-check) both reported expired; S6/S7 still listed it as active in early September — most likely expired between 09-07 and 09-14. Re-confirmed this week by S2 (11-14), S4 (11-16), S6 (ProGameGuides, 11-19), S7 (11-23), S11 (11-02), S14 (11-20), S17 (11-20) and S18 (11-28). Note: the 10-10 Beebom refresh dropped BUGFIX from its expired table without listing it active — treated as a grab-bag inconsistency, not evidence of revival. S3, S20 (11-24) and S22 still list it active — grab-bag; S25 (MrGuider, 12-05) moved it to expired.' },
  { code: 'LEBALANCE', note: 'Same conflict pattern as BUGFIX: active per S6/S7 (early Sept), expired per S2 (09-14) and S9 (09-12). Re-confirmed this week by S2 (11-14), S4 (11-16), S6 (ProGameGuides, 11-19), S7 (11-23), S11 (11-02), S14 (11-20), S17 (11-20) and S18 (11-28). Same Beebom 10-10 expired-table omission as BUGFIX. S3, S20 (11-24) and S22 still list it active — grab-bag; S25 (MrGuider, 12-05) moved it to expired.' },
  { code: 'D0ggy103', note: 'S2 (09-14) and S9 (09-12) say expired; S7 and S8 still list it as active — conflicting reports, newer-dated sources win. Re-confirmed this week by S2 (11-14), S4 (11-16, explicit @D0ggy103), S6 (ProGameGuides, 11-19), S7 (11-23), S11 (11-02), S14 (11-20), S17 (11-20) and S18 (11-28); S10 (11-25) still omits it from its expired table — an omission, not a revival. HOLDOUT CONFLICT stands as of 2026-12-07: S26 (UrGameTips, 12-01) still lists @D0ggy103 as WORKING — the first entry of its three-code working list; recorded, not adopted. S3, S20 (11-24) and S22 also list it active — grab-bag; S25 (MrGuider, 12-05) moved it to expired.' },
  { code: 'CONQUEST', note: 'S2 (09-14) and S9 (09-12) say expired; S7 and S8 still list it as active — conflicting reports, newer-dated sources win. Re-confirmed this week by S2 (11-14), S4 (11-16), S6 (ProGameGuides, 11-19), S7 (11-23), S11 (11-02), S14 (11-20), S17 (11-20) and S18 (11-28); S10 (11-25) still omits it from its expired table — an omission, not a revival. S3, S20 (11-24) and S22 still list it active — grab-bag; S25 (MrGuider, 12-05) moved it to expired.' },
  { code: '10KGoal', note: 'Status conflict: S2 (09-14) reported expired, while Game Rant (09-09, via S9) reported it as a newly active code and allthings.how still lists it active. Kept expired per the newest dated source; re-confirmed this week by S2 (11-14, still in its expired table); no other fresh source lists it either way. No new information this week (checked 2026-12-07).' },
  { code: 'Trooper', note: 'Expired per S1; single source. S1 fresh 2026-11-03 read still marks it expired ("expired and not worth typing"). No new information this week (checked 2026-12-07).' },
  { code: 'FIXED7', note: 'Expired per S1; single source. S1 fresh 2026-11-03 read still marks it expired. No new information this week (checked 2026-12-07).' },
  { code: 'U1TRAS3CR3T', note: 'Expired per S1; single source. S1 fresh 2026-11-03 read still marks it expired. No new information this week (checked 2026-12-07).' },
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
export const CODES_LAST_VERIFIED = '2026-12-07';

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
