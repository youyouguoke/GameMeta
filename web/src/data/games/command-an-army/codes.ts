/**
 * Command An Army — Codes Reference Data（V1.1 Validation Release）
 *
 * 证据纪律（Release §10-12, §34）：
 * - 绝不标 Working / 100% Active / Guaranteed——除非有对应证据。
 * - 状态只用四级：verified / corroborated / reported / unknown。
 * - 两个以上独立信源一致 → corroborated；单一信源 → reported；信源互相矛盾 → 冲突写在该条 code 上。
 * - GameMeta 无游戏内访问权限，verified 级暂不可达——这是事实，不是偷懒。
 *
 * 多源矩阵（2026-11-16 联网复核，GUNPOWDER/SIEGE「Siege Update」窗口第一周）：
 * S1 commandanarmy.me 09-06（stale，不再逐条引用）
 * S2 Beebom —— 11-14 刷新：新增 GUNPOWDER (3,500 Gems + 15 Skill Crystals, NEW)、SIEGE (3,000 + 12 SC, NEW)；下方仍全 grab-bag（旧码全部 active 含 RANKED 等、NAVAL 三码 New 标记已摘）；expired 表仍 9
 * S3 TryHardGuides —— 重定版 November 2026「[Naval]」版（11-16 读）：收 NAVAL 三码（NEW）+全 grab-bag 27 active、zero expired——存在性交叉核对
 * S4 GamesRadar+ —— 本周重定版（11-16 读）：收 NAVAL 三码 new!、GUILDFIX 仍 active 5,000、COSMETIC 2,500；expired 12；尚无 GUNPOWDER/SIEGE
 * S5 games.gg —— 10-12 版仍 served，无变化
 * S6 ProGameGuides —— 搜索索引回落 October 版（as-of 10-10/10-17），11-05 读数本周不可复得 → 本周按 stale 处理
 * S7 Destructoid —— 11-14 刷新（"We looked for new codes!"）：active 仅剩 GUNPOWDER + SIEGE（均 New，金额与 S2 逐字一致）；expired 表扩至 28——除旧有全码外将 NAVAL 三码、HALLOWEEN/ROME、旧九码全部扫入（COMMANDER 本次已列入，补上上周遗漏）；连续第二周为唯一大规模翻转源
 * S8 commandanarmygame.wiki | S9 commandanarmycodes.wiki（均 stale）
 * S10 Radio Times —— 11-10 重发布：收 NAVAL 三码 (NEW!)，active 14（GUILDFIX 5k active、COSMETIC 2.5k）；expired 11（RANKED/GUILD/PARRY/RAPIER/OPTIMIZE/WAR/RELEASE/SORRY/CONQUER/SHIELDBREAKER/COMMANDER）；尚无 GUNPOWDER/SIEGE
 * S11 GameRant —— 维持 11-02 版，无变化
 * S12 Eurogamer —— 仍 9 月版索引，未复抓
 * S13 command-an-army.com 09-23（stale）
 * S14 Pocket Tactics —— 维持 11-01 读数，无变化
 * S15/S16 YouTube 创作者视频（社区源，aging）
 * S17 PCGamesN —— 11-13 刷新（"We added three new Command an Army codes"=NAVAL 三码 new!）：active 12（增 NAVAL 三码；COSMETIC 仍双表除名；GUILDFIX 仍 expired）；expired 16；尚无 GUNPOWDER/SIEGE
 * S18 Roblox Den 未复抓，维持 10 月版读数
 * S19 commandanarmy.cc —— 未复抓，维持 10-22 读数
 * S20 RoCodes —— 未复抓，维持 11-03 读数
 * S21 commandanarmydb.wiki —— 候选源，本周未深读
 * S22 Insider Gaming —— 维持 11-06 grab-bag 版，无变化
 * S23 CenarioMT（巴西）—— 未复抓，维持 11-07 读数
 * S24 YouTube 社区视频（Siege Update 窗口，~11-14，E4）："GUNPOWDER ALL NEW SIEGE UPDATE CODES" 与 shorts "2 NEW Codes in Command an Army!…siege — 3000 Gems & 12 Skill Crystals"——印证窗口主题与 SIEGE 金额
 * 本周结论：
 * 新增两码——GUNPOWDER（3,500 Gems + 15 Skill Crystals）、SIEGE（3,000 + 12 SC）：S2(11-14)/S7(11-14) 两家独立 owner 金额逐字一致 + S24 社区视频印证 → E3 corroborated；窗口锁定 11-13~11-14（S17 11-13 尚无、S2/S7 11-14 已收录）；
 * S7(11-14) 大扫 expired 扩至 28 码——含上周新入的 NAVAL 三码与 HALLOWEEN/ROME——仍是唯一报该翻转的源：NAVAL 三码 5 个新鲜 active 读数（S2/S3/S4/S10/S17）vs S7 单源 expired，不裁决，维持 reported_active 逐条记录；旧九码同理（S2/S3/S4/S10/S17 新鲜 active）；
 * GUILDFIX 僵局第六周：active 方 = S2(11-14)/S4(11-16 读)/S10(11-10)；expired 方 = S7(11-14)/S17(11-13)——新鲜读数变为 3v2 偏 active，仍 contested 不裁决，维持 reported_active；
 * COSMETIC 金额冲突延续：5,000 方 = S2(11-14)/S14(11-01)；2,500 方 = S4(本周)/S7(11-14)/S10(11-10) + standing S3/S5/S11/S12/S19；S17(11-13) 仍双表除名；rewardNote 更新，不裁决；
 * HALLOWEEN/ROME 第三周、NAVAL 三码第二周：除 S7 外全部新鲜源续报 active，金额无新冲突；
 * RELEASE/WAR/OPTIMIZE/RANKED/GUILD/PARRY/RAPIER（争议七码）维持 reported_expired：S7(11-14)/S10(11-10)/S17(11-13) 续报 expired，S2/S3/S22 grab-bag 仍列为 active（记录不采纳）；
 * 1MVISITS/credits/Humvi 仍无任何现源收录，无变化。
 * PATCH（姊妹数据 halloween/escapes.ts）：官方 Community Update Nov 2026（11-13）宣布 Patch 1.3.0 下周（~11-20）上线——含 bolt cutter 刷率/耐久调整、door knocking、sewer hatch escape 点位变更等；最新已上线补丁仍为 1.2.0 Tower Farm Terror（10-27）。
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
  S2: 'Beebom codes list — refreshed 2026-11-14: adds GUNPOWDER (3,500 Gems + 15 Skill Crystals, NEW) and SIEGE (3,000 Gems + 12 Skill Crystals, NEW); below the new two it is still a full grab-bag (every older code listed active incl RANKED/GUILD/etc., NAVAL trio New tags dropped); expired table still 9 (SHIELDBREAKER/CONQUER/COMMANDER/SORRY/BUGFIX/LEBALANCE/10KGoal/D0ggy103/CONQUEST)',
  S3: 'Try Hard Guides — re-dated November 2026 [Naval] edition (read 2026-11-16): lists the NAVAL trio as NEW plus a 27-code full grab-bag (incl SHIELDBREAKER/CONQUER/SORRY/RANKED all active), zero in its expired table — existence cross-checks only',
  S4: 'GamesRadar+ — re-dated this week (read 2026-11-16): 14 active (NAVAL/SPARTANSARESOBACK/BUFFED marked new!, HALLOWEEN, ROME, CLASSES, GUILDFIX still active at 5,000, COSMETIC at 2,500 — a fresh read on the 2,500 side); no GUNPOWDER/SIEGE yet; expired 12 (RANKED/GUILD/PARRY/RAPIER/OPTIMIZE/WAR/RELEASE/SHIELDBREAKER/CONQUER/SORRY/COMMANDER/@D0ggy103)',
  S5: 'games.gg — October 2026 version (working list dated 2026-10-12, not re-dated this week): 7 working (COSMETIC 2,500 marked newest; CLASSES not yet listed); 17 expired including GUILDFIX and the contested seven',
  S6: 'Pro Game Guides — STALE this week (2026-11-16): search indexes now serve the October 2026 editions (as-of 10-10 / 10-17); the 11-05 read is no longer retrievable — not counted in this week matrix',
  S7: 'Destructoid — refreshed 2026-11-14 ("We looked for new codes!"): active list is ONLY GUNPOWDER (3.5k Gems + 15 Skill Crystals, New) and SIEGE (3k Gems + 12 Skill Crystals, New) — amounts matching S2 verbatim; expired table expanded to 28: the NAVAL trio, HALLOWEEN, ROME, the older nine and every previously expired code swept in (COMMANDER now included, fixing last week omission; 10KGoal still absent) — for the second straight week the only source reporting a mass-expiry flip',
  S8: 'commandanarmygame.wiki — fan wiki, September 2026 (stale)',
  S9: 'commandanarmycodes.wiki — cross-checks nine trackers, last checked 2026-09-12 (stale)',
  S10: 'Radio Times — republished 2026-11-10: adds the NAVAL trio (all NEW!); 14 active (HALLOWEEN, ROME, COSMETIC 2.5k, CLASSES, GUILDFIX 5k active, LAESTRYGONIAN, UPDATE3, MONGOLS, SKILLTREE, OCTOBER3, SATURDAY); no GUNPOWDER/SIEGE yet; expired 11 (RANKED/GUILD/PARRY/RAPIER/OPTIMIZE/WAR/RELEASE/SORRY/CONQUER/SHIELDBREAKER/COMMANDER)',
  S11: 'GameRant — refreshed 2026-11-02 ("Two new Command An Army codes have just been released" — HALLOWEEN + ROME): active list includes CLASSES onward; expired lists GUILDFIX (5k Gems + 10 Skill Crystals) plus the contested seven and every older code',
  S12: 'Eurogamer — refreshed 2026-10-21: working = CLASSES (2,500 + 10 SC NEW), COSMETIC 2,500, LAESTRYGONIAN, UPDATE3, MONGOLS, SKILLTREE, OCTOBER3, SATURDAY; GUILDFIX moved to expired; expired also lists the contested seven plus SORRY/CONQUER/SHIELDBREAKER; COMMANDER/BUGFIX/LEBALANCE/D0ggy103/CONQUEST/10KGoal omitted from both lists (the page has since fallen back to a September edition in search indexes — treated as stale)',
  S13: 'command-an-army.com — updated 2026-09-23; still lists SORRY/CONQUER/SHIELDBREAKER/COMMANDER as active — treated as stale on conflict',
  S14: 'Pocket Tactics — refreshed 2026-11-01 (page not re-dated this week): adds HALLOWEEN (2.5k gems + 50 souls, new!) and ROME (3k gems, new!); COSMETIC still printed at 5k; GUILDFIX still expired; expired 16 including the contested seven, COMMANDER, D0ggy103, LEBALANCE, CONQUEST, BUGFIX',
  S15: 'YouTube creator videos, early October 2026 (community source) — mention MONGOLS/UPDATE3/LAESTRYGONIAN/SKILLTREE code existence; no reward amounts given',
  S16: 'YouTube creator videos, week of 2026-10-12 (community source) — GUILDFIX 5,000 Gems + 10 Skill Crystals; SKILLTREE 5 Skill Crystals; an Archer-class update-window video appeared ~2026-10-17; a November update-codes video appeared 2026-11-07 covering the NAVAL/SPARTANSARESOBACK/BUFFED window',
  S17: 'PCGamesN — same Network N owner as S14 (counts once for independence); refreshed 2026-11-13 ("We added three new Command an Army codes" = the NAVAL trio, all new!): 12 active (NAVAL trio, HALLOWEEN 2.5k + 50 souls, ROME 3k, CLASSES, SKILLTREE, MONGOLS, UPDATE3, LAESTRYGONIAN, SATURDAY, OCTOBER3) — COSMETIC still dropped from BOTH tables (omission, not a flip), GUILDFIX still expired; no GUNPOWDER/SIEGE yet; expired 16 incl GUILDFIX, RELEASE, WAR, OPTIMIZE, RAPIER, PARRY, GUILD, RANKED, SORRY, SHIELDBREAKER, CONQUER, COMMANDER, BUGFIX, LEBALANCE, CONQUEST, D0ggy103',
  S18: 'Roblox Den — October 2026 version (not re-fetched this week, extractor 404): 7 active (COSMETIC 2,500; SKILLTREE; UPDATE3; MONGOLS; LAESTRYGONIAN; SATURDAY; OCTOBER3); GUILDFIX and GUILD marked "Check" (uncertain)',
  S19: 'commandanarmy.cc — refreshed 2026-10-22 (not re-fetched this week): 8 active (CLASSES 2,500 new, COSMETIC 2,500, MONGOLS, LAESTRYGONIAN, UPDATE3, SKILLTREE, SATURDAY, OCTOBER3); GUILDFIX expired (citing Eurogamer + Pocket Tactics); the contested seven expired; its per-code source dates are sloppy — used as aggregate corroboration',
  S20: 'RoCodes — aggregator, checked 2026-11-03: still a 25-code grab-bag (every old code "active"), does NOT yet list NAVAL/SPARTANSARESOBACK/BUFFED — existence cross-checks only',
  S21: 'commandanarmydb.wiki — aggregator surfaced last week ("9 Active Codes, October 2026"), not fully read — registered as a candidate source',
  S22: 'Insider Gaming — new source surfaced this week (~2026-11-07): pure grab-bag (SORRY/CONQUER/OPTIMIZE/SHIELDBREAKER/WAR/RELEASE listed active, expired table empty) — registered as a holdout-style source, existence cross-checks only',
  S23: 'CenarioMT (Brazilian gaming site) — surfaced 2026-11-07, not re-fetched this week: corroborates NAVAL/SPARTANSARESOBACK/BUFFED as the November new codes; prints SPARTANSARESOBACK 2,500 Gems + 10 Skill Crystals and BUFFED 2,500 Gems + 6 Skill Crystals',
  S24: 'YouTube community videos, Siege Update window ~2026-11-14 (community source, E4): "GUNPOWDER — ALL NEW SIEGE UPDATE CODES" and a shorts clip "2 NEW Codes in Command an Army! … siege — 3000 Gems & 12 Skill Crystals" — corroborate the Siege Update window theme and the SIEGE amount',
} as const;

export const codes: ArmyCode[] = [
  {
    code: 'GUNPOWDER',
    reward: '3,500 Gems, 15 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'New this week — the GUNPOWDER/SIEGE "Siege Update" window. Corroborated by two independent owners with identical amounts: S2 (Beebom, 11-14, NEW) and S7 (Destructoid, 11-14, New), both printing 3,500 Gems + 15 Skill Crystals. YouTube community videos covering the Siege Update window appeared the same days (community source, E4 texture per S24). Update window locked between the S17 (PCGamesN, 11-13) read, which does not have it, and the S2/S7 (11-14) reads, which do. The joint arrival with SIEGE suggests a gunpowder/siege-themed update; treat the theme as context, not confirmed patch content.',
    lastVerified: '2026-11-16',
    sources: ['S2', 'S7', 'S24'],
  },
  {
    code: 'SIEGE',
    reward: '3,000 Gems, 12 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'New this week, same window as GUNPOWDER. Same two independent sources agree on the exact bundle — S2 (11-14, NEW) and S7 (11-14, New), both printing 3,000 Gems + 12 Skill Crystals; a YouTube shorts clip from the window independently prints "siege — 3000 Gems & 12 Skill Crystals" (community source, E4 per S24). Same theme caveat as GUNPOWDER: context, not confirmed patch content.',
    lastVerified: '2026-11-16',
    sources: ['S2', 'S7', 'S24'],
  },
  {
    code: 'NAVAL',
    reward: '2,500 Gems, 10 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Second week. Still listed active by five fresh reads — S2 (11-14, New tag naturally dropped), S3 (November [Naval] edition), S4 (re-dated this week, new!), S10 (11-10, NEW!) and S17 (11-13, new!) — amounts unchanged at 2,500 Gems + 10 Skill Crystals. STATUS CONFLICT as of 2026-11-16: S7 (Destructoid, 11-14) swept NAVAL into its expanded 28-code expired table with the GUNPOWDER/SIEGE window — again the only source reporting that flip, this time against five fresh active reads. Not adjudicated; flagged again for next week.',
    lastVerified: '2026-11-16',
    sources: ['S2', 'S3', 'S4', 'S7', 'S10', 'S17', 'S23'],
  },
  {
    code: 'SPARTANSARESOBACK',
    reward: '2,500 Gems, 10 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Second week, same window as NAVAL. Same five fresh reads still list it active — S2 (11-14), S3 (November [Naval] edition), S4 (re-dated this week, new!), S10 (11-10, NEW!) and S17 (11-13, new!) — amounts unchanged. STATUS CONFLICT as of 2026-11-16: S7 (Destructoid, 11-14) swept it into the expanded expired table — the only source reporting that flip, against five fresh active reads. Not adjudicated; flagged again.',
    lastVerified: '2026-11-16',
    sources: ['S2', 'S3', 'S4', 'S7', 'S10', 'S17', 'S23'],
  },
  {
    code: 'BUFFED',
    reward: '2,500 Gems, 6 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Second week, same window as NAVAL and SPARTANSARESOBACK. Same five fresh reads still list it active — S2 (11-14), S3 (November [Naval] edition), S4 (re-dated this week, new!), S10 (11-10, NEW!) and S17 (11-13, new!) — amounts unchanged at 2,500 Gems + 6 Skill Crystals. STATUS CONFLICT as of 2026-11-16: S7 (Destructoid, 11-14) swept it into the expanded expired table — the only source reporting that flip, against five fresh active reads. Not adjudicated; flagged again.',
    lastVerified: '2026-11-16',
    sources: ['S2', 'S3', 'S4', 'S7', 'S10', 'S17', 'S23'],
  },
  {
    code: 'HALLOWEEN',
    reward: '2,500 Gems, 50 Souls',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Third week. Still listed active by every fresh read — S2 (11-14), S3 (November [Naval] edition), S4 (re-dated this week), S10 (11-10, NEW!) and S17 (11-13, "2.5k gems and 50 souls"); the reward wording holds at 2,500 Gems + 50 Souls across all of them. STATUS CONFLICT as of 2026-11-16: S7 (Destructoid, 11-14) swept HALLOWEEN into its expanded 28-code expired table — the only source reporting that flip, against five fresh active reads. Not adjudicated; flagged again.',
    lastVerified: '2026-11-16',
    sources: ['S2', 'S3', 'S4', 'S7', 'S10', 'S11', 'S14', 'S17'],
  },
  {
    code: 'ROME',
    reward: '3,000 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Third week, same window as HALLOWEEN. Same fresh reads agree on 3,000 Gems — S2 (11-14), S3 (November [Naval] edition), S4 (re-dated this week), S10 (11-10) and S17 (11-13). STATUS CONFLICT as of 2026-11-16: S7 (Destructoid, 11-14) swept ROME into its expanded expired table — the only source reporting that flip, against five fresh active reads. Not adjudicated; flagged again. The Rome theme remains context, not confirmed patch content.',
    lastVerified: '2026-11-16',
    sources: ['S2', 'S3', 'S4', 'S7', 'S10', 'S11', 'S14', 'S17'],
  },
  {
    code: 'CLASSES',
    reward: '2,500 Gems, 10 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Fifth week. Still listed active by every fresh read — S2 (11-14), S3 (November [Naval] edition), S4 (re-dated this week), S10 (11-10) and S17 (11-13) — amounts still 2,500 Gems + 10 Skill Crystals everywhere, alongside the standing S19 read. STATUS CONFLICT as of 2026-11-16: S7 (Destructoid, 11-14) kept CLASSES in its expanded expired-table sweep — for the second straight week the only source reporting that flip, now against five fresh active reads. Not adjudicated; flagged again for next week.',
    lastVerified: '2026-11-16',
    sources: ['S2', 'S3', 'S4', 'S7', 'S10', 'S17', 'S19'],
  },
  {
    code: 'COSMETIC',
    reward: '5,000 Gems, 10 Skill Crystals',
    rewardNote: 'Reward amount in conflict — the 5,000-Gems side is now the minority: S2 (Beebom, 11-14) and S14 (Pocket Tactics, 11-01) print 5,000 Gems + 10 Skill Crystals. The 2,500-Gems side gained more fresh reads this week: S4 (GamesRadar+, re-dated this week), S7 (Destructoid, 11-14 — printed 2,500 while sweeping the code to expired) and S10 (Radio Times, 11-10), alongside the standing S3, S5, S11, S12, S19 reads. S17 (PCGamesN, 11-13) still drops COSMETIC from BOTH tables — an omission, not a flip. The 10 Skill Crystals part agrees everywhere except the S11 currency wording. Kept at the originally reported 5,000 in the reward field; not adjudicated.',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Sixth week. Existence and active status corroborated again by S2 (11-14), S3 (November [Naval] edition), S4 (re-dated this week), S10 (11-10) and S17 (11-13 — still omits the code from both tables, an omission), alongside the standing reads. Amount remains contested (see rewardNote). STATUS CONFLICT as of 2026-11-16: S7 (Destructoid, 11-14) kept COSMETIC in its expanded expired-table sweep — for the second straight week the only source reporting that flip. Not adjudicated; flagged again for next week.',
    lastVerified: '2026-11-16',
    sources: ['S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S10', 'S11', 'S12', 'S14', 'S17', 'S19'],
  },
  {
    code: 'GUILDFIX',
    reward: '5,000 Gems, 10 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'STATUS CONTESTED as of 2026-11-16 — not adjudicated; the deadlock enters its sixth week and the fresh-read split has shifted to 3 vs 2 toward active. The active side: S2 (Beebom, 11-14), S4 (GamesRadar+, re-dated this week) and S10 (Radio Times, 11-10). The expired side: S7 (Destructoid, 11-14 — swept it in the expanded table) and S17 (PCGamesN, 11-13). Older reads still on the expired side: S11 (11-02), S14 (11-01). The status stays reported_active on the prior convention, now also matching the fresh-read majority; still a documented conflict, flagged again for next week.',
    lastVerified: '2026-11-16',
    sources: ['S2', 'S4', 'S6', 'S7', 'S10', 'S11', 'S14', 'S17', 'S18', 'S19'],
  },
  {
    code: 'SATURDAY',
    reward: '1,000 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 3-window code. Re-confirmed this week by S2 (11-14), S3 (November [Naval] edition), S4 (re-dated this week), S10 (11-10) and S17 (11-13); amount 1,000 Gems consistent across all of them. STATUS CONFLICT as of 2026-11-16: S7 (Destructoid, 11-14) kept SATURDAY in its expanded expired-table sweep — for the second straight week the only source reporting that flip, against five fresh active reads. Not adjudicated; flagged again for next week.',
    lastVerified: '2026-11-16',
    sources: ['S2', 'S3', 'S4', 'S7', 'S10', 'S17', 'S19'],
  },
  {
    code: 'OCTOBER3',
    reward: '1,000 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 3-window code. Re-confirmed this week by S2 (11-14), S3 (November [Naval] edition), S4 (re-dated this week), S10 (11-10) and S17 (11-13); amount 1,000 Gems consistent across all of them. STATUS CONFLICT as of 2026-11-16: S7 (Destructoid, 11-14) kept OCTOBER3 in its expanded expired-table sweep — for the second straight week the only source reporting that flip, against five fresh active reads. Not adjudicated; flagged again for next week.',
    lastVerified: '2026-11-16',
    sources: ['S2', 'S3', 'S4', 'S7', 'S10', 'S17', 'S19'],
  },
  {
    code: 'UPDATE3',
    reward: '700 Gems, 2 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 3 code. Re-confirmed this week by S2 (11-14), S3 (November [Naval] edition), S4 (re-dated this week), S10 (11-10) and S17 (11-13); amounts consistent everywhere (700 Gems + 2 Skill Crystals). STATUS CONFLICT as of 2026-11-16: S7 (Destructoid, 11-14) kept UPDATE3 in its expanded expired-table sweep — for the second straight week the only source reporting that flip, against five fresh active reads. Not adjudicated; flagged again for next week.',
    lastVerified: '2026-11-16',
    sources: ['S2', 'S3', 'S4', 'S7', 'S10', 'S17', 'S19'],
  },
  {
    code: 'MONGOLS',
    reward: '1,000 Gems, 2 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 3 code (Mongol update). Re-confirmed this week by S2 (11-14), S3 (November [Naval] edition), S4 (re-dated this week), S10 (11-10) and S17 (11-13); amounts consistent everywhere (1,000 Gems + 2 Skill Crystals). STATUS CONFLICT as of 2026-11-16: S7 (Destructoid, 11-14) kept MONGOLS in its expanded expired-table sweep — for the second straight week the only source reporting that flip, against five fresh active reads. Not adjudicated; flagged again for next week.',
    lastVerified: '2026-11-16',
    sources: ['S2', 'S3', 'S4', 'S7', 'S10', 'S17', 'S19'],
  },
  {
    code: 'LAESTRYGONIAN',
    reward: '700 Gems, 2 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 3 code. Re-confirmed this week by S2 (11-14), S3 (November [Naval] edition), S4 (re-dated this week), S10 (11-10) and S17 (11-13); amounts consistent everywhere (700 Gems + 2 Skill Crystals). STATUS CONFLICT as of 2026-11-16: S7 (Destructoid, 11-14) kept LAESTRYGONIAN in its expanded expired-table sweep — for the second straight week the only source reporting that flip, against five fresh active reads. Not adjudicated; flagged again for next week.',
    lastVerified: '2026-11-16',
    sources: ['S2', 'S3', 'S4', 'S7', 'S10', 'S17', 'S19'],
  },
  {
    code: 'SKILLTREE',
    reward: '5 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Re-confirmed this week by S2 (11-14), S3 (November [Naval] edition), S4 (re-dated this week), S10 (11-10) and S17 (11-13); 5 Skill Crystals consistent everywhere. No Gems component reported by any source. STATUS CONFLICT as of 2026-11-16: S7 (Destructoid, 11-14) kept SKILLTREE in its expanded expired-table sweep — for the second straight week the only source reporting that flip, against five fresh active reads. Not adjudicated; flagged again for next week.',
    lastVerified: '2026-11-16',
    sources: ['S2', 'S3', 'S4', 'S7', 'S10', 'S17', 'S19'],
  },
  {
    code: 'RELEASE',
    reward: '500 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Holding; flipped 2026-10-19. The expired side stays unanimous among fresh editorial sources: S4 (re-dated this week), S7 (11-14), S10 (11-10), S11 (11-02), S14 (11-01) and S17 (11-13). Holdouts listing it active: S2 (11-14, still grab-bag), S3 (November [Naval] edition, still grab-bag) and the S20/S22 grab-bags. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-11-16',
    sources: ['S2', 'S3', 'S4', 'S7', 'S10', 'S11', 'S14', 'S17', 'S20', 'S22'],
  },
  {
    code: 'WAR',
    reward: '500 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Same flip as RELEASE (2026-10-19); holding. Expired per S4 (re-dated this week), S7 (11-14), S10 (11-10), S11 (11-02), S14 (11-01) and S17 (11-13). Holdouts listing it active: S2 (11-14, still grab-bag), S3 (November [Naval] edition, still grab-bag) and the S20/S22 grab-bags. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-11-16',
    sources: ['S2', 'S3', 'S4', 'S7', 'S10', 'S11', 'S14', 'S17', 'S20', 'S22'],
  },
  {
    code: 'OPTIMIZE',
    reward: '700 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Same flip as RELEASE (2026-10-19); holding. Expired per S4 (re-dated this week), S7 (11-14), S10 (11-10), S11 (11-02), S14 (11-01) and S17 (11-13). Holdouts listing it active: S2 (11-14, still grab-bag), S3 (November [Naval] edition, still grab-bag) and the S20/S22 grab-bags. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-11-16',
    sources: ['S2', 'S3', 'S4', 'S7', 'S10', 'S11', 'S14', 'S17', 'S20', 'S22'],
  },
  {
    code: 'RANKED',
    reward: '300 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Update 2 code (Ranked mode). Same flip as RELEASE (2026-10-19); holding. Expired per S4 (re-dated this week), S7 (11-14), S10 (11-10), S11 (11-02), S14 (11-01) and S17 (11-13). Holdouts listing it active: S2 (11-14, still grab-bag), S3 (November [Naval] edition, still grab-bag) and the S20/S22 grab-bags. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-11-16',
    sources: ['S2', 'S3', 'S4', 'S7', 'S10', 'S11', 'S14', 'S17', 'S20', 'S22'],
  },
  {
    code: 'GUILD',
    reward: '300 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Update 2 code (Guilds). Same flip as RELEASE (2026-10-19); holding. Expired per S4 (re-dated this week), S7 (11-14), S10 (11-10), S11 (11-02), S14 (11-01) and S17 (11-13); S18 last read it "Check" (uncertain). Holdouts listing it active: S2 (11-14, still grab-bag), S3 (November [Naval] edition, still grab-bag) and the S20/S22 grab-bags. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-11-16',
    sources: ['S2', 'S3', 'S4', 'S7', 'S10', 'S11', 'S14', 'S17', 'S18', 'S20', 'S22'],
  },
  {
    code: 'PARRY',
    reward: '300 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Update 2 code (Parry mechanic). Same flip as RELEASE (2026-10-19); holding. Expired per S4 (re-dated this week), S7 (11-14), S10 (11-10), S11 (11-02), S14 (11-01) and S17 (11-13). Holdouts listing it active: S2 (11-14, still grab-bag), S3 (November [Naval] edition, still grab-bag) and the S20/S22 grab-bags. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-11-16',
    sources: ['S2', 'S3', 'S4', 'S7', 'S10', 'S11', 'S14', 'S17', 'S20', 'S22'],
  },
  {
    code: 'RAPIER',
    reward: '300 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Update 2 code (Rapier class). Same flip as RELEASE (2026-10-19); holding. Expired per S4 (re-dated this week), S7 (11-14), S10 (11-10), S11 (11-02), S14 (11-01) and S17 (11-13). Holdouts listing it active: S2 (11-14, still grab-bag), S3 (November [Naval] edition, still grab-bag) and the S20/S22 grab-bags. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-11-16',
    sources: ['S2', 'S3', 'S4', 'S7', 'S10', 'S11', 'S14', 'S17', 'S20', 'S22'],
  },
  {
    code: '1MVISITS',
    reward: '1,000 Gems',
    status: 'reported_active',
    evidenceLevel: 'E4',
    evidence: 'Single source (S1, "widely reported working"); still uncorroborated — absent from every current list checked this week (S2, S3, S4, S7, S10, S11, S14, S17, S20), including the two reads that added the GUNPOWDER/SIEGE window.',
    lastVerified: '2026-11-16',
    sources: ['S1'],
  },
  {
    code: 'credits',
    reward: '1,000 Gems',
    rewardNote: 'Reward disputed — S1 says sources disagree on the exact amount. Verify in game.',
    status: 'reported_active',
    evidenceLevel: 'E4',
    evidence: 'Single source (S1) with an internally disputed reward; absent from every current list checked this week (S2, S3, S4, S7, S10, S11, S14, S17, S20), including the two reads that added the GUNPOWDER/SIEGE window.',
    lastVerified: '2026-11-16',
    sources: ['S1'],
  },
  {
    code: 'Humvi',
    reward: null,
    status: 'unknown',
    evidenceLevel: 'unknown',
    evidence: 'Appears in S1 with no status or reward — we do not guess. Still unlisted by all other sources as of 2026-11-16, including the two reads that added the GUNPOWDER/SIEGE window.',
    lastVerified: '2026-11-16',
    sources: ['S1'],
  },
];

export const expiredCodes: ExpiredCode[] = [
  { code: 'SORRY', note: 'Flipped to expired in the Update 2 window: S11 (GameRant, 09-26) and S12 (Eurogamer, 09-26) both list it as expired. Re-confirmed this week by S2 (11-14), S4 (re-dated this week), S7 (11-14), S10 (11-10), S11 (11-02), S14 (11-01) and S17 (11-13). Pre-update sources had it active at 1,000 Gems (reward disputed — S7 said 500 Gems). S13 (09-23), S3, S20 and S22 still list it active — stale/grab-bag. Two-plus independent post-update sources agree; E3.' },
  { code: 'CONQUER', note: 'Flipped to expired post-Update 2: S11 (09-26) and S12 (09-26) both list it as expired. Re-confirmed this week by S2 (11-14), S4 (re-dated this week), S7 (11-14), S10 (11-10), S11 (11-02), S14 (11-01) and S17 (11-13). S13 (09-23), S3, S20 and S22 still list it active — stale/grab-bag. E3.' },
  { code: 'SHIELDBREAKER', note: 'Flipped to expired post-Update 2: S11 (09-26) and S12 (09-26) both list it as expired. Re-confirmed this week by S2 (11-14), S4 (re-dated this week), S7 (11-14), S10 (11-10), S11 (11-02), S14 (11-01) and S17 (11-13). S13 (09-23), S3, S20 and S22 still list it active — stale/grab-bag. E3.' },
  { code: 'COMMANDER', note: 'Expired per S11 (GameRant, 09-26) and S14 (Pocket Tactics, 09-29, then standing reads). Re-confirmed this week by S2 (11-14), S4 (re-dated this week), S7 (11-14 — now included in its expired table, fixing last week omission), S10 (11-10), S11 (11-02), S14 (11-01) and S17 (11-13). S13 (09-23), S3, S20 and S22 still list it active — stale/grab-bag. E3.' },
  { code: 'BUGFIX', note: 'S2 (09-14) and S9 (09-12, nine-tracker cross-check) both reported expired; S6/S7 still listed it as active in early September — most likely expired between 09-07 and 09-14. Re-confirmed this week by S2 (11-14), S4 (re-dated this week), S7 (11-14), S10 (11-10), S11 (11-02), S14 (11-01) and S17 (11-13). Note: the 10-10 Beebom refresh dropped BUGFIX from its expired table without listing it active — treated as a grab-bag inconsistency, not evidence of revival. S3, S20 and S22 still list it active — grab-bag.' },
  { code: 'LEBALANCE', note: 'Same conflict pattern as BUGFIX: active per S6/S7 (early Sept), expired per S2 (09-14) and S9 (09-12). Re-confirmed this week by S2 (11-14), S4 (re-dated this week), S7 (11-14), S10 (11-10), S11 (11-02), S14 (11-01) and S17 (11-13). Same Beebom 10-10 expired-table omission as BUGFIX. S3, S20 and S22 still list it active — grab-bag.' },
  { code: 'D0ggy103', note: 'S2 (09-14) and S9 (09-12) say expired; S7 and S8 still list it as active — conflicting reports, newer-dated sources win. Re-confirmed this week by S2 (11-14), S4 (re-dated this week, explicit @D0ggy103), S7 (11-14), S11 (11-02), S14 (11-01) and S17 (11-13); S10 (11-10) still omits it from its expired table — an omission, not a revival. S3, S20 and S22 still list it active — grab-bag.' },
  { code: 'CONQUEST', note: 'S2 (09-14) and S9 (09-12) say expired; S7 and S8 still list it as active — conflicting reports, newer-dated sources win. Re-confirmed this week by S2 (11-14), S4 (re-dated this week), S7 (11-14), S11 (11-02), S14 (11-01) and S17 (11-13); S10 (11-10) still omits it from its expired table — an omission, not a revival. S3, S20 and S22 still list it active — grab-bag.' },
  { code: '10KGoal', note: 'Status conflict: S2 (09-14) reported expired, while Game Rant (09-09, via S9) reported it as a newly active code and allthings.how still lists it active. Kept expired per the newest dated source; re-confirmed this week by S2 (11-14, still in its expired table); no other fresh source lists it either way. No new information this week (checked 2026-11-16).' },
  { code: 'Trooper', note: 'Expired per S1; single source. No new information this week (checked 2026-11-16).' },
  { code: 'FIXED7', note: 'Expired per S1; single source. No new information this week (checked 2026-11-16).' },
  { code: 'U1TRAS3CR3T', note: 'Expired per S1; single source. No new information this week (checked 2026-11-16).' },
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
export const CODES_LAST_VERIFIED = '2026-11-16';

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
