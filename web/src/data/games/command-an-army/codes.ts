/**
 * Command An Army — Codes Reference Data（V1.1 Validation Release）
 *
 * 证据纪律（Release §10-12, §34）：
 * - 绝不标 Working / 100% Active / Guaranteed——除非有对应证据。
 * - 状态只用四级：verified / corroborated / reported / unknown。
 * - 两个以上独立信源一致 → corroborated；单一信源 → reported；信源互相矛盾 → 冲突写在该条 code 上。
 * - GameMeta 无游戏内访问权限，verified 级暂不可达——这是事实，不是偷懒。
 *
 * 多源矩阵（2026-10-19 联网复核，Update 3 窗口第四周 / [UPD] class-update 窗口）：
 * S1 commandanarmy.me 09-06（stale，不再逐条引用）
 * S2 Beebom —— 10-10 版仍生效：15 个 active（含 COSMETIC/GUILDFIX 与争议七码）；expired 表印 7 个（BUGFIX/LEBALANCE 从其 expired 表消失——内部不一致，grab-bag 倾向）
 * S3 TryHardGuides —— 10-05 版仍生效：grab-bag（仍把 SORRY/CONQUER/SHIELDBREAKER/@D0ggy103/CONQUEST/LEBALANCE/BUGFIX 列 active）→ 仅用于存在性佐证
 * S4 GamesRadar+ —— ~10-12：COSMETIC 列 new（2,500 Gems+10 SC）；仍把 RELEASE/WAR/OPTIMIZE/RANKED/GUILD/PARRY/RAPIER 列 active（本周唯一与其他大源一致的 active 方 holdout）；正文部分不可抓
 * S5 games.gg 09-14 | S6 ProGameGuides 09-06（均 stale）
 * S7 Destructoid —— 10-15 → 10-18 刷新（转为 fresh）：新增 CLASSES（2.5k Gems+10 SC, New）；COSMETIC=2.5k；RELEASE/WAR/OPTIMIZE/RANKED/GUILD/PARRY/RAPIER 全部 expired；GUILDFIX 仍 active（5k+10 SC）
 * S8 commandanarmygame.wiki | S9 commandanarmycodes.wiki（均 stale）
 * S10 Radio Times —— 10-12 发布版生效：active 8 个（COSMETIC 2.5k NEW、GUILDFIX 5k、LAESTRYGONIAN、UPDATE3、MONGOLS、SKILLTREE、OCTOBER3、SATURDAY）；expired 表 = 争议七码 + SORRY/CONQUER/SHIELDBREAKER/COMMANDER（GUILDFIX 不在 expired 表）
 * S11 GameRant —— 10-16 更新（Artur Novichenko）；正文反爬拦截，摘要仅见 "Gems, Orange Gems" 字样，不可用于裁决
 * S12 Eurogamer —— 10-10 版：working = GUILDFIX/LAESTRYGONIAN/UPDATE3/MONGOLS/SKILLTREE/OCTOBER3/SATURDAY + COSMETIC（2,500 Gems+10 SC, NEW）；expired = 争议七码 + SORRY/CONQUER/SHIELDBREAKER
 * S13 command-an-army.com 09-23（stale）
 * S14 Pocket Tactics —— 10-18 刷新：新增 CLASSES（2.5k+10 SC, new!，标 [UPD]）；COSMETIC 仍 5k active；GUILDFIX 翻为 expired；争议七码 expired
 * S15/S16 YouTube 创作者视频（10 月初 / 10-12 周，社区源， aging）
 * S17 PCGamesN —— 新源，10-18：与 S14 同 Network N 所有者（独立性按一家计）；状态与 S14 完全一致（CLASSES new、GUILDFIX expired、争议七码 expired）
 * S18 Roblox Den —— 2026 年 10 月版：7 个 active（COSMETIC 2,500、SKILLTREE、UPDATE3、MONGOLS、LAESTRYGONIAN、SATURDAY、OCTOBER3）；GUILDFIX 与 GUILD 标 "Check"（存疑）
 * S19 commandanarmy.cc —— 10-15 复核：7 个 active；称 GUILDFIX 已 expired（引 Eurogamer+PT，10-14）——Eurogamer 侧未能独立证实
 * 本周结论：
 * 新增 CLASSES（2,500 Gems+10 SC；S7/S14/S17 三源一致、其中两家 10-18 当日；与 [UPD]/Archer class 更新窗口同期（YouTube 社区视频 10-17）；E3）；
 * 争议七码（RELEASE/WAR/OPTIMIZE/RANKED/GUILD/PARRY/RAPIER）翻为 reported_expired——截至 10-19 六家编辑源（S12 10-10、S10 10-12、S14 10-18、S17 10-18、S7 10-18，另有 S18/S19 聚合佐证）一致 expired；holdout 为 S2（10-10）与 S4（~10-12）；冲突逐条写在该码上，不作无记录裁决；
 * GUILDFIX 冲突升级：S14+S17（10-18）翻为 expired，但 S7（10-18 当日）仍 active、S10（10-12）/S2（10-10）active、S18 标 "Check" → 维持 reported_active 并记冲突，下周继续复核；
 * COSMETIC 金额冲突扩大：2,500 方 = S12（10-10）+S10（10-12）+S4（~10-12）+S7（10-18）；5,000 方 = S2（10-10）+S14（10-18）→ rewardNote 更新，不裁决；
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
  S2: 'Beebom codes list — 2026-10-10 version still served: 15 codes listed active (incl. COSMETIC, GUILDFIX and the contested seven); its expired table now prints only 7 (BUGFIX/LEBALANCE vanished from it — internal inconsistency, grab-bag tendency)',
  S3: 'Try Hard Guides — 2026-10-05 version still served; grab-bag list still carries pre-Update 2 codes as active, so used only for existence cross-checks',
  S4: 'GamesRadar+ — ~2026-10-12: COSMETIC listed new at 2,500 Gems + 10 Skill Crystals; still lists RELEASE/WAR/OPTIMIZE/RANKED/GUILD/PARRY/RAPIER as active (the only large-tracker holdout on that group); body only partially retrievable',
  S5: 'games.gg — 2026-09-14 (stale: still pre-Update 2)',
  S6: 'Pro Game Guides — updated 2026-09-06 (stale)',
  S7: 'Destructoid — refreshed 2026-10-15 → 10-18 (fresh again): adds CLASSES (2.5k Gems + 10 Skill Crystals, New); COSMETIC at 2,500; RELEASE/WAR/OPTIMIZE/RANKED/GUILD/PARRY/RAPIER all expired; GUILDFIX still listed active at 5k Gems + 10 Skill Crystals',
  S8: 'commandanarmygame.wiki — fan wiki, September 2026 (stale)',
  S9: 'commandanarmycodes.wiki — cross-checks nine trackers, last checked 2026-09-12 (stale)',
  S10: 'Radio Times — published 2026-10-12: 8 active codes (COSMETIC 2.5k marked NEW, GUILDFIX 5k, LAESTRYGONIAN, UPDATE3, MONGOLS, SKILLTREE, OCTOBER3, SATURDAY); expired table = the contested seven plus SORRY/CONQUER/SHIELDBREAKER/COMMANDER (GUILDFIX NOT in the expired table)',
  S11: 'GameRant — updated 2026-10-16 (Artur Novichenko); body blocked by anti-bot, snippet only mentions "Gems, Orange Gems" — not usable for adjudication',
  S12: 'Eurogamer — 2026-10-10 version: working list = GUILDFIX, LAESTRYGONIAN, UPDATE3, MONGOLS, SKILLTREE, OCTOBER3, SATURDAY plus COSMETIC at 2,500 Gems + 10 Skill Crystals (NEW); expired = the contested seven plus SORRY/CONQUER/SHIELDBREAKER',
  S13: 'command-an-army.com — updated 2026-09-23; still lists SORRY/CONQUER/SHIELDBREAKER/COMMANDER as active — treated as stale on conflict',
  S14: 'Pocket Tactics — updated 2026-10-18: adds CLASSES (2.5k gems + ten skill crystals, new!, tagged [UPD]); COSMETIC still 5k active; GUILDFIX moved to expired; the contested seven expired',
  S15: 'YouTube creator videos, early October 2026 (community source) — mention MONGOLS/UPDATE3/LAESTRYGONIAN/SKILLTREE code existence; no reward amounts given',
  S16: 'YouTube creator videos, week of 2026-10-12 (community source) — GUILDFIX 5,000 Gems + 10 Skill Crystals; SKILLTREE 5 Skill Crystals; an Archer-class update-window video appeared ~2026-10-17',
  S17: 'PCGamesN — new source, updated 2026-10-18: same Network N owner as S14 (counts once for independence); state mirrors S14 exactly (CLASSES new, GUILDFIX expired, contested seven expired)',
  S18: 'Roblox Den — October 2026 version: 7 active (COSMETIC 2,500; SKILLTREE; UPDATE3; MONGOLS; LAESTRYGONIAN; SATURDAY; OCTOBER3); GUILDFIX and GUILD marked "Check" (uncertain)',
  S19: 'commandanarmy.cc — 2026-10-15 cross-check: 7 active codes; claims GUILDFIX expired citing Eurogamer + Pocket Tactics (10-14) — the Eurogamer side could not be independently confirmed',
} as const;

export const codes: ArmyCode[] = [
  {
    code: 'CLASSES',
    reward: '2,500 Gems, 10 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'New this week. Three sources agree on the code and the exact bundle — S7 (Destructoid, 10-18, marked New), S14 (Pocket Tactics, 10-18, tagged [UPD]) and S17 (PCGamesN, 10-18, new!). S14/S17 are the same owner (Network N), so independence rests on S7 + Network N. Arrived with the [UPD] class-update window; a YouTube creator video dated ~10-17 references an Archer-class update, corroborating the update window (community source only).',
    lastVerified: '2026-10-19',
    sources: ['S7', 'S14', 'S17'],
  },
  {
    code: 'COSMETIC',
    reward: '5,000 Gems, 10 Skill Crystals',
    rewardNote: 'Reward amount in conflict — the 2,500-Gems side has grown: S12 (Eurogamer, 10-10), S10 (Radio Times, 10-12), S4 (GamesRadar+, ~10-12) and S7 (Destructoid, 10-18) print 2,500 Gems + 10 Skill Crystals; S2 (Beebom, 10-10) and S14 (Pocket Tactics, 10-18) print 5,000 Gems + 10 Skill Crystals. The 10 Skill Crystals part agrees everywhere. Not adjudicated.',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Second week. Existence and active status corroborated by every fresh source this week — S2 (10-10), S12 (10-10, NEW), S10 (10-12, NEW), S4 (~10-12, new), S7 (10-18), S14 (10-18), S18 and S19. Reward bundle follows the Skill Crystals currency introduced in Update 3.',
    lastVerified: '2026-10-19',
    sources: ['S2', 'S4', 'S7', 'S10', 'S12', 'S14', 'S18', 'S19'],
  },
  {
    code: 'GUILDFIX',
    reward: '5,000 Gems, 10 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'STATUS CONTESTED as of 2026-10-19 — not adjudicated, and the conflict escalated this week. The Network N pair moved it to expired: S14 (Pocket Tactics, 10-18) and S17 (PCGamesN, 10-18). Against that: S7 (Destructoid, 10-18 — same-day fresh) still lists it active at 5k + 10 SC, S10 (Radio Times, 10-12) lists it active and does NOT include it in its expired table, S2 (Beebom, 10-10) lists it active, and S18 (Roblox Den) marks it "Check" (uncertain). S19 (commandanarmy.cc, 10-15) claims Eurogamer also lists it expired — that could not be confirmed on Eurogamer\'s own page. Kept reported_active on the freshest same-day source (S7) plus two others; flagged again for next week.',
    lastVerified: '2026-10-19',
    sources: ['S2', 'S7', 'S10', 'S14', 'S16', 'S17', 'S18'],
  },
  {
    code: 'SATURDAY',
    reward: '1,000 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 3-window code. Re-confirmed this week by S2 (10-10), S10 (10-12), S12 (10-10), S7 (10-18), S14 (10-18), S17 (10-18) and S18; amount 1,000 Gems consistent across all of them.',
    lastVerified: '2026-10-19',
    sources: ['S2', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18'],
  },
  {
    code: 'OCTOBER3',
    reward: '1,000 Gems',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 3-window code. Re-confirmed this week by S2 (10-10), S10 (10-12), S12 (10-10), S7 (10-18), S14 (10-18), S17 (10-18) and S18; amount 1,000 Gems consistent across all of them.',
    lastVerified: '2026-10-19',
    sources: ['S2', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18'],
  },
  {
    code: 'UPDATE3',
    reward: '700 Gems, 2 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 3 code. Re-confirmed this week by S12 (10-10), S2 (10-10), S10 (10-12), S7 (10-18), S14 (10-18), S17 (10-18) and S18; amounts consistent everywhere (700 Gems + 2 Skill Crystals).',
    lastVerified: '2026-10-19',
    sources: ['S2', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18'],
  },
  {
    code: 'MONGOLS',
    reward: '1,000 Gems, 2 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 3 code (Mongol update). Re-confirmed this week by S12 (10-10), S2 (10-10), S10 (10-12), S7 (10-18), S14 (10-18), S17 (10-18) and S18; amounts consistent everywhere (1,000 Gems + 2 Skill Crystals).',
    lastVerified: '2026-10-19',
    sources: ['S2', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18'],
  },
  {
    code: 'LAESTRYGONIAN',
    reward: '700 Gems, 2 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Update 3 code. Re-confirmed this week by S12 (10-10), S2 (10-10), S10 (10-12), S7 (10-18), S14 (10-18), S17 (10-18) and S18; amounts consistent everywhere (700 Gems + 2 Skill Crystals).',
    lastVerified: '2026-10-19',
    sources: ['S2', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18'],
  },
  {
    code: 'SKILLTREE',
    reward: '5 Skill Crystals',
    status: 'reported_active',
    evidenceLevel: 'E3',
    evidence: 'Re-confirmed this week by S2 (10-10), S10 (10-12), S12 (10-10), S7 (10-18), S14 (10-18), S17 (10-18) and S18; 5 Skill Crystals consistent everywhere. No Gems component reported by any source.',
    lastVerified: '2026-10-19',
    sources: ['S2', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18'],
  },
  {
    code: 'RELEASE',
    reward: '500 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'STATUS FLIPPED 2026-10-12 → 2026-10-19: reported_active → reported_expired. Last week the field was split (S12/S14 expired vs S2/S10/S3 active) and the flip was deferred to this re-check. Since then the expired side has grown to five fresh editorial sources — S12 (10-10), S10 (10-12, explicit expired table), S14 (10-18), S17 (10-18), S7 (10-18) — plus aggregators S18 and S19. Holdouts still listing it active: S2 (10-10) and S4 (~10-12); S3 is a stale grab-bag. Flipped per the newest-dated independent sources; the residual conflict is documented here, not adjudicated silently.',
    lastVerified: '2026-10-19',
    sources: ['S2', 'S4', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19'],
  },
  {
    code: 'WAR',
    reward: '500 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Same flip as RELEASE (2026-10-19): expired per five fresh editorial sources — S12 (10-10), S10 (10-12), S14 (10-18), S17 (10-18), S7 (10-18) — plus S18/S19. Holdouts still active: S2 (10-10), S4 (~10-12). Conflict documented, not adjudicated silently.',
    lastVerified: '2026-10-19',
    sources: ['S2', 'S4', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19'],
  },
  {
    code: 'OPTIMIZE',
    reward: '700 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Same flip as RELEASE (2026-10-19): expired per five fresh editorial sources — S12 (10-10), S10 (10-12), S14 (10-18), S17 (10-18), S7 (10-18) — plus S18/S19. Holdouts still active: S2 (10-10), S4 (~10-12). Conflict documented, not adjudicated silently.',
    lastVerified: '2026-10-19',
    sources: ['S2', 'S4', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19'],
  },
  {
    code: 'RANKED',
    reward: '300 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Update 2 code (Ranked mode). Same flip as RELEASE (2026-10-19): expired per five fresh editorial sources — S12 (10-10), S10 (10-12), S14 (10-18), S17 (10-18), S7 (10-18) — plus S18 (Roblox Den lists it expired explicitly) and S19. Holdouts still active: S2 (10-10), S4 (~10-12). Conflict documented, not adjudicated silently.',
    lastVerified: '2026-10-19',
    sources: ['S2', 'S4', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19'],
  },
  {
    code: 'GUILD',
    reward: '300 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Update 2 code (Guilds). Same flip as RELEASE (2026-10-19): expired per five fresh editorial sources — S12 (10-10), S10 (10-12), S14 (10-18), S17 (10-18), S7 (10-18) — plus S19; S18 marks it "Check" (uncertain). Holdouts still active: S2 (10-10), S4 (~10-12). Conflict documented, not adjudicated silently.',
    lastVerified: '2026-10-19',
    sources: ['S2', 'S4', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19'],
  },
  {
    code: 'PARRY',
    reward: '300 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Update 2 code (Parry mechanic). Same flip as RELEASE (2026-10-19): expired per five fresh editorial sources — S12 (10-10), S10 (10-12), S14 (10-18), S17 (10-18), S7 (10-18) — plus S18 (lists it expired explicitly) and S19. Holdouts still active: S2 (10-10), S4 (~10-12). Conflict documented, not adjudicated silently.',
    lastVerified: '2026-10-19',
    sources: ['S2', 'S4', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19'],
  },
  {
    code: 'RAPIER',
    reward: '300 Gems',
    status: 'reported_expired',
    evidenceLevel: 'E3',
    evidence: 'Update 2 code (Rapier class). Same flip as RELEASE (2026-10-19): expired per five fresh editorial sources — S12 (10-10), S10 (10-12), S14 (10-18), S17 (10-18), S7 (10-18) — plus S18 (lists it expired explicitly) and S19. Holdouts still active: S2 (10-10), S4 (~10-12). Conflict documented, not adjudicated silently.',
    lastVerified: '2026-10-19',
    sources: ['S2', 'S4', 'S7', 'S10', 'S12', 'S14', 'S17', 'S18', 'S19'],
  },
  {
    code: '1MVISITS',
    reward: '1,000 Gems',
    status: 'reported_active',
    evidenceLevel: 'E4',
    evidence: 'Single source (S1, "widely reported working"); still uncorroborated — absent from every current list checked this week (S2, S7, S10, S12, S14, S17, S18, S19).',
    lastVerified: '2026-10-19',
    sources: ['S1'],
  },
  {
    code: 'credits',
    reward: '1,000 Gems',
    rewardNote: 'Reward disputed — S1 says sources disagree on the exact amount. Verify in game.',
    status: 'reported_active',
    evidenceLevel: 'E4',
    evidence: 'Single source (S1) with an internally disputed reward; absent from every current list checked this week (S2, S7, S10, S12, S14, S17, S18, S19).',
    lastVerified: '2026-10-19',
    sources: ['S1'],
  },
  {
    code: 'Humvi',
    reward: null,
    status: 'unknown',
    evidenceLevel: 'unknown',
    evidence: 'Appears in S1 with no status or reward — we do not guess. Still unlisted by all other sources as of 2026-10-19.',
    lastVerified: '2026-10-19',
    sources: ['S1'],
  },
];

export const expiredCodes: ExpiredCode[] = [
  { code: 'SORRY', note: 'Flipped to expired in the Update 2 window: S11 (GameRant, 09-26) and S12 (Eurogamer, 09-26) both list it as expired. Re-confirmed expired by S14 (10-11 and 10-18), S12 (10-10) and S10 (Radio Times, 10-12, explicit expired table). Pre-update sources had it active at 1,000 Gems (reward disputed — S7 said 500 Gems). S13 (09-23) and S3 still list it active but both are stale/grab-bag. Two-plus independent post-update sources agree; E3.' },
  { code: 'CONQUER', note: 'Flipped to expired post-Update 2: S11 (09-26) and S12 (09-26) both list it as expired. Re-confirmed expired by S14 (10-11 and 10-18), S12 (10-10) and S10 (10-12). S13 (09-23) and S3 still list it active — stale/grab-bag. E3.' },
  { code: 'SHIELDBREAKER', note: 'Flipped to expired post-Update 2: S11 (09-26) and S12 (09-26) both list it as expired. Re-confirmed expired by S14 (10-11 and 10-18), S12 (10-10) and S10 (10-12). S13 (09-23) and S3 still list it active — stale/grab-bag. E3.' },
  { code: 'COMMANDER', note: 'Expired per S11 (GameRant, 09-26) and S14 (Pocket Tactics, 09-29, 10-11 and 10-18). Re-confirmed by S10 (Radio Times, 10-12, explicit expired table). S12 (10-10) omits it from the expired list — no source lists it active this week. S13 (09-23) and S3 still list it active — stale/grab-bag. E3.' },
  { code: 'BUGFIX', note: 'S2 (09-14) and S9 (09-12, nine-tracker cross-check) both reported expired; S6/S7 still listed it as active in early September — most likely expired between 09-07 and 09-14. Re-confirmed expired by S11 (09-26), S14 (09-29, 10-11, 10-18), S17 (10-18) and S7 (10-18). Note: the 10-10 Beebom refresh dropped BUGFIX from its expired table without listing it active — treated as a grab-bag inconsistency, not evidence of revival. S3 still lists it active — grab-bag.' },
  { code: 'LEBALANCE', note: 'Same conflict pattern as BUGFIX: active per S6/S7 (early Sept), expired per S2 (09-14) and S9 (09-12). Re-confirmed expired by S11 (09-26), S14 (09-29, 10-11, 10-18), S17 (10-18) and S7 (10-18). Same Beebom 10-10 expired-table omission as BUGFIX. S3 still lists it active — grab-bag.' },
  { code: 'D0ggy103', note: 'S2 (09-14) and S9 (09-12) say expired; S7 and S8 still list it as active — conflicting reports, newer-dated sources win. Re-confirmed expired by S11 (09-26), S14 (09-29, 10-11, 10-18), S17 (10-18) and S7 (10-18). S3 still lists it active — grab-bag.' },
  { code: 'CONQUEST', note: 'S2 (09-14) and S9 (09-12) say expired; S7 and S8 still list it as active — conflicting reports, newer-dated sources win. Re-confirmed expired by S11 (09-26), S14 (09-29, 10-11, 10-18), S17 (10-18) and S7 (10-18). S3 still lists it active — grab-bag.' },
  { code: '10KGoal', note: 'Status conflict: S2 (09-14) reported expired, while Game Rant (09-09, via S9) reported it as a newly active code and allthings.how still lists it active. Kept expired per the newest dated source; re-confirmed expired by S11 (09-26), S14 (10-11, 10-18), S17 (10-18) and S7 (10-18). No new information this week.' },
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
export const CODES_LAST_VERIFIED = '2026-10-19';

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
