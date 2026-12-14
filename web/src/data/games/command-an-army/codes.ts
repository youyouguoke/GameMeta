/**
 * Command An Army — Codes Reference Data（V1.1 Validation Release）
 *
 * 证据纪律（Release §10-12, §34）：
 * - 绝不标 Working / 100% Active / Guaranteed——除非有对应证据。
 * - 状态只用四级：verified / corroborated / reported / unknown。
 * - 两个以上独立信源一致 → corroborated；单一信源 → reported；信源互相矛盾 → 冲突写在该条 code 上。
 * - GameMeta 无游戏内访问权限，verified 级暂不可达——这是事实，不是偷懒。
 *
 * 多源矩阵（2026-12-14 联网复核，Update 10 Winged Hussar/Paladin 窗口——双新码落地，旧码分裂收窄）：
 * S1 commandanarmy.me —— 维持 11-11 版：14 active（NAVAL 三码、HALLOWEEN、ROME、CLASSES、COSMETIC 2,500、GUILDFIX 5k、October 批）；无 12 月新码
 * S2 Beebom —— 12-12 刷新：active 新增 PALADIN/HUSSHUSS（NEW，2,500 Gems + 10 SC）；四圣诞码转普通 active（去 NEW 标）；下方仍全 grab-bag（含 CLASSES/COSMETIC 5k/GUILDFIX 5k/October 批/9 月池）；expired 仍 9
 * S3 TryHardGuides —— 12-06 刷新（标题 [Snowflake] December 2026）：CHRISTMAS/DUNGEONS/VIKINGS [NEW] + GUNPOWDER/SIEGE + grab-bag（NAVAL 三码/HALLOWEEN/ROME/CLASSES/COSMETIC 2.5k/GUILDFIX 5k）；expired 仍空；索引片段在 GUILDFIX 后截断，未见 PALADIN/HUSSHUSS
 * S4 GamesRadar+ —— 12-09 复核、页面 12-10 更新：active 12（四圣诞码 new! + GUNPOWDER/SIEGE + NAVAL 三码 + HALLOWEEN + ROME + SATURDAY）；expired 20；12-09 早于 12-12 新码
 * S5 games.gg —— 实页 12-05 读数维持（8 active：GUNPOWDER/SIEGE/NAVAL 三码/HALLOWEEN/ROME/SATURDAY）；12-14 搜索索引 meta 描述已写 "9 working … including PALADIN, HUSSHUSS and CHRISTMAS"，但实页被 Cloudflare 拦截，仅作索引级 corroboration
 * S6 ProGameGuides —— 维持 11-19 版（搜索标题改 [UPD] 但正文仍 11-19）：active 仅 GUNPOWDER+SIEGE；inactive 28
 * S7 Destructoid —— 12-12 刷新：active 8——新增 PALADIN/HUSSHUSS（New，2.5k Gems + 10 SC）+ 四圣诞码 + GUNPOWDER/SIEGE；expired 28 不变（NAVAL 三码/HALLOWEEN/ROME/CLASSES/COSMETIC/GUILDFIX/October 批含 SATURDAY）
 * S8 commandanarmygame.wiki —— 首页仍 9 working（pre-Siege 形态），stale
 * S10 Radio Times —— 维持 11-25 版（16 active 含 GUILDFIX 5k、COSMETIC 2.5k；expired 11）
 * S11 GameRant —— 未复抓，维持 11-02 版
 * S12 Eurogamer —— 维持 11-03 版（10 working 含 CLASSES/COSMETIC/October 批，HALLOWEENS typo；expired 11 含争议七码）
 * S14 Pocket Tactics —— 维持 12-04 版：active 8（GUNPOWDER/SIEGE/NAVAL 三码/HALLOWEEN/ROME/SATURDAY）；expired 23
 * S17 PCGamesN —— 同 Network N owner（与 S14 计一次）；live 读数恢复至 12-04 版：active 8 同 S14；expired 23（COSMETIC 不再双表遗漏而是明确 expired）
 * S18 Roblox Den —— 12-11 复抓（04:18 UTC）：7 Active（四圣诞码 + GUNPOWDER/SIEGE/BUFFED）+ 9 Check（NAVAL/SPARTANSARESOBACK/HALLOWEEN/ROME 由 Active 降 Check；SATURDAY 由 Active 降 Check；UPDATE3/MONGOLS/LAESTRYGONIAN/OCTOBER3）+ 19 Expired（SKILLTREE 由 Check 转 Expired；CLASSES/COSMETIC/GUILDFIX 维持 Expired）；尚未收录 PALADIN/HUSSHUSS
 * S19 commandanarmy.cc —— 维持 11-19 版（working 五码 = NAVAL 三码+HALLOWEEN+ROME）
 * S25 MrGuider —— 维持 12-05 版（working 6 = 四圣诞码 + GUNPOWDER/SIEGE）
 * S26 UrGameTips —— 12-05 更新：working 7（@D0ggy103 仍列首位 + GUNPOWDER/SIEGE + 四圣诞码 2.5k+10 SC）；expired 仍 2（COMMANDER/SHIELDBREAKER）——D0ggy103 holdout 维持
 * S27 commandanarmy.blog —— 12-12 更新：confirmed active 20（43,900 Gems，纳入四圣诞码）；12-11 competitor recheck 记录 CodesDex（12-10，8 active/28 expired）将四圣诞码转 expired、rbxpedia（12-09）全表省略四圣诞码；尚未收录 PALADIN/HUSSHUSS
 * S28 BloxInformer —— 12-14 复读：Active 6（四圣诞码 NEW + GUNPOWDER/SIEGE）；Inactive 21（NAVAL 三码/HALLOWEEN/ROME/CLASSES/COSMETIC 2.5k/GUILDFIX 5k/October 批含 SATURDAY/SKILLTREE）
 * S30 TechWiser（新 owner）—— 12-12 更新：working 8（PALADIN/HUSSHUSS [new] + 四圣诞码 + GUNPOWDER/SIEGE，均 2.5k+10 SC）；expired 28（NAVAL 三码/HALLOWEEN/ROME/CLASSES/COSMETIC 2.5k/GUILDFIX 5k/October 批/9 月池）
 * S31 SuperCheats（新 owner）—— 12-12 更新：active 8（PALADIN/HUSSHUSS [NEW] + 四圣诞码 + GUNPOWDER/SIEGE，2.5k+10 SC）；expired 27（同大扫，唯 BUFFED 双表均缺——记为遗漏）
 * S32 AllThingsHow（新 owner）—— 12-12 更新：PALADIN/HUSSHUSS（NEW，2,500+10 SC）+ 四圣诞码 working；expired 表空（称无过期码；索引片段未见 GUNPOWDER/SIEGE）
 * S33 YouTube Update 10 社区视频（~12-11/12，E4）——"NEW UPDATE 10 CODES! 5K GEMS + 20 SKILL CRYSTALS!" shorts、"Paladin And Lancer EVOs Are The Best F2P Units! (NEW Codes)"——corroborate PALADIN/HUSSHUSS 双码与单码 2,500 Gems + 10 SC
 * 本周结论：
 * 新增双码：PALADIN/HUSSHUSS——Update 10（Winged Hussar / Paladin）窗口掉落；S2(12-12)/S7(12-12)/S30(12-12)/S31(12-12) 四个独立 editorial owner + S32(12-12)/S5 索引一致印 2,500 Gems + 10 Skill Crystals，S33 社区视频 E4 佐证 → E3 corroborated，reported_active；单码奖励不超 GUNPOWDER（3,500 Gems+15 SC）与 ROME（3,000 Gems 单币种）；
 * 既有码状态零翻转，但三组争议明显收窄：NAVAL/SPARTANSARESOBACK（8 active vs 6~7 expired，S18 12-11 由 Active 降 Check）、HALLOWEEN/ROME（9 vs 6~7，S18 降 Check）、SATURDAY（9 vs 7，S18 降 Check）——12-09~12-12 最新读数两侧几乎对半（GamesRadar+/Beebom active vs Destructoid/TechWiser/SuperCheats expired），按既有 dated-majority 约定维持 reported_active 并标黄旗；
 * 四圣诞码维持 reported_active 第二周：CodesDex(12-10) 转 expired（经 S27 记录）但未成多数——12-12 四家刷新（S2/S7/S30/S31）+ S4(12-09)/S18(12-11)/S28/S26/S27 均列 active；
 * GUILDFIX 维持 reported_expired 第四周：expired 方扩至 11（+S30/S31），active 方剩 4（S1/S2/S10/S27）；
 * CLASSES/COSMETIC（6 vs 10）、OCTOBER3/UPDATE3/MONGOLS/LAESTRYGONIAN（6 vs 9）、SKILLTREE（6 vs 10，S18 Check→Expired）维持 reported_expired；争议七码与 9 月池维持 reported_expired；
 * COSMETIC 金额冲突第十周：5,000 方仍仅 S2(12-12)（S31/S30 均印 2,500 且 expired）；2,500 方 13 源——不裁决，rewardNote 更新；
 * D0ggy103：S26(12-05) 仍列 working（唯一现行 editorial holdout）；1MVISITS/credits 维持 reported_expired（E4）；Humvi 维持 unknown；
 * PATCH（姊妹数据 halloween/escapes.ts）：官方新闻页（halloweengame.com/news，12-14 live 读）与 Steam 新闻仍停在 Patch 1.3.0（11-30，控制台 1.030）；11-13 Community Update 预告的 12 月小型修复/平衡补丁截至 12-14 尚未上线；escapes.ts 路线事实仍未对 1.1.x~1.3.0 复验，PATCH_VERSION 维持 1.0.2。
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
  S1: 'commandanarmy.me — /codes page last updated 2026-11-11 (standing this week): 14 active (NAVAL trio, HALLOWEEN flagged time-limited, ROME, CLASSES, COSMETIC at 2,500 "confirmed Oct 29", GUILDFIX 5k still active, the October batch); no December codes (page predates GUNPOWDER/SIEGE); the September pool is recorded as retired between 10-19 and 10-26. The 11-03 farming-guide read still stands for 1MVISITS/credits/Humvi/Trooper/FIXED7/U1TRAS3CR3T (marked expired)',
  S2: 'Beebom codes list — refreshed 2026-12-12 (was 11-14): adds PALADIN and HUSSHUSS at the top at 2,500 Gems + 10 Skill Crystals each (both flagged NEW); the four 12-05 Christmas codes stay active with NEW tags dropped; GUNPOWDER (3,500 + 15) and SIEGE (3,000 + 12) follow; below that it remains a full grab-bag (NAVAL trio, HALLOWEEN, ROME, CLASSES, COSMETIC at 5,000 Gems + 10 Skill Crystals, GUILDFIX 5k, the October batch, RANKED/GUILD/PARRY/RAPIER/OPTIMIZE/WAR/RELEASE); expired table still 9 (SHIELDBREAKER/CONQUER/COMMANDER/SORRY/BUGFIX/LEBALANCE/10KGoal/D0ggy103/CONQUEST)',
  S3: 'Try Hard Guides — refreshed 2026-12-06 (title now Command An Army Codes [Snowflake] (December 2026)): search-index read lists CHRISTMAS, DUNGEONS and VIKINGS (NEW), then GUNPOWDER (3,500 + 15), SIEGE (3,000 + 12) and the grab-bag through NAVAL trio, HALLOWEEN, ROME, CLASSES, COSMETIC at 2,500 Gems + 10 Skill Crystals and GUILDFIX 5k; expired table still says zero expired codes; the indexed snippet truncates after GUILDFIX so MIDDLEAGES, the October batch and PALADIN/HUSSHUSS are not confirmed from this read',
  S4: 'GamesRadar+ — disclaimer dated 2026-12-09 (page live-read 2026-12-14 shows last updated December 10, 2026): active list holds 12 — CHRISTMAS, DUNGEONS, VIKINGS and MIDDLEAGES (all still tagged new! at 2,500 Gems + 10x Skill Crystals), GUNPOWDER (3,500 + 15), SIEGE (3,000 + 12), the NAVAL trio, HALLOWEEN, ROME and SATURDAY; expired table holds 20 — CLASSES, COSMETIC (2,500 + 10), GUILDFIX (5,000 + 10), LAESTRYGONIAN, UPDATE3, MONGOLS, SKILLTREE, OCTOBER3 and the September pool; PALADIN/HUSSHUSS not yet added (read predates the 12-12 drop)',
  S5: 'games.gg — direct page fetch blocked by Cloudflare this week; standing table read remains 2026-12-05 (8 working: GUNPOWDER 3,500 + 15 newest, SIEGE 3,000 + 12, ROME 3,000, NAVAL trio, HALLOWEEN 2,500 + 50 Souls, SATURDAY 1,000; 8 expired). The 2026-12-14 search-index meta description now reads "Get all 9 working Command an Army codes for December 2026, including PALADIN, HUSSHUSS and CHRISTMAS" — recorded as index-only corroboration, not a full-table read',
  S6: 'Pro Game Guides — refreshed 2026-11-19 (standing this week; search title changed to [UPD] but the body still reads November 19): active list is ONLY GUNPOWDER (3.5k Gems + 15 Skill Crystals, NEW) and SIEGE (3k Gems + 12 Skill Crystals, NEW); inactive table expanded to 28 — the NAVAL trio, HALLOWEEN, ROME, the whole October batch incl SATURDAY, the contested seven and every older code swept in',
  S7: 'Destructoid — updated 2026-12-12 ("We looked for new codes!", was 12-05): active list now 8 — PALADIN and HUSSHUSS (both flagged New at 2.5k Gems + 10 Skill Crystals), CHRISTMAS, DUNGEONS, VIKINGS and MIDDLEAGES (New tags dropped, still active at 2.5k + 10), GUNPOWDER (3.5k + 15) and SIEGE (3k + 12); expired table unchanged at 28 — the NAVAL trio, HALLOWEEN, ROME, CLASSES, COSMETIC, GUILDFIX, the whole October batch incl SATURDAY and the September pool (COMMANDER still omitted from the expired table)',
  S8: 'commandanarmygame.wiki — fan wiki; homepage re-read 2026-12-14 still shows 9 working codes (a pre-Siege shape) — stale for the current window',
  S9: 'commandanarmycodes.wiki — cross-checks nine trackers, last checked 2026-09-12 (stale)',
  S10: 'Radio Times — republished 2026-11-25 (standing this week): carries GUNPOWDER (3,500 Gems + 15 Skill Crystals, NEW!) and SIEGE (3,000 Gems + 12 Skill Crystals, NEW!); 16 active including the NAVAL trio, HALLOWEEN, ROME, COSMETIC 2.5k, CLASSES, GUILDFIX 5k still active, LAESTRYGONIAN, UPDATE3, MONGOLS, SKILLTREE, OCTOBER3, SATURDAY; expired 11 unchanged (RANKED/GUILD/PARRY/RAPIER/OPTIMIZE/WAR/RELEASE/SORRY/CONQUER/SHIELDBREAKER/COMMANDER)',
  S11: 'GameRant — refreshed 2026-11-02 (not re-fetched this week): active list includes CLASSES onward; expired lists GUILDFIX (5k Gems + 10 Skill Crystals) plus the contested seven and every older code',
  S12: 'Eurogamer — November 2026 edition, list dated "as of 3rd November 2026" (standing this week): 10 working — prints HALLOWEEN as "HALLOWEENS" (treated as a source typo; amount matches at 2,500 Gems + 50 Souls), ROME 3,000, CLASSES 2,500 + 10 SC, COSMETIC 2,500, LAESTRYGONIAN, UPDATE3, MONGOLS, SKILLTREE, OCTOBER3, SATURDAY; GUILDFIX moved to expired; expired 11 including the contested seven; no NAVAL trio / GUNPOWDER / SIEGE (a pre-Naval read)',
  S13: 'command-an-army.com — updated 2026-09-23; still lists SORRY/CONQUER/SHIELDBREAKER/COMMANDER as active — treated as stale on conflict',
  S14: 'Pocket Tactics — updated 2026-12-04 (standing this week; same Network N owner as S17, counts once): active holds 8 — GUNPOWDER, SIEGE, the NAVAL trio, HALLOWEEN, ROME and SATURDAY; expired table holds 23 — OCTOBER3, LAESTRYGONIAN, UPDATE3, MONGOLS, SKILLTREE, COSMETIC, CLASSES, GUILDFIX and the older codes; no Christmas or Update 10 codes yet',
  S15: 'YouTube creator videos, early October 2026 (community source) — mention MONGOLS/UPDATE3/LAESTRYGONIAN/SKILLTREE code existence; no reward amounts given',
  S16: 'YouTube creator videos, week of 2026-10-12 (community source) — GUILDFIX 5,000 Gems + 10 Skill Crystals; SKILLTREE 5 Skill Crystals; an Archer-class update-window video appeared ~2026-10-17; a November update-codes video appeared 2026-11-07 covering the NAVAL/SPARTANSARESOBACK/BUFFED window',
  S17: 'PCGamesN — same Network N owner as S14 (counts once for independence); live search read this week returns the 2026-12-04 edition (was a stale October cache last week): active holds 8 — GUNPOWDER (3.5k + 15), SIEGE (3k + 12), SPARTANSARESOBACK, BUFFED, NAVAL, HALLOWEEN, ROME and SATURDAY; expired holds 23 — OCTOBER3, LAESTRYGONIAN, UPDATE3, MONGOLS, SKILLTREE, COSMETIC, CLASSES, GUILDFIX and the September pool (COSMETIC is now explicitly expired rather than omitted from both tables)',
  S18: 'Roblox Den — re-fetched 2026-12-11 (page header "last checked 4 hours ago at 04:18AM 12/11/2026"): 7 Active — CHRISTMAS, DUNGEONS, VIKINGS, MIDDLEAGES (2,500 Gems + 10 Skill Crystals), GUNPOWDER, SIEGE and BUFFED; 9 Check — NAVAL, SPARTANSARESOBACK, HALLOWEEN and ROME downgraded from Active to Check, SATURDAY also downgraded from Active to Check, plus UPDATE3, MONGOLS, LAESTRYGONIAN and OCTOBER3; 19 Expired — SKILLTREE moved from Check to Expired alongside CLASSES, COSMETIC, GUILDFIX and the older codes; PALADIN/HUSSHUSS not yet listed on 12-11',
  S19: 'commandanarmy.cc — page dated 2026-11-19 (standing this week): working list is five codes (NAVAL trio + HALLOWEEN + ROME); the October/Update-3 batch (CLASSES, COSMETIC, MONGOLS, LAESTRYGONIAN, UPDATE3, SKILLTREE, SATURDAY, OCTOBER3) and GUILDFIX listed expired',
  S20: 'RoCodes — aggregator, checked 2026-11-24 (standing): still a 30-code grab-bag (every old code listed active incl GUILDFIX and @D0ggy103) — existence cross-checks only',
  S21: 'commandanarmydb.wiki — aggregator, still serving its "Last checked Oct 19, 2026" edition: 9 active (October pool, GUILDFIX 5k active per its matrix) — stale for the current window',
  S22: 'Insider Gaming — surfaced ~2026-11-07: pure grab-bag (SORRY/CONQUER/OPTIMIZE/SHIELDBREAKER/WAR/RELEASE listed active, expired table empty) — registered as a holdout-style source, existence cross-checks only',
  S23: 'CenarioMT (Brazilian gaming site) — surfaced 2026-11-07, not re-fetched this week: corroborates NAVAL/SPARTANSARESOBACK/BUFFED as the November new codes; prints SPARTANSARESOBACK 2,500 Gems + 10 Skill Crystals and BUFFED 2,500 Gems + 6 Skill Crystals',
  S24: 'YouTube community videos, Siege Update window ~2026-11-14 (community source, E4): "GUNPOWDER — ALL NEW SIEGE UPDATE CODES" and a shorts clip "2 NEW Codes in Command an Army! … siege — 3000 Gems & 12 Skill Crystals" — corroborate the Siege Update window theme and the SIEGE amount',
  S25: 'MrGuider — updated 2026-12-05 (standing this week): working list is six codes (CHRISTMAS, DUNGEONS, VIKINGS, MIDDLEAGES [Added: December 5, 2026] + GUNPOWDER, SIEGE [Added: November 14, 2026]); every other code moved to the expired table (the NAVAL trio, HALLOWEEN, ROME, CLASSES, COSMETIC 2,500, GUILDFIX, the October batch, the contested seven and D0ggy103)',
  S26: 'UrGameTips — updated 2026-12-05 (was 12-01): added VIKINGS, DUNGEONS, MIDDLEAGES and CHRISTMAS at 2.5k Gems + 10 Skill Crystals; working list now seven codes (@D0ggy103 still first, GUNPOWDER, SIEGE and the four Christmas codes); expired table still only COMMANDER + SHIELDBREAKER — remains the sole current editorial source listing @D0ggy103 as working',
  S27: 'commandanarmy.blog — evidence-curated aggregator, updated 2026-12-12: 20 confirmed active by 2+ dated trackers (now 43,900 Gems + Skill Crystals; the four 12-05 Christmas codes logged into the confirmed group, plus GUNPOWDER/SIEGE, the NAVAL trio, HALLOWEEN, ROME, CLASSES, COSMETIC 2,500, GUILDFIX 5k and the October batch); 15 retired. Its 2026-12-11 competitor recheck notes CodesDex (updated 12-10, 8 active / 28 expired) moved all four Christmas codes to expired and rbxpedia (checked 12-09) omitted all four entirely; PALADIN/HUSSHUSS are not yet in its matrix',
  S28: 'BloxInformer wiki (bloxinformer.com/wikis/command-an-army/codes, maker of the Codes Hunter extension) — re-read via search index 2026-12-14: Active is now 6 — CHRISTMAS, DUNGEONS, VIKINGS, MIDDLEAGES (all NEW at 2.5k Gems + 10 Skill Crystals) plus GUNPOWDER and SIEGE; the Inactive table of 21 keeps the NAVAL trio, HALLOWEEN, ROME, CLASSES, COSMETIC 2.5k, GUILDFIX 5k, the whole October batch incl SATURDAY and SKILLTREE, and the older codes',
  S29: 'YouTube community videos, Christmas Update window ~2026-12-05 (community source, E4): "MASSIVE UPDATE! Christmas Update & 4 NEW Codes in Command An Army" (shorts), "New Dungeons, Crusaders And Vikings! Also Maids?! (NEW Codes)" printing MIDDLEAGES — 2500 Gems + 10 Skill Crystals, and a codes video tested 2026-12-05 — corroborate the four-code Christmas drop and the 2,500 Gems + 10 Skill Crystals amount',
  S30: 'TechWiser — updated 2026-12-12 (new editorial owner this pass): working list of 8 — PALADIN and HUSSHUSS (flagged new at 2.5k Gems + 10 Skill Crystals), CHRISTMAS, DUNGEONS, VIKINGS, MIDDLEAGES, GUNPOWDER and SIEGE; expired list of 28 — the NAVAL trio, HALLOWEEN, ROME, CLASSES, COSMETIC (2.5k + 10), GUILDFIX (5k + 10), the whole October batch incl SATURDAY and SKILLTREE, and the September pool',
  S31: 'SuperCheats — last updated 2026-12-12 (new editorial owner this pass): active list of 8 — PALADIN and HUSSHUSS (NEW at 2.5k Gems + 10 Skill Crystals), CHRISTMAS, DUNGEONS, VIKINGS, MIDDLEAGES, GUNPOWDER and SIEGE; expired list of 27 — NAVAL, SPARTANSARESOBACK, HALLOWEEN, ROME, CLASSES, COSMETIC, GUILDFIX, the October batch incl SATURDAY and SKILLTREE, and the September pool; BUFFED is omitted from BOTH tables (an omission, not a flip)',
  S32: 'All Things How — updated 2026-12-12 (secondary corroboration): working list prints PALADIN and HUSSHUSS (NEW at 2,500 Gems + 10 Skill Crystals) plus the four Christmas codes; expired section claims no Command An Army codes have expired so far (a grab-bag claim; GUNPOWDER/SIEGE are absent from the indexed snippet, so it is not counted for GUNPOWDER/SIEGE)',
  S33: 'YouTube community videos, Update 10 (Winged Hussar / Paladin) window ~2026-12-11 to 12-12 (community source, E4): shorts clip "NEW UPDATE 10 CODES! 5K GEMS + 20 SKILL CRYSTALS!" (matching two 2,500-Gem + 10-SC codes) and "Paladin And Lancer EVOs Are The Best F2P Units! (NEW Codes)" — corroborate the PALADIN/HUSSHUSS pair and their per-code bundle',
} as const;

export const codes: ArmyCode[] = [
  {
    code: 'PALADIN',
    reward: '2,500 Gems, 10 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'NEW this week — first week. Dropped alongside HUSSHUSS in the Update 10 (Winged Hussar / Paladin) window. Four independent editorial owners refreshed on 2026-12-12 and print the identical bundle: S2 (Beebom, 12-12, flagged NEW), S7 (Destructoid, 12-12, flagged New), S30 (TechWiser, 12-12, flagged new) and S31 (SuperCheats, 12-12, flagged NEW), all at 2,500 Gems + 10 Skill Crystals. Secondary corroboration comes from S32 (AllThingsHow, 12-12) and the S5 (games.gg) 12-14 search-index meta description, plus window creator videos (S33, E4 — a shorts clip prints the pair as 5K Gems + 20 Skill Crystals combined). Roblox Den (12-11) and GamesRadar+ (12-09) predate the drop; no source lists PALADIN expired. GameMeta has no in-game access — not verified.',
    lastVerified: '2026-12-14',
    sources: ['S2', 'S5', 'S7', 'S30', 'S31', 'S32', 'S33'],
  },
  {
    code: 'HUSSHUSS',
    reward: '2,500 Gems, 10 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'NEW this week — first week, same Update 10 (Winged Hussar / Paladin) window as PALADIN. The same four independent editorial owners refreshed on 2026-12-12 agree on the exact bundle — S2 (Beebom, 12-12, NEW), S7 (Destructoid, 12-12, New), S30 (TechWiser, 12-12, new) and S31 (SuperCheats, 12-12, NEW) — all printing 2,500 Gems + 10 Skill Crystals. Corroborated by S32 (AllThingsHow, 12-12), the S5 (games.gg) 12-14 search-index meta description and window creator videos (S33, E4). No source lists HUSSHUSS expired. Not verified in game by GameMeta.',
    lastVerified: '2026-12-14',
    sources: ['S2', 'S5', 'S7', 'S30', 'S31', 'S32', 'S33'],
  },
  {
    code: 'CHRISTMAS',
    reward: '2,500 Gems, 10 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Second week (dropped 12-05 with the official Christmas Event window 2026-12-05 to 12-12 tracked via the S27 Roblox Virtual Events API). Held at reported_active by a wide fresh-read majority: eleven-plus independent editorial owners still list it active — S2 (Beebom, 12-12), S3 (TryHardGuides, 12-06, NEW), S4 (GamesRadar+, 12-09, still tagged new!), S7 (Destructoid, 12-12), S18 (Roblox Den, 12-11, Active), S25 (MrGuider, 12-05), S26 (UrGameTips, 12-05), the S27 matrix (12-12, promoted into confirmed active), S28 (BloxInformer, 12-14, NEW), S30 (TechWiser, 12-12), S31 (SuperCheats, 12-12) and S32 (AllThingsHow, 12-12), plus the S5 index meta; all print 2,500 Gems + 10 Skill Crystals. STATUS CONFLICT: S27 (12-11 recheck) records CodesDex (12-10, 8 active / 28 expired) moving the whole Christmas batch to expired (rbxpedia 12-09 omitted all four); that is a minority dissent against the 12-12 refresh wave, recorded and not adjudicated.',
    lastVerified: '2026-12-14',
    sources: ['S2', 'S3', 'S4', 'S5', 'S7', 'S18', 'S25', 'S26', 'S27', 'S28', 'S29', 'S30', 'S31', 'S32'],
  },
  {
    code: 'DUNGEONS',
    reward: '2,500 Gems, 10 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Second week, same Christmas-window drop as CHRISTMAS (official event window 2026-12-05 to 12-12 per the S27 API tracking). Carried active by eleven-plus independent editorial owners with identical amounts — S2 (12-12), S3 (12-06, NEW), S4 (12-09, new!), S7 (12-12), S18 (12-11, Active), S25 (12-05), S26 (12-05), the S27 matrix (12-12), S28 (12-14, NEW), S30 (12-12), S31 (12-12) and S32 (12-12) — all at 2,500 Gems + 10 Skill Crystals. STATUS CONFLICT: CodesDex (12-10, via the S27 12-11 recheck) lists the four-code Christmas batch expired; minority dissent recorded, not adjudicated. No other source lists it expired. Not verified in game by GameMeta.',
    lastVerified: '2026-12-14',
    sources: ['S2', 'S3', 'S4', 'S7', 'S18', 'S25', 'S26', 'S27', 'S28', 'S29', 'S30', 'S31', 'S32'],
  },
  {
    code: 'VIKINGS',
    reward: '2,500 Gems, 10 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Second week, same Christmas-window drop as CHRISTMAS (official event window 2026-12-05 to 12-12 per the S27 API tracking). Carried active by eleven-plus independent editorial owners with identical amounts — S2 (12-12), S3 (12-06, NEW), S4 (12-09, new!), S7 (12-12), S18 (12-11, Active), S25 (12-05), S26 (12-05), the S27 matrix (12-12), S28 (12-14, NEW), S30 (12-12), S31 (12-12) and S32 (12-12) — all at 2,500 Gems + 10 Skill Crystals. STATUS CONFLICT: CodesDex (12-10, via the S27 12-11 recheck) lists the four-code Christmas batch expired; minority dissent recorded, not adjudicated. Not verified in game by GameMeta.',
    lastVerified: '2026-12-14',
    sources: ['S2', 'S3', 'S4', 'S7', 'S18', 'S25', 'S26', 'S27', 'S28', 'S29', 'S30', 'S31', 'S32'],
  },
  {
    code: 'MIDDLEAGES',
    reward: '2,500 Gems, 10 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Second week, same Christmas-window drop as CHRISTMAS (official event window 2026-12-05 to 12-12 per the S27 API tracking). Carried active by ten-plus independent editorial owners with identical amounts — S2 (12-12), S4 (12-09, new!), S7 (12-12), S18 (12-11, Active), S25 (12-05), S26 (12-05), the S27 matrix (12-12), S28 (12-14, NEW), S30 (12-12), S31 (12-12) and S32 (12-12) — all at 2,500 Gems + 10 Skill Crystals (the S3 indexed snippet truncated before it). STATUS CONFLICT: CodesDex (12-10, via the S27 12-11 recheck) lists the four-code Christmas batch expired; minority dissent recorded, not adjudicated. Not verified in game by GameMeta.',
    lastVerified: '2026-12-14',
    sources: ['S2', 'S4', 'S7', 'S18', 'S25', 'S26', 'S27', 'S28', 'S29', 'S30', 'S31', 'S32'],
  },
  {
    code: 'GUNPOWDER',
    reward: '3,500 Gems, 15 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Fifth week, no change in amounts. Carried by fifteen independent editorial owners with identical figures, including every fresh December read: S2 (Beebom, 12-12), S3 (TryHardGuides, 12-06), S4 (GamesRadar+, 12-09), S5 (games.gg, 12-05, newest), S6 (ProGameGuides, 11-19), S7 (Destructoid, 12-12), S10 (Radio Times, 11-25), the S14/S17 Network N owner (12-04), S18 (Roblox Den, 12-11, Active), S25 (MrGuider, 12-05), S26 (UrGameTips, 12-05), the S27 matrix (12-12), S28 (BloxInformer, 12-14), S30 (TechWiser, 12-12) and S31 (SuperCheats, 12-12), plus holdout grabs S20/S22. Every print agrees on 3,500 Gems + 15 Skill Crystals. The new PALADIN/HUSSHUSS pair (2,500 Gems + 10 SC each) and the Christmas four all sit below GUNPOWDER as the largest single payout; no source lists GUNPOWDER expired.',
    lastVerified: '2026-12-14',
    sources: ['S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S10', 'S14', 'S17', 'S18', 'S20', 'S25', 'S26', 'S27', 'S28', 'S30', 'S31'],
  },
  {
    code: 'SIEGE',
    reward: '3,000 Gems, 12 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Fifth week, same window as GUNPOWDER. The same fifteen independent editorial owners agree on the exact bundle — S2 (12-12), S3 (12-06), S4 (12-09), S5 (12-05), S6 (11-19), S7 (12-12), S10 (11-25), the S14/S17 Network N owner (12-04), S18 (12-11, Active), S25 (12-05), S26 (12-05), the S27 matrix (12-12), S28 (12-14), S30 (12-12) and S31 (12-12), plus holdout grabs S20/S22 — all printing 3,000 Gems + 12 Skill Crystals; the S24 YouTube shorts clip from the Siege window independently prints "siege — 3000 Gems & 12 Skill Crystals" (community source, E4). No source lists SIEGE expired.',
    lastVerified: '2026-12-14',
    sources: ['S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S10', 'S14', 'S17', 'S18', 'S20', 'S24', 'S25', 'S26', 'S27', 'S28', 'S30', 'S31'],
  },
  {
    code: 'NAVAL',
    reward: '2,500 Gems, 10 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Sixth week; STATUS CONFLICT tightening. Dated active reads hold at eight independent owners: S1 (11-11), S2 (Beebom, 12-12), S3 (TryHardGuides, 12-06), S4 (GamesRadar+, 12-09), S10 (Radio Times, 11-25), the S14/S17 Network N owner (12-04), S19 (commandanarmy.cc, 11-19) and the S27 matrix (12-12); amounts unchanged at 2,500 Gems + 10 Skill Crystals. The expired side gained three owners this week — S30 (TechWiser, 12-12) and S31 (SuperCheats, 12-12) joined S6 (11-19), S7 (Destructoid, 12-12), S25 (MrGuider, 12-05) and S28 (BloxInformer, 12-14) at six, with CodesDex (12-10, via the S27 recheck) reported as a seventh — AND S18 (Roblox Den, 12-11) downgraded NAVAL from Active to Check. The freshest 12-09~12-12 reads split almost evenly (4 active vs 4 expired incl CodesDex, plus 1 Check); maintained reported_active on the overall dated count under the existing convention, not adjudicated — yellow flag for next week.',
    lastVerified: '2026-12-14',
    sources: ['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S10', 'S14', 'S17', 'S18', 'S19', 'S25', 'S27', 'S28', 'S30', 'S31'],
  },
  {
    code: 'SPARTANSARESOBACK',
    reward: '2,500 Gems, 10 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Sixth week, same window as NAVAL. Dated active reads hold at eight independent owners — S1 (11-11), S2 (12-12), S3 (12-06), S4 (12-09), S10 (11-25), the S14/S17 Network N owner (12-04), S19 (11-19) and the S27 matrix (12-12) — amounts unchanged. STATUS CONFLICT: S30 (TechWiser, 12-12) and S31 (SuperCheats, 12-12) joined S6 (11-19), S7 (12-12), S25 (12-05) and S28 (12-14) on the expired side (6, plus CodesDex 12-10 via S27), and S18 (Roblox Den, 12-11) downgraded it from Active to Check. Maintained reported_active on the dated count; not adjudicated — yellow flag for next week.',
    lastVerified: '2026-12-14',
    sources: ['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S10', 'S14', 'S17', 'S18', 'S19', 'S25', 'S27', 'S28', 'S30', 'S31'],
  },
  {
    code: 'BUFFED',
    reward: '2,500 Gems, 6 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Sixth week, same window as NAVAL and SPARTANSARESOBACK. Dated active reads hold at eight independent owners — S1 (11-11), S2 (12-12), S3 (12-06), S4 (12-09), S10 (11-25), the S14/S17 Network N owner (12-04), S19 (11-19) and the S27 matrix (12-12) — amounts unchanged at 2,500 Gems + 6 Skill Crystals; S18 (Roblox Den, 12-11) still marks BUFFED Active (the only NAVAL-trio code it did not downgrade to Check). STATUS CONFLICT: S30 (TechWiser, 12-12) joined S6 (11-19), S7 (12-12), S25 (12-05) and S28 (12-14) on the expired side (5); S31 (SuperCheats, 12-12) omits BUFFED from both tables (an omission, not a flip). Maintained reported_active; not adjudicated.',
    lastVerified: '2026-12-14',
    sources: ['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S10', 'S14', 'S17', 'S18', 'S19', 'S25', 'S27', 'S28', 'S30', 'S31'],
  },
  {
    code: 'HALLOWEEN',
    reward: '2,500 Gems, 50 Souls',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Seventh week; STATUS CONFLICT tightening. Dated active reads hold at nine independent owners: S1 (11-11, flagged time-limited), S2 (12-12), S3 (12-06), S4 (12-09), S10 (11-25), S12 (Eurogamer, 11-03 — prints "HALLOWEENS", treated as a source typo since the amount matches), the S14/S17 Network N owner (12-04), S19 (11-19) and the S27 matrix (12-12); reward wording holds at 2,500 Gems + 50 Souls. The expired side gained S30 (TechWiser, 12-12) and S31 (SuperCheats, 12-12) alongside S6 (11-19), S7 (12-12), S25 (12-05) and S28 (12-14) at six (plus CodesDex 12-10 via S27), and S18 (Roblox Den, 12-11) downgraded HALLOWEEN from Active to Check. Maintained reported_active on the dated count; not adjudicated — yellow flag for next week.',
    lastVerified: '2026-12-14',
    sources: ['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S25', 'S27', 'S28', 'S30', 'S31'],
  },
  {
    code: 'ROME',
    reward: '3,000 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Seventh week, same window as HALLOWEEN. Dated active reads hold at nine independent owners agreeing on 3,000 Gems — S1 (11-11), S2 (12-12), S3 (12-06), S4 (12-09), S10 (11-25), S12 (11-03), the S14/S17 Network N owner (12-04), S19 (11-19) and the S27 matrix (12-12). STATUS CONFLICT: S30 (TechWiser, 12-12) and S31 (SuperCheats, 12-12) joined S6 (11-19), S7 (12-12), S25 (12-05) and S28 (12-14) on the expired side (6, plus CodesDex 12-10 via S27), and S18 (Roblox Den, 12-11) downgraded ROME from Active to Check. Maintained reported_active on the dated count; not adjudicated. ROME remains the highest single-unit reported_active reward (mixed bundles excluded from numeric ranking).',
    lastVerified: '2026-12-14',
    sources: ['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S25', 'S27', 'S28', 'S30', 'S31'],
  },
  {
    code: 'CLASSES',
    reward: '2,500 Gems, 10 Skill Crystals',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Holding at reported_expired (flipped 2026-12-07). The expired side widened from eight to ten independent owners with the 12-12 refreshes: S4 (GamesRadar+, 12-09), S6 (ProGameGuides, 11-19), S7 (Destructoid, 12-12), the S14/S17 Network N owner (12-04), S18 (Roblox Den, 12-11), S19 (commandanarmy.cc, 11-19), S25 (MrGuider, 12-05), S28 (BloxInformer, 12-14), S30 (TechWiser, 12-12) and S31 (SuperCheats, 12-12). Six owners still list it active: S1 (11-11), S2 (12-12 grab-bag), S3 (12-06 grab-bag), S10 (11-25), S12 (11-03) and the S27 matrix (12-12). Amount 2,500 Gems + 10 Skill Crystals was never disputed.',
    lastVerified: '2026-12-14',
    sources: ['S1', 'S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S25', 'S27', 'S28', 'S30', 'S31'],
  },
  {
    code: 'COSMETIC',
    reward: '5,000 Gems, 10 Skill Crystals',
    rewardNote: 'Reward amount in conflict — tenth week. The 5,000-Gems side remains a single standing read: S2 (Beebom, 12-12 grab-bag) still prints 5,000 Gems + 10 Skill Crystals. The 2,500-Gems side holds thirteen reads: S1 (commandanarmy.me, 11-11), S3 (TryHardGuides, 12-06), S4 (GamesRadar+, 12-09, expired), S6 (ProGameGuides, 11-19), S7 (Destructoid, 12-12), S10 (Radio Times, 11-25), S12 (Eurogamer, 11-03), S19 (commandanarmy.cc, 11-19), S25 (MrGuider, 12-05), S27 (commandanarmy.blog matrix, 12-12), S28 (BloxInformer, 12-14) and the new 12-12 pair S30 (TechWiser) and S31 (SuperCheats). S17 (PCGamesN, 12-04) now explicitly lists COSMETIC expired. Kept at the originally reported 5,000 in the reward field; not adjudicated.',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Holding at reported_expired (flipped 2026-12-07). Existence was never in doubt; the expired side widened from eight to ten independent owners — S4 (12-09), S6 (11-19), S7 (12-12), the S14/S17 Network N owner (12-04, COSMETIC now explicitly expired), S18 (Roblox Den, 12-11), S19 (11-19), S25 (12-05), S28 (12-14), S30 (TechWiser, 12-12) and S31 (SuperCheats, 12-12) — against six active reads: S1 (11-11), S2 (12-12 grab-bag), S3 (12-06 grab-bag), S10 (11-25), S12 (11-03) and the S27 matrix (12-12). Amount remains contested (see rewardNote).',
    lastVerified: '2026-12-14',
    sources: ['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S10', 'S11', 'S12', 'S14', 'S17', 'S18', 'S19', 'S25', 'S27', 'S28', 'S30', 'S31'],
  },
  {
    code: 'GUILDFIX',
    reward: '5,000 Gems, 10 Skill Crystals',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'STATUS CONTESTED — fourth week at reported_expired under the dated-majority convention. The expired side widened from ten to eleven independent owners with the 12-12 refreshes: S4 (GamesRadar+, 12-09), S6 (ProGameGuides, 11-19), S7 (Destructoid, 12-12), S12 (Eurogamer, 11-03), the S14/S17 Network N owner (12-04), S18 (Roblox Den, 12-11), S19 (commandanarmy.cc, 11-19), S25 (MrGuider, 12-05), S28 (BloxInformer, 12-14), S30 (TechWiser, 12-12) and S31 (SuperCheats, 12-12). The active side stays at four: S1 (commandanarmy.me, 11-11), S2 (Beebom, 12-12 grab-bag), S10 (Radio Times, 11-25) and the S27 matrix (12-12). Last week the split was 10 vs 4 (counting Network N as two); this week it is 11 vs 4 on independent owners — a flip back would need the active side to regain the majority.',
    lastVerified: '2026-12-14',
    sources: ['S1', 'S2', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S25', 'S27', 'S28', 'S30', 'S31'],
  },
  {
    code: 'SATURDAY',
    reward: '1,000 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 3-window code — the LAST October-batch code still standing at reported_active, but the margin narrowed this week. Dated active reads hold at nine independent owners: S1 (11-11), S2 (Beebom, 12-12 grab-bag), S3 (TryHardGuides, 12-06 grab-bag), S4 (GamesRadar+, 12-09), S5 (games.gg, 12-05), S10 (Radio Times, 11-25), S12 (Eurogamer, 11-03), the S14/S17 Network N owner (12-04) and the S27 matrix (12-12); amount 1,000 Gems consistent. STATUS CONFLICT: the expired side gained S30 (TechWiser, 12-12) and S31 (SuperCheats, 12-12), joining S6 (11-19), S7 (12-12), S19 (11-19), S25 (12-05) and S28 (12-14) at seven — AND S18 (Roblox Den, 12-11) downgraded SATURDAY from Active to Check. Maintained reported_active on the dated count (9 vs 7); flagged again.',
    lastVerified: '2026-12-14',
    sources: ['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S25', 'S27', 'S28', 'S30', 'S31'],
  },
  {
    code: 'OCTOBER3',
    reward: '1,000 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Holding at reported_expired (flipped 2026-12-07). The expired side widened from seven to nine independent owners: S4 (GamesRadar+, 12-09), S6 (11-19), S7 (Destructoid, 12-12), the S14/S17 Network N owner (12-04), S19 (11-19), S25 (MrGuider, 12-05), S28 (BloxInformer, 12-14), S30 (TechWiser, 12-12) and S31 (SuperCheats, 12-12) — against six active reads: S1 (11-11), S2 (12-12 grab-bag), S3 (12-06 grab-bag), S10 (11-25), S12 (11-03) and the S27 matrix (12-12); S18 (Roblox Den, 12-11) keeps it at Check. Amount 1,000 Gems was consistent everywhere while active.',
    lastVerified: '2026-12-14',
    sources: ['S1', 'S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S25', 'S27', 'S28', 'S30', 'S31'],
  },
  {
    code: 'UPDATE3',
    reward: '700 Gems, 2 Skill Crystals',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Holding at reported_expired (flipped 2026-12-07). The expired side widened from seven to nine independent owners: S4 (GamesRadar+, 12-09), S6 (11-19), S7 (Destructoid, 12-12), the S14/S17 Network N owner (12-04), S19 (11-19), S25 (MrGuider, 12-05), S28 (BloxInformer, 12-14), S30 (TechWiser, 12-12) and S31 (SuperCheats, 12-12) — against six active reads: S1 (11-11), S2 (12-12 grab-bag), S3 (12-06 grab-bag), S10 (11-25), S12 (11-03) and the S27 matrix (12-12); S18 (Roblox Den, 12-11) keeps it at Check. Amounts (700 Gems + 2 Skill Crystals) were consistent everywhere while active.',
    lastVerified: '2026-12-14',
    sources: ['S1', 'S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S25', 'S27', 'S28', 'S30', 'S31'],
  },
  {
    code: 'MONGOLS',
    reward: '1,000 Gems, 2 Skill Crystals',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Holding at reported_expired (flipped 2026-12-07). The expired side widened from seven to nine independent owners: S4 (GamesRadar+, 12-09), S6 (11-19), S7 (Destructoid, 12-12), the S14/S17 Network N owner (12-04), S19 (11-19), S25 (MrGuider, 12-05), S28 (BloxInformer, 12-14), S30 (TechWiser, 12-12) and S31 (SuperCheats, 12-12) — against six active reads: S1 (11-11), S2 (12-12 grab-bag), S3 (12-06 grab-bag), S10 (11-25), S12 (11-03) and the S27 matrix (12-12); S18 (Roblox Den, 12-11) keeps it at Check. Amounts (1,000 Gems + 2 Skill Crystals) were consistent everywhere while active.',
    lastVerified: '2026-12-14',
    sources: ['S1', 'S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S25', 'S27', 'S28', 'S30', 'S31'],
  },
  {
    code: 'LAESTRYGONIAN',
    reward: '700 Gems, 2 Skill Crystals',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Holding at reported_expired (flipped 2026-12-07). The expired side widened from seven to nine independent owners: S4 (GamesRadar+, 12-09), S6 (11-19), S7 (Destructoid, 12-12), the S14/S17 Network N owner (12-04), S19 (11-19), S25 (MrGuider, 12-05), S28 (BloxInformer, 12-14), S30 (TechWiser, 12-12) and S31 (SuperCheats, 12-12) — against six active reads: S1 (11-11), S2 (12-12 grab-bag), S3 (12-06 grab-bag), S10 (11-25), S12 (11-03) and the S27 matrix (12-12); S18 (Roblox Den, 12-11) keeps it at Check. Amounts (700 Gems + 2 Skill Crystals) were consistent everywhere while active.',
    lastVerified: '2026-12-14',
    sources: ['S1', 'S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S25', 'S27', 'S28', 'S30', 'S31'],
  },
  {
    code: 'SKILLTREE',
    reward: '5 Skill Crystals',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Holding at reported_expired (flipped 2026-12-07), strengthened this week. The expired side widened from seven to ten independent owners: S4 (GamesRadar+, 12-09), S6 (11-19), S7 (Destructoid, 12-12), the S14/S17 Network N owner (12-04), S18 (Roblox Den, 12-11 — moved from Check to Expired), S19 (11-19), S25 (MrGuider, 12-05), S28 (BloxInformer, 12-14), S30 (TechWiser, 12-12) and S31 (SuperCheats, 12-12) — against six active reads: S1 (11-11), S2 (12-12 grab-bag), S3 (12-06 grab-bag), S10 (11-25), S12 (11-03) and the S27 matrix (12-12). 5 Skill Crystals was consistent everywhere, no Gems component reported by any source.',
    lastVerified: '2026-12-14',
    sources: ['S1', 'S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S25', 'S27', 'S28', 'S30', 'S31'],
  },
  {
    code: 'RELEASE',
    reward: '500 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Holding; flipped 2026-10-19. The expired side stays unanimous among fresh editorial sources and counts twelve-plus independent owners: S4 (12-09), S6 (11-19), S7 (12-12), S10 (11-25), S12 (11-03), the S14/S17 Network N owner (12-04), S18 (Roblox Den, 12-11), S19 (11-19), S25 (MrGuider, 12-05), S28 (BloxInformer, 12-14), S30 (TechWiser, 12-12) and S31 (SuperCheats, 12-12). Holdouts listing it active: S2 (12-12, still grab-bag), S3 (12-06, still grab-bag) and the S20 (11-24)/S22 grab-bags; S26 (12-05) dropped it from its working list entirely. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-12-14',
    sources: ['S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S20', 'S22', 'S25', 'S26', 'S27', 'S28', 'S30', 'S31'],
  },
  {
    code: 'WAR',
    reward: '500 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Same flip as RELEASE (2026-10-19); holding. Expired per S4 (12-09), S6 (11-19), S7 (12-12), S10 (11-25), S12 (11-03), the S14/S17 Network N owner (12-04), S18 (Roblox Den, 12-11), S19 (11-19), S25 (MrGuider, 12-05), S28 (BloxInformer, 12-14), S30 (TechWiser, 12-12) and S31 (SuperCheats, 12-12). Holdouts listing it active: S2 (12-12, still grab-bag), S3 (12-06, still grab-bag) and the S20 (11-24)/S22 grab-bags; S26 (12-05) dropped it from its working list entirely. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-12-14',
    sources: ['S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S20', 'S22', 'S25', 'S26', 'S27', 'S28', 'S30', 'S31'],
  },
  {
    code: 'OPTIMIZE',
    reward: '700 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Same flip as RELEASE (2026-10-19); holding. Expired per S4 (12-09), S6 (11-19), S7 (12-12), S10 (11-25), S12 (11-03), the S14/S17 Network N owner (12-04), S18 (Roblox Den, 12-11), S19 (11-19), S25 (MrGuider, 12-05), S28 (BloxInformer, 12-14), S30 (TechWiser, 12-12) and S31 (SuperCheats, 12-12). Holdouts listing it active: S2 (12-12, still grab-bag), S3 (12-06, still grab-bag) and the S20 (11-24)/S22 grab-bags; S26 (12-05) dropped it from its working list entirely. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-12-14',
    sources: ['S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S20', 'S22', 'S25', 'S26', 'S27', 'S28', 'S30', 'S31'],
  },
  {
    code: 'RANKED',
    reward: '300 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Update 2 code (Ranked mode). Same flip as RELEASE (2026-10-19); holding. Expired per S4 (12-09), S6 (11-19), S7 (12-12), S10 (11-25), S12 (11-03), the S14/S17 Network N owner (12-04), S18 (Roblox Den, 12-11), S19 (11-19), S25 (MrGuider, 12-05), S28 (BloxInformer, 12-14), S30 (TechWiser, 12-12) and S31 (SuperCheats, 12-12). Holdouts listing it active: S2 (12-12, still grab-bag), S3 (12-06, still grab-bag) and the S20 (11-24)/S22 grab-bags; S26 (12-05) dropped it from its working list entirely. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-12-14',
    sources: ['S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S20', 'S22', 'S25', 'S26', 'S27', 'S28', 'S30', 'S31'],
  },
  {
    code: 'GUILD',
    reward: '300 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Update 2 code (Guilds). Same flip as RELEASE (2026-10-19); holding. Expired per S4 (12-09), S6 (11-19), S7 (12-12), S10 (11-25), S12 (11-03), the S14/S17 Network N owner (12-04), S18 (Roblox Den, 12-11), S19 (11-19), S25 (MrGuider, 12-05), S28 (BloxInformer, 12-14), S30 (TechWiser, 12-12) and S31 (SuperCheats, 12-12). Holdouts listing it active: S2 (12-12, still grab-bag), S3 (12-06, still grab-bag) and the S20 (11-24)/S22 grab-bags; S26 (12-05) dropped it from its working list entirely. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-12-14',
    sources: ['S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S20', 'S22', 'S25', 'S26', 'S27', 'S28', 'S30', 'S31'],
  },
  {
    code: 'PARRY',
    reward: '300 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Update 2 code (Parry mechanic). Same flip as RELEASE (2026-10-19); holding. Expired per S4 (12-09), S6 (11-19), S7 (12-12), S10 (11-25), S12 (11-03), the S14/S17 Network N owner (12-04), S18 (Roblox Den, 12-11), S19 (11-19), S25 (MrGuider, 12-05), S28 (BloxInformer, 12-14), S30 (TechWiser, 12-12) and S31 (SuperCheats, 12-12). Holdouts listing it active: S2 (12-12, still grab-bag), S3 (12-06, still grab-bag) and the S20 (11-24)/S22 grab-bags; S26 (12-05) dropped it from its working list entirely. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-12-14',
    sources: ['S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S20', 'S22', 'S25', 'S26', 'S27', 'S28', 'S30', 'S31'],
  },
  {
    code: 'RAPIER',
    reward: '300 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Update 2 code (Rapier class). Same flip as RELEASE (2026-10-19); holding. Expired per S4 (12-09), S6 (11-19), S7 (12-12), S10 (11-25), S12 (11-03), the S14/S17 Network N owner (12-04), S18 (Roblox Den, 12-11), S19 (11-19), S25 (MrGuider, 12-05), S28 (BloxInformer, 12-14), S30 (TechWiser, 12-12) and S31 (SuperCheats, 12-12). Holdouts listing it active: S2 (12-12, still grab-bag), S3 (12-06, still grab-bag) and the S20 (11-24)/S22 grab-bags; S26 (12-05) dropped it from its working list entirely. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-12-14',
    sources: ['S2', 'S3', 'S4', 'S6', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19', 'S20', 'S22', 'S25', 'S26', 'S27', 'S28', 'S30', 'S31'],
  },
  {
    code: '1MVISITS',
    reward: '1,000 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E4',
    evidence: 'Single source throughout; the sole source self-flipped. S1 (commandanarmy.me) fresh 2026-11-03 read on its gems-farming guide now lists 1MVISITS among the codes "expired and not worth typing" — flipped from reported_active to reported_expired on that self-flip. The S1 /codes page (11-11, re-checked 2026-12-14) records the September pool as retired between 10-19 and 10-26 and lists 1MVISITS expired. Still single-source (E4); absent from every current editorial list (S2, S4, S6, S7, S14, S17). No new information this week (checked 2026-12-14).',
    lastVerified: '2026-12-14',
    sources: ['S1'],
  },
  {
    code: 'credits',
    reward: '1,000 Gems',
    rewardNote: 'Reward disputed — S1 says sources disagree on the exact amount. Verify in game.',
    status: 'reported_expired',
    evidenceLevel: 'E4',
    evidence: 'Single source throughout; the sole source self-flipped. S1 (commandanarmy.me) fresh 2026-11-03 read now lists credits among the codes "expired and not worth typing" — flipped from reported_active to reported_expired on that self-flip, reward dispute note retained. The S1 /codes page (11-11, re-checked 2026-12-14) records the September pool as retired between 10-19 and 10-26 and lists credits expired. Still single-source (E4); absent from every current editorial list (S2, S4, S6, S7, S14, S17). No new information this week (checked 2026-12-14).',
    lastVerified: '2026-12-14',
    sources: ['S1'],
  },
  {
    code: 'Humvi',
    reward: null,
    status: 'unknown',
    evidenceLevel: 'unknown',
    evidence: 'Appears in S1 with no status or reward — we do not guess. The S1 2026-11-03 read and 11-11 /codes page (re-checked 2026-12-14) also mark Humvi expired, but with no corroborating source and no reward or status detail anywhere, the entry stays unknown rather than guessed. No new information this week (checked 2026-12-14).',
    lastVerified: '2026-12-14',
    sources: ['S1'],
  },
];

export const expiredCodes: ExpiredCode[] = [
  { code: 'SORRY', note: 'Flipped to expired in the Update 2 window: S11 (GameRant, 09-26) and S12 (Eurogamer, 09-26) both list it as expired. Re-confirmed this week by S2 (12-12), S4 (12-09), S6 (11-19), S7 (12-12), S10 (11-25), S12 (11-03), the S14/S17 Network N owner (12-04), S18 (12-11), S28 (12-14), S30 (12-12) and S31 (12-12). Pre-update sources had it active at 1,000 Gems (reward disputed — S7 said 500 Gems). S13 (09-23), S3 (12-06) and S22 still list it active — stale/grab-bag; S25 (MrGuider, 12-05) moved it to expired. Two-plus independent post-update sources agree; E3.' },
  { code: 'CONQUER', note: 'Flipped to expired post-Update 2: S11 (09-26) and S12 (09-26) both list it as expired. Re-confirmed this week by S2 (12-12), S4 (12-09), S6 (11-19), S7 (12-12), S10 (11-25), S12 (11-03), the S14/S17 Network N owner (12-04), S18 (12-11), S28 (12-14), S30 (12-12) and S31 (12-12). S13 (09-23), S3, S20 (11-24) and S22 still list it active — stale/grab-bag; S25 (MrGuider, 12-05) moved it to expired. E3.' },
  { code: 'SHIELDBREAKER', note: 'Flipped to expired post-Update 2: S11 (09-26) and S12 (09-26) both list it as expired. Re-confirmed this week by S2 (12-12), S4 (12-09), S6 (11-19), S7 (12-12), S10 (11-25), S12 (11-03), the S14/S17 Network N owner (12-04), S18 (12-11), S28 (12-14), S30 (12-12) and S31 (12-12); S26 (12-05) also lists it expired. S13 (09-23), S3, S20 (11-24) and S22 still list it active — stale/grab-bag; S25 (MrGuider, 12-05) moved it to expired. E3.' },
  { code: 'COMMANDER', note: 'Expired per S11 (GameRant, 09-26) and S14 (Pocket Tactics, 09-29, then standing reads). Re-confirmed this week by S4 (12-09), S6 (11-19), S11 (11-02), the S14/S17 Network N owner (12-04), S18 (Roblox Den, 12-11) and S26 (12-05); S30 (12-12) and S31 (12-12) also omit or retire it. S7 (12-12) omits COMMANDER from its expired table — an omission, not a revival. S13 (09-23), S3, S20 (11-24) and S22 still list it active — stale/grab-bag; S25 (MrGuider, 12-05) moved it to expired. E3.' },
  { code: 'BUGFIX', note: 'S2 (09-14) and S9 (09-12, nine-tracker cross-check) both reported expired; S6/S7 still listed it as active in early September — most likely expired between 09-07 and 09-14. Re-confirmed this week by S2 (12-12), S4 (12-09), S6 (11-19), S7 (12-12), S11 (11-02), the S14/S17 Network N owner (12-04), S18 (12-11), S28 (12-14), S30 (12-12) and S31 (12-12). Note: the 10-10 Beebom refresh dropped BUGFIX from its expired table without listing it active — treated as a grab-bag inconsistency, not evidence of revival. S3, S20 (11-24) and S22 still list it active — grab-bag; S25 (MrGuider, 12-05) moved it to expired.' },
  { code: 'LEBALANCE', note: 'Same conflict pattern as BUGFIX: active per S6/S7 (early Sept), expired per S2 (09-14) and S9 (09-12). Re-confirmed this week by S2 (12-12), S4 (12-09), S6 (11-19), S7 (12-12), S11 (11-02), the S14/S17 Network N owner (12-04), S18 (12-11), S28 (12-14), S30 (12-12) and S31 (12-12). Same Beebom 10-10 expired-table omission as BUGFIX. S3, S20 (11-24) and S22 still list it active — grab-bag; S25 (MrGuider, 12-05) moved it to expired.' },
  { code: 'D0ggy103', note: 'S2 (09-14) and S9 (09-12) say expired; S7 and S8 still list it as active — conflicting reports, newer-dated sources win. Re-confirmed this week by S2 (12-12), S4 (12-09, explicit @D0ggy103), S6 (11-19), S7 (12-12), S11 (11-02), the S14/S17 Network N owner (12-04), S18 (12-11), S28 (12-14), S30 (12-12) and S31 (12-12); S10 (11-25) still omits it from its expired table — an omission, not a revival. HOLDOUT CONFLICT stands as of 2026-12-14: S26 (UrGameTips, updated 12-05) still lists @D0ggy103 as WORKING — the first entry of its seven-code working list — the sole current editorial holdout; recorded, not adopted. S3, S20 (11-24) and S22 also list it active — grab-bag; S25 (MrGuider, 12-05) moved it to expired.' },
  { code: 'CONQUEST', note: 'S2 (09-14) and S9 (09-12) say expired; S7 and S8 still list it as active — conflicting reports, newer-dated sources win. Re-confirmed this week by S2 (12-12), S4 (12-09), S6 (11-19), S7 (12-12), S11 (11-02), the S14/S17 Network N owner (12-04), S18 (12-11), S28 (12-14), S30 (12-12) and S31 (12-12); S10 (11-25) still omits it from its expired table — an omission, not a revival. S3, S20 (11-24) and S22 still list it active — grab-bag; S25 (MrGuider, 12-05) moved it to expired.' },
  { code: '10KGoal', note: 'Status conflict: S2 (09-14) reported expired, while Game Rant (09-09, via S9) reported it as a newly active code and allthings.how still lists it active. Kept expired per the newest dated source; re-confirmed this week by S2 (12-12, still in its expired table); no other fresh source lists it either way. No new information this week (checked 2026-12-14).' },
  { code: 'Trooper', note: 'Expired per S1; single source. S1 fresh 2026-11-03 read still marks it expired ("expired and not worth typing"). No new information this week (checked 2026-12-14).' },
  { code: 'FIXED7', note: 'Expired per S1; single source. S1 fresh 2026-11-03 read still marks it expired. No new information this week (checked 2026-12-14).' },
  { code: 'U1TRAS3CR3T', note: 'Expired per S1; single source. S1 fresh 2026-11-03 read still marks it expired. No new information this week (checked 2026-12-14).' },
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
export const CODES_LAST_VERIFIED = '2026-12-14';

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
