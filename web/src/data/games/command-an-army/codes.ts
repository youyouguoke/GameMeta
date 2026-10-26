/**
 * Command An Army — Codes Reference Data（V1.1 Validation Release）
 *
 * 证据纪律（Release §10-12, §34）：
 * - 绝不标 Working / 100% Active / Guaranteed——除非有对应证据。
 * - 状态只用四级：verified / corroborated / reported / unknown。
 * - 两个以上独立信源一致 → corroborated；单一信源 → reported；信源互相矛盾 → 冲突写在该条 code 上。
 * - GameMeta 无游戏内访问权限，verified 级暂不可达——这是事实，不是偷懒。
 *
 * 多源矩阵（2026-10-26 联网复核，Update 3 窗口第五周 / [UPD] class-update 窗口第二周）：
 * S1 commandanarmy.me 09-06（stale，不再逐条引用）
 * S2 Beebom —— 10-10 版仍生效：15 个 active（含 COSMETIC 5k、GUILDFIX 与争议七码）；expired 表 9 个 → 争议七码的最后一家大型 active 方 holdout
 * S3 TryHardGuides —— 10-18/19 刷新：仍是全量 grab-bag（23 个 "active"、expired 表印 0，连 SHIELDBREAKER/CONQUER/SORRY 都列 active）→ 仅存在性佐证
 * S4 GamesRadar+ —— 10-19 刷新（转 fresh）：新增 CLASSES（2,500 new）；COSMETIC=2,500；争议七码本周翻 expired（最后一家大源倒戈）；GUILDFIX 仍 active 5k；另将 COMMANDER/@D0ggy103 明确列入 expired
 * S5 games.gg —— 10 月版本周可读（active 表 as of 10-12）：7 working（COSMETIC 2,500 newest；尚无 CLASSES）；expired 17 个含 GUILDFIX 与争议七码 → 转 fresh，GUILDFIX 站 expired 方
 * S6 ProGameGuides —— 10-17 刷新（转 fresh）：9 active（CLASSES new、COSMETIC 2,500、GUILDFIX 5k active）；inactive 14 含争议七码
 * S7 Destructoid —— 10-24 刷新（本周最新源）：CLASSES 2.5k (New)；COSMETIC=2,500；GUILDFIX 仍 active 5k；争议七码 expired；COMMANDER 两表均缺（omission，非复活）
 * S8 commandanarmygame.wiki | S9 commandanarmycodes.wiki（均 stale）
 * S10 Radio Times —— 10-12 版仍生效：8 active（COSMETIC 2.5k NEW、GUILDFIX 5k active）；expired 表 = 争议七码 + SORRY/CONQUER/SHIELDBREAKER/COMMANDER
 * S11 GameRant —— 10-20 刷新且正文本周可抓（不再是摘要残片）：working = CLASSES/COSMETIC（印 "2.5k Gems and 10 Orange Gems"——金额 2,500 一致、第二币种措辞跑偏）/UPDATE3/LAESTRYGONIAN/MONGOLS/SKILLTREE/OCTOBER3/SATURDAY；expired = GUILDFIX + 争议七码 + 其余老码（17 个尽收）→ GUILDFIX 翻 expired
 * S12 Eurogamer —— 10-21 刷新：working 8（CLASSES NEW、COSMETIC 2,500）；GUILDFIX 本周翻 expired；expired = GUILDFIX + 争议七码 + SORRY/CONQUER/SHIELDBREAKER；COMMANDER/BUGFIX/LEBALANCE/D0ggy103/CONQUEST/10KGoal 两表均缺（omission）
 * S13 command-an-army.com 09-23（stale）
 * S14 Pocket Tactics —— 10-21 刷新：8 active（CLASSES new、COSMETIC 5k）；expired 16 含 GUILDFIX + 争议七码 + COMMANDER 等
 * S15/S16 YouTube 创作者视频（10 月初 / 10-12 周，社区源， aging）
 * S17 PCGamesN —— 本周直连抓到 10-06 陈旧缓存（GUILDFIX 仍印 new active，与 live 索引矛盾）；live 索引显示 ≥10-18 版（CLASSES new、"removed an expired code"）→ 按 10-18 全量读数维持（GUILDFIX expired、争议七码 expired），待下周复抓
 * S18 Roblox Den —— 本周 extractor 404 未复抓；维持 10 月版读数（7 active；GUILDFIX/GUILD 标 "Check"）
 * S19 commandanarmy.cc —— 10-22 刷新：8 active（CLASSES 2,500 new、COSMETIC 2,500）；GUILDFIX expired（引 Eurogamer+PT）；争议七码 expired；其逐码来源标注日期潦草，作聚合佐证
 * S20 RoCodes —— 新聚合源，10-23 check：23 active 全量 grab-bag（含一切老码）→ 仅存在性佐证
 * 本周结论：
 * 无新增 code——CLASSES 仍是最新（S7 10-24 "We looked for new codes!" 无收获；S14 10-21 日查无收获；S12 10-21 仅加 CLASSES）；
 * 争议七码维持 reported_expired 并加固：S4 GamesRadar+（10-19）本周翻 expired，至此 fresh 编辑源无一再持 active；holdout 仅剩 S2（10-10）与 S3/S20（grab-bag）；
 * GUILDFIX 僵局再续：expired 方 = S5(10-12)/S11(10-20)/S12(10-21)/S14(10-21)/S17(10-18)/S19(10-22) 六家；active 方 = S7(10-24，本周最新源，连续 10-18/10-24 两次复核均 active)/S4(10-19)/S6(10-17)/S10(10-12)/S2(10-10)；按"最新日期独立源"惯例维持 reported_active，冲突逐条记录，下周继续复核；
 * COSMETIC 金额冲突：2,500 方扩至九家（S3 10-18、S4 10-19、S5 10-12、S6 10-17、S7 10-24、S10 10-12、S11 10-20 金额一致、S12 10-21、S19 10-22）且含本周最新源 S7；5,000 方 = S2（10-10）+ S14（10-21）(+S17 10-18)；rewardNote 更新，不裁决；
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
  S2: 'Beebom codes list — 2026-10-10 version still served: 15 codes listed active (incl. COSMETIC at 5k, GUILDFIX and the contested seven); its expired table prints 9 (SHIELDBREAKER/CONQUER/COMMANDER/SORRY/BUGFIX/LEBALANCE/10KGoal/D0ggy103/CONQUEST) — now the last large-tracker holdout listing the contested seven as active',
  S3: 'Try Hard Guides — refreshed 2026-10-18/19; still a full grab-bag (23 codes listed "active" incl. SHIELDBREAKER/CONQUER/SORRY, zero in its expired table) — existence cross-checks only',
  S4: 'GamesRadar+ — refreshed 2026-10-19: adds CLASSES (2,500 Gems + 10 Skill Crystals, new!); COSMETIC at 2,500; the contested seven moved to expired (the last large tracker to flip); GUILDFIX still listed active at 5,000; COMMANDER and @D0ggy103 explicitly expired',
  S5: 'games.gg — October 2026 version (working list dated 2026-10-12, retrieved this week): 7 working (COSMETIC 2,500 marked newest; CLASSES not yet listed); 17 expired including GUILDFIX and the contested seven — now fresh, and on the expired side for GUILDFIX',
  S6: 'Pro Game Guides — refreshed 2026-10-17 (fresh again): 9 active (CLASSES 2.5k NEW, COSMETIC 2,500, GUILDFIX 5k active, plus the six Update-3-window codes); 14 inactive including the contested seven',
  S7: 'Destructoid — refreshed 2026-10-24 (freshest source this week): CLASSES 2.5k Gems + 10 Skill Crystals (New); COSMETIC at 2,500; GUILDFIX still listed active at 5k Gems + 10 Skill Crystals; the contested seven expired; COMMANDER omitted from both lists',
  S8: 'commandanarmygame.wiki — fan wiki, September 2026 (stale)',
  S9: 'commandanarmycodes.wiki — cross-checks nine trackers, last checked 2026-09-12 (stale)',
  S10: 'Radio Times — published 2026-10-12, still served: 8 active codes (COSMETIC 2.5k marked NEW, GUILDFIX 5k active, LAESTRYGONIAN, UPDATE3, MONGOLS, SKILLTREE, OCTOBER3, SATURDAY); expired table = the contested seven plus SORRY/CONQUER/SHIELDBREAKER/COMMANDER (GUILDFIX NOT in the expired table)',
  S11: 'GameRant — refreshed 2026-10-20, body now fully retrievable: working = CLASSES (2.5k + 10 SC NEW), COSMETIC (prints "2.5k Gems and 10 Orange Gems" — amount agrees, second-currency wording drifts), UPDATE3, LAESTRYGONIAN, MONGOLS, SKILLTREE, OCTOBER3, SATURDAY; expired = GUILDFIX, the contested seven, and every older code (17 total) — GUILDFIX flipped to expired here',
  S12: 'Eurogamer — refreshed 2026-10-21: working = CLASSES (2,500 + 10 SC NEW), COSMETIC 2,500, LAESTRYGONIAN, UPDATE3, MONGOLS, SKILLTREE, OCTOBER3, SATURDAY; GUILDFIX moved to expired; expired also lists the contested seven plus SORRY/CONQUER/SHIELDBREAKER; COMMANDER/BUGFIX/LEBALANCE/D0ggy103/CONQUEST/10KGoal omitted from both lists',
  S13: 'command-an-army.com — updated 2026-09-23; still lists SORRY/CONQUER/SHIELDBREAKER/COMMANDER as active — treated as stale on conflict',
  S14: 'Pocket Tactics — refreshed 2026-10-21: 8 active (CLASSES 2.5k new!, COSMETIC still 5k, SKILLTREE, MONGOLS, UPDATE3, LAESTRYGONIAN, SATURDAY, OCTOBER3); 16 expired including GUILDFIX, the contested seven, COMMANDER, D0ggy103, LEBALANCE, CONQUEST, BUGFIX',
  S15: 'YouTube creator videos, early October 2026 (community source) — mention MONGOLS/UPDATE3/LAESTRYGONIAN/SKILLTREE code existence; no reward amounts given',
  S16: 'YouTube creator videos, week of 2026-10-12 (community source) — GUILDFIX 5,000 Gems + 10 Skill Crystals; SKILLTREE 5 Skill Crystals; an Archer-class update-window video appeared ~2026-10-17',
  S17: 'PCGamesN — same Network N owner as S14 (counts once for independence); this week\'s direct fetch returned a stale 2026-10-06 cache contradicting the live index (which shows the ≥10-18 version: CLASSES new, "removed an expired code") — last full read 2026-10-18 stands (CLASSES new, GUILDFIX expired, contested seven expired); re-fetch pending',
  S18: 'Roblox Den — October 2026 version (not re-fetched this week, extractor 404): 7 active (COSMETIC 2,500; SKILLTREE; UPDATE3; MONGOLS; LAESTRYGONIAN; SATURDAY; OCTOBER3); GUILDFIX and GUILD marked "Check" (uncertain)',
  S19: 'commandanarmy.cc — refreshed 2026-10-22: 8 active (CLASSES 2,500 new, COSMETIC 2,500, MONGOLS, LAESTRYGONIAN, UPDATE3, SKILLTREE, SATURDAY, OCTOBER3); GUILDFIX expired (citing Eurogamer + Pocket Tactics); the contested seven expired; its per-code source dates are sloppy — used as aggregate corroboration',
  S20: 'RoCodes — new aggregator source, checked 2026-10-23: 23 "active" codes (full grab-bag including every old code) — existence cross-checks only',
} as const;

export const codes: ArmyCode[] = [
  {
    code: 'CLASSES',
    reward: '2,500 Gems, 10 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Second week. Now corroborated by every fresh source read this week — S4 (10-19, new!), S6 (10-17, NEW), S7 (10-24, New — freshest source overall), S11 (10-20, NEW), S12 (10-21, NEW), S14 (10-21, new!), S17 (10-18) and S19 (10-22) — all print the same 2,500 Gems + 10 Skill Crystals bundle; S3 (10-18) and the S20 aggregator also carry it. Arrived with the [UPD] class-update window; a YouTube creator video dated ~10-17 references an Archer-class update, corroborating the update window (community source only).',
    lastVerified: '2026-10-26',
    sources: ['S3', 'S4', 'S6', 'S7', 'S11', 'S12', 'S14', 'S17', 'S19'],
  },
  {
    code: 'COSMETIC',
    reward: '5,000 Gems, 10 Skill Crystals',
    rewardNote: 'Reward amount in conflict — the 2,500-Gems side has grown to nine sources: S3 (10-18), S4 (10-19), S5 (10-12), S6 (10-17), S7 (10-24 — the freshest source this week), S10 (10-12), S11 (10-20, amount agrees but prints "Orange Gems" as the second currency), S12 (10-21) and S19 (10-22) all print 2,500 Gems + 10 Skill Crystals. The 5,000-Gems side is S2 (10-10) and S14 (10-21), plus S17 (10-18). The 10 Skill Crystals part agrees everywhere except S11\'s currency wording. Kept at the originally reported 5,000 in the reward field; not adjudicated.',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Third week. Existence and active status corroborated by every fresh source this week — S2 (10-10), S3 (10-18), S4 (10-19), S5 (10-12), S6 (10-17), S7 (10-24), S10 (10-12), S11 (10-20), S12 (10-21), S14 (10-21), S19 (10-22) and the S20 aggregator. Reward bundle follows the Skill Crystals currency introduced in Update 3.',
    lastVerified: '2026-10-26',
    sources: ['S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S10', 'S11', 'S12', 'S14', 'S17', 'S19'],
  },
  {
    code: 'GUILDFIX',
    reward: '5,000 Gems, 10 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'STATUS CONTESTED as of 2026-10-26 — not adjudicated; the deadlock continues for a third week. The expired side has grown to six sources: S5 (games.gg, 10-12), S11 (GameRant, 10-20), S12 (Eurogamer, 10-21 — flipped from active this week), S14 (Pocket Tactics, 10-21), S17 (PCGamesN, 10-18) and S19 (commandanarmy.cc, 10-22). The active side: S7 (Destructoid, 10-24 — the freshest source this week, and it has now re-checked the code twice in the window, 10-18 and 10-24, both active), S4 (GamesRadar+, 10-19, refreshed), S6 (ProGameGuides, 10-17, refreshed), S10 (Radio Times, 10-12, not in its expired table) and S2 (Beebom, 10-10). S18 last read it "Check" (uncertain). Per the newest-dated-independent-source convention the freshest read (S7, 10-24) wins the tiebreak, so it stays reported_active; the conflict is documented here, not adjudicated silently. Flagged again for next week.',
    lastVerified: '2026-10-26',
    sources: ['S2', 'S4', 'S5', 'S6', 'S7', 'S10', 'S11', 'S12', 'S14', 'S17', 'S18', 'S19'],
  },
  {
    code: 'SATURDAY',
    reward: '1,000 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 3-window code. Re-confirmed this week by S2 (10-10), S4 (10-19), S5 (10-12), S6 (10-17), S7 (10-24), S10 (10-12), S11 (10-20), S12 (10-21), S14 (10-21), S17 (10-18) and S19 (10-22); amount 1,000 Gems consistent across all of them.',
    lastVerified: '2026-10-26',
    sources: ['S2', 'S4', 'S5', 'S6', 'S7', 'S10', 'S11', 'S12', 'S14', 'S17', 'S19'],
  },
  {
    code: 'OCTOBER3',
    reward: '1,000 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 3-window code. Re-confirmed this week by S2 (10-10), S4 (10-19), S5 (10-12), S6 (10-17), S7 (10-24), S10 (10-12), S11 (10-20), S12 (10-21), S14 (10-21), S17 (10-18) and S19 (10-22); amount 1,000 Gems consistent across all of them.',
    lastVerified: '2026-10-26',
    sources: ['S2', 'S4', 'S5', 'S6', 'S7', 'S10', 'S11', 'S12', 'S14', 'S17', 'S19'],
  },
  {
    code: 'UPDATE3',
    reward: '700 Gems, 2 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 3 code. Re-confirmed this week by S2 (10-10), S4 (10-19), S5 (10-12), S6 (10-17), S7 (10-24), S10 (10-12), S11 (10-20), S12 (10-21), S14 (10-21), S17 (10-18) and S19 (10-22); amounts consistent everywhere (700 Gems + 2 Skill Crystals).',
    lastVerified: '2026-10-26',
    sources: ['S2', 'S4', 'S5', 'S6', 'S7', 'S10', 'S11', 'S12', 'S14', 'S17', 'S19'],
  },
  {
    code: 'MONGOLS',
    reward: '1,000 Gems, 2 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 3 code (Mongol update). Re-confirmed this week by S2 (10-10), S4 (10-19), S5 (10-12), S6 (10-17), S7 (10-24), S10 (10-12), S11 (10-20), S12 (10-21), S14 (10-21), S17 (10-18) and S19 (10-22); amounts consistent everywhere (1,000 Gems + 2 Skill Crystals).',
    lastVerified: '2026-10-26',
    sources: ['S2', 'S4', 'S5', 'S6', 'S7', 'S10', 'S11', 'S12', 'S14', 'S17', 'S19'],
  },
  {
    code: 'LAESTRYGONIAN',
    reward: '700 Gems, 2 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 3 code. Re-confirmed this week by S2 (10-10), S4 (10-19), S5 (10-12), S6 (10-17), S7 (10-24), S10 (10-12), S11 (10-20), S12 (10-21), S14 (10-21), S17 (10-18) and S19 (10-22); amounts consistent everywhere (700 Gems + 2 Skill Crystals).',
    lastVerified: '2026-10-26',
    sources: ['S2', 'S4', 'S5', 'S6', 'S7', 'S10', 'S11', 'S12', 'S14', 'S17', 'S19'],
  },
  {
    code: 'SKILLTREE',
    reward: '5 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Re-confirmed this week by S2 (10-10), S4 (10-19), S5 (10-12), S6 (10-17), S7 (10-24), S10 (10-12), S11 (10-20), S12 (10-21), S14 (10-21), S17 (10-18) and S19 (10-22); 5 Skill Crystals consistent everywhere. No Gems component reported by any source.',
    lastVerified: '2026-10-26',
    sources: ['S2', 'S4', 'S5', 'S6', 'S7', 'S10', 'S11', 'S12', 'S14', 'S17', 'S19'],
  },
  {
    code: 'RELEASE',
    reward: '500 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Flipped 2026-10-19; holding. The expired side is now unanimous among fresh editorial sources: S4 (10-19 — flipped this week, the last large tracker to do so), S5 (10-12), S7 (10-24), S10 (10-12), S11 (10-20), S12 (10-21), S14 (10-21), S17 (10-18) and S19 (10-22). Remaining holdouts listing it active: S2 (10-10, stale next to the 10-24 reads) and the S3/S20 grab-bags. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-10-26',
    sources: ['S2', 'S3', 'S4', 'S5', 'S7', 'S10', 'S11', 'S12', 'S14', 'S17', 'S19', 'S20'],
  },
  {
    code: 'WAR',
    reward: '500 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Same flip as RELEASE (2026-10-19); holding. Expired per S4 (10-19 — flipped this week), S5 (10-12), S7 (10-24), S10 (10-12), S11 (10-20), S12 (10-21), S14 (10-21), S17 (10-18) and S19 (10-22). Holdouts still active: S2 (10-10) and the S3/S20 grab-bags. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-10-26',
    sources: ['S2', 'S3', 'S4', 'S5', 'S7', 'S10', 'S11', 'S12', 'S14', 'S17', 'S19', 'S20'],
  },
  {
    code: 'OPTIMIZE',
    reward: '700 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Same flip as RELEASE (2026-10-19); holding. Expired per S4 (10-19 — flipped this week), S5 (10-12), S7 (10-24), S10 (10-12), S11 (10-20), S12 (10-21), S14 (10-21), S17 (10-18) and S19 (10-22). Holdouts still active: S2 (10-10) and the S3/S20 grab-bags. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-10-26',
    sources: ['S2', 'S3', 'S4', 'S5', 'S7', 'S10', 'S11', 'S12', 'S14', 'S17', 'S19', 'S20'],
  },
  {
    code: 'RANKED',
    reward: '300 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Update 2 code (Ranked mode). Same flip as RELEASE (2026-10-19); holding. Expired per S4 (10-19 — flipped this week), S5 (10-12), S7 (10-24), S10 (10-12), S11 (10-20), S12 (10-21), S14 (10-21), S17 (10-18) and S19 (10-22). Holdouts still active: S2 (10-10) and the S3/S20 grab-bags. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-10-26',
    sources: ['S2', 'S3', 'S4', 'S5', 'S7', 'S10', 'S11', 'S12', 'S14', 'S17', 'S19', 'S20'],
  },
  {
    code: 'GUILD',
    reward: '300 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Update 2 code (Guilds). Same flip as RELEASE (2026-10-19); holding. Expired per S4 (10-19 — flipped this week), S5 (10-12), S7 (10-24), S10 (10-12), S11 (10-20), S12 (10-21), S14 (10-21), S17 (10-18) and S19 (10-22); S18 last read it "Check" (uncertain). Holdouts still active: S2 (10-10) and the S3/S20 grab-bags. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-10-26',
    sources: ['S2', 'S3', 'S4', 'S5', 'S7', 'S10', 'S11', 'S12', 'S14', 'S17', 'S18', 'S19', 'S20'],
  },
  {
    code: 'PARRY',
    reward: '300 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Update 2 code (Parry mechanic). Same flip as RELEASE (2026-10-19); holding. Expired per S4 (10-19 — flipped this week), S5 (10-12), S7 (10-24), S10 (10-12), S11 (10-20), S12 (10-21), S14 (10-21), S17 (10-18) and S19 (10-22). Holdouts still active: S2 (10-10) and the S3/S20 grab-bags. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-10-26',
    sources: ['S2', 'S3', 'S4', 'S5', 'S7', 'S10', 'S11', 'S12', 'S14', 'S17', 'S19', 'S20'],
  },
  {
    code: 'RAPIER',
    reward: '300 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Update 2 code (Rapier class). Same flip as RELEASE (2026-10-19); holding. Expired per S4 (10-19 — flipped this week), S5 (10-12), S7 (10-24), S10 (10-12), S11 (10-20), S12 (10-21), S14 (10-21), S17 (10-18) and S19 (10-22). Holdouts still active: S2 (10-10) and the S3/S20 grab-bags. Conflict documented, not adjudicated silently.',
    lastVerified: '2026-10-26',
    sources: ['S2', 'S3', 'S4', 'S5', 'S7', 'S10', 'S11', 'S12', 'S14', 'S17', 'S19', 'S20'],
  },
  {
    code: '1MVISITS',
    reward: '1,000 Gems',
    status: 'reported_active',
    evidenceLevel: 'E4',
    evidence: 'Single source (S1, "widely reported working"); still uncorroborated — absent from every current list checked this week (S2, S3, S4, S5, S6, S7, S10, S11, S12, S14, S17, S19, S20).',
    lastVerified: '2026-10-26',
    sources: ['S1'],
  },
  {
    code: 'credits',
    reward: '1,000 Gems',
    rewardNote: 'Reward disputed — S1 says sources disagree on the exact amount. Verify in game.',
    status: 'reported_active',
    evidenceLevel: 'E4',
    evidence: 'Single source (S1) with an internally disputed reward; absent from every current list checked this week (S2, S3, S4, S5, S6, S7, S10, S11, S12, S14, S17, S19, S20).',
    lastVerified: '2026-10-26',
    sources: ['S1'],
  },
  {
    code: 'Humvi',
    reward: null,
    status: 'unknown',
    evidenceLevel: 'unknown',
    evidence: 'Appears in S1 with no status or reward — we do not guess. Still unlisted by all other sources as of 2026-10-26.',
    lastVerified: '2026-10-26',
    sources: ['S1'],
  },
];

export const expiredCodes: ExpiredCode[] = [
  { code: 'SORRY', note: 'Flipped to expired in the Update 2 window: S11 (GameRant, 09-26) and S12 (Eurogamer, 09-26) both list it as expired. Re-confirmed this week by S4 (10-19), S5 (10-12), S7 (10-24), S10 (10-12), S11 (10-20), S12 (10-21), S14 (10-21) and S19 (10-22). Pre-update sources had it active at 1,000 Gems (reward disputed — S7 said 500 Gems). S13 (09-23), S3 and S20 still list it active — stale/grab-bag. Two-plus independent post-update sources agree; E3.' },
  { code: 'CONQUER', note: 'Flipped to expired post-Update 2: S11 (09-26) and S12 (09-26) both list it as expired. Re-confirmed this week by S4 (10-19), S5 (10-12), S7 (10-24), S10 (10-12), S11 (10-20), S12 (10-21), S14 (10-21) and S19 (10-22). S13 (09-23), S3 and S20 still list it active — stale/grab-bag. E3.' },
  { code: 'SHIELDBREAKER', note: 'Flipped to expired post-Update 2: S11 (09-26) and S12 (09-26) both list it as expired. Re-confirmed this week by S4 (10-19), S5 (10-12), S7 (10-24), S10 (10-12), S11 (10-20), S12 (10-21), S14 (10-21) and S19 (10-22). S13 (09-23), S3 and S20 still list it active — stale/grab-bag. E3.' },
  { code: 'COMMANDER', note: 'Expired per S11 (GameRant, 09-26) and S14 (Pocket Tactics, 09-29, then 10-11, 10-18, 10-21). Re-confirmed this week by S4 (10-19, explicit), S5 (10-12), S10 (10-12, explicit), S11 (10-20) and S14 (10-21). S12 (10-21) and S7 (10-24) omit it from both lists — an omission, not a revival. S13 (09-23), S3 and S20 still list it active — stale/grab-bag. E3.' },
  { code: 'BUGFIX', note: 'S2 (09-14) and S9 (09-12, nine-tracker cross-check) both reported expired; S6/S7 still listed it as active in early September — most likely expired between 09-07 and 09-14. Re-confirmed this week by S4 (10-19), S5 (10-12), S7 (10-24), S10 (10-12), S11 (10-20), S12 (10-21), S14 (10-21) and S19 (10-22). Note: the 10-10 Beebom refresh dropped BUGFIX from its expired table without listing it active — treated as a grab-bag inconsistency, not evidence of revival. S3 and S20 still list it active — grab-bag.' },
  { code: 'LEBALANCE', note: 'Same conflict pattern as BUGFIX: active per S6/S7 (early Sept), expired per S2 (09-14) and S9 (09-12). Re-confirmed this week by S4 (10-19), S5 (10-12), S7 (10-24), S10 (10-12), S11 (10-20), S12 (10-21), S14 (10-21) and S19 (10-22). Same Beebom 10-10 expired-table omission as BUGFIX. S3 and S20 still list it active — grab-bag.' },
  { code: 'D0ggy103', note: 'S2 (09-14) and S9 (09-12) say expired; S7 and S8 still list it as active — conflicting reports, newer-dated sources win. Re-confirmed this week by S4 (10-19, explicit @D0ggy103), S5 (10-12), S7 (10-24), S11 (10-20), S12 (10-21), S14 (10-21) and S19 (10-22). S3 and S20 still list it active — grab-bag.' },
  { code: 'CONQUEST', note: 'S2 (09-14) and S9 (09-12) say expired; S7 and S8 still list it as active — conflicting reports, newer-dated sources win. Re-confirmed this week by S4 (10-19), S5 (10-12), S7 (10-24), S11 (10-20), S12 (10-21), S14 (10-21) and S19 (10-22). S3 and S20 still list it active — grab-bag.' },
  { code: '10KGoal', note: 'Status conflict: S2 (09-14) reported expired, while Game Rant (09-09, via S9) reported it as a newly active code and allthings.how still lists it active. Kept expired per the newest dated source; re-confirmed this week by S5 (10-12), S7 (10-24), S11 (10-20), S14 (10-21) and S19 (10-22). No new information this week.' },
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
export const CODES_LAST_VERIFIED = '2026-10-26';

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
