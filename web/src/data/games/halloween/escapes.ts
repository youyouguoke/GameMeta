import type { RouteDef, ItemDef, Evidence } from '../../../lib/decision/escape/types';

/**
 * Halloween: The Game — Gameplay Reference Data（PRD §12, §47 Day 1）
 *
 * Evidence discipline (PRD §14, §15):
 * - Every mechanic carries an evidence level; unverified details stay `unknown` — no hardcoded precise values.
 * - Police Wagon keeps only the conditional chain — no hardcoded counts/times/spawn points.
 * - Data is separate from UI / Decision Engine: change facts here, never in the engine.
 *
 * PATCH: 1.0.2 · LAST VERIFIED: 2026-09-16
 * empiricalValidation is false across the board (no large real-match dataset, PRD §25).
 *
 * 2026-09-28 cron note: patches 1.0.3 (09-22, balance: civilian melee rebalance,
 * Downed-Michael buffs, weapon power tuning, challenge tracking fixes) and
 * 1.0.4 (09-25, console 1.013: grab-struggle fixes, Loomis crash fix, Xbox
 * stability) have shipped since this data was verified. Neither patch notes
 * document changes to escape-route requirements, but route facts below have
 * NOT been re-verified against 1.0.3/1.0.4 — re-verification is pending.
 * 2026-10-05 cron re-check: no patch newer than 1.0.4 found (official news page,
 * SteamDB and MP1st all stop at 1.0.4 / 09-25).
 * 2026-10-12 cron re-check: still no patch newer than 1.0.4 (official news index,
 * halloween-thegame.wiki patch log and MP1st all stop at 1.0.4 / 09-26).
 * 2026-10-19 cron re-check: NEWER PATCHES FOUND — 1.1.0 (10-06, QoL/performance
 * update, SteamDB build 25745427) and hotfix 1.1.1 (10-16, crash fixes; console
 * update 1.017 per MP1st) have shipped. First DLC "Tower Farm" (free map)
 * announced for 10-27. Neither patch's published notes document escape-route
 * requirement changes, but route facts below have NOT been re-verified against
 * 1.1.x — re-verification is pending.
 * PATCH_VERSION stays '1.0.2' until that re-check happens; do not read it as
 * "current game patch".
 * 2026-10-26 cron re-check: no patch newer than 1.1.1 (10-16) found — official
 * news index, SteamDB and web search all stop at 1.1.1; first DLC "Tower Farm"
 * (free map) is due 2026-10-27 per the 1.1.0 announcement, so expect movement
 * next week. PATCH_VERSION unchanged.
 * 2026-11-09 cron re-check: patch 1.2.0 "Tower Farm Terror" shipped 2026-10-27
 * (official news page; console build 1.020 per MP1st) — first major content
 * update: Tower Farm map, Scythe starting weapon, two new Civilians (Eugene,
 * Michelle), Twitch Drops, balance pass — AND a NEW SEWER ESCAPE TYPE on the
 * Tower Farm map. Route facts below remain verified only against 1.0.2-era
 * data and have NOT been re-verified against 1.1.x/1.2.x balance; the sewer
 * escape has no entry here at all (registered as a known gap — no fabricated
 * requirements). PATCH_VERSION stays '1.0.2' until a route-level re-check.
 * 2026-11-16 cron re-check: official Community Update Nov 2026 (11-13) announces
 * Patch 1.3.0 shipping "next week" (~2026-11-20) — Reality Tear stagger
 * reduction + cooldown fix, victory scoring threshold rebalance, Prestige
 * Challenge cancel/re-roll + 48h timer, door knocking + door physics, HUD
 * customization, VOIP/UE 5.8 upgrade, and adjustments to Bolt Cutter spawn
 * rates and durability; community coverage also notes NEW sewer-hatch escape
 * locations and new vehicle/bike/CB-radio spawns. 1.3.0 is ANNOUNCED, not yet
 * live; last shipped patch remains 1.2.0 (10-27). Route facts below remain
 * unverified against 1.1.x/1.2.x and will also drift under 1.3.0 loot changes;
 * the sewer-gap entry remains open. PATCH_VERSION stays '1.0.2' until a
 * route-level re-check.
 * 2026-11-23 cron re-check: Patch 1.3.0 is OFFICIALLY DELAYED — the developer
 * statement (2026-11-19, via @HalloweenTVG, carried by infinity-area.com)
 * cites a critical crash from the Unreal Engine 5.8 upgrade; no new release
 * date announced ("we will provide updates here as they become available").
 * The 11-13 Community Update remains the newest official news post. Last
 * shipped patch stays 1.2.0 Tower Farm Terror (10-27). PATCH_VERSION stays
 * '1.0.2' until a route-level re-check.
 * 2026-11-30 cron re-check: the official news index surfaced three hotfixes
 * shipped right after 1.2.0 that earlier notes missed — 1.2.1 (10-28: Scythe
 * Progressive Challenge access fix, DLSS-G frame drops, controller graphics
 * navigation), 1.2.2 (10-29: crash fixes, Eugene/Michelle loadout reset,
 * Kitchen Knife level display, multiple Escape interact ANIMATION fixes —
 * animations only, no escape-route requirement changes documented) and
 * 1.2.3 (11-02: crash fixes, DLC Offline Mode fix). Last shipped patch is
 * therefore 1.2.3 (11-02), not 1.2.0. Patch 1.3.0 remains officially
 * DELAYED with no new date — the Community Update Nov 2026 (11-13) is still
 * the newest official post. Route facts below remain verified only against
 * 1.0.2-era data. PATCH_VERSION stays '1.0.2' until a route-level re-check.
 * 2026-12-07 cron re-check: Patch 1.3.0 SHIPPED 2026-11-30 (official patch
 * notes at halloweengame.com/news/patch-notes-1-3-0) — the 11-19 delay is
 * resolved. Headline changes: new VoIP system, loadout swapping in
 * matchmaking lobbies, Unreal Engine 5.8 upgrade (FSR 4.1.1 / DLSS 4.5),
 * two new Resident types (Elderly, Vagrant), Reality Tear exit rework,
 * Prestige Challenge cancel/reroll + 48h timer — AND the SEWER HATCH ESCAPE
 * added to Haddonfield Heights, Orange Grove Estates, Haddonfield Town
 * Center and East Haddonfield (escape spawn pool unchanged, spawns retuned).
 * Bolt Cutter spawn count AND max durability both reduced, so route facts
 * below drift further from live. The known sewer-gap entry is now officially
 * confirmed on four maps but still has no requirements entry here — no
 * fabricated data. Route facts remain verified only against 1.0.2-era data
 * and have NOT been re-verified against 1.1.x/1.2.x/1.3.0.
 * PATCH_VERSION stays '1.0.2' until a route-level re-check.
 * 2026-12-14 cron re-check: official news index (halloweengame.com/news,
 * live-read) and Steam news still stop at Patch 1.3.0 (2026-11-30; console
 * build 1.030). The smaller December bug-fix/crash-fix/balance update teased
 * in the 2026-11-13 Community Update has NOT shipped as of 2026-12-14 (the
 * Winter Update remains slated for Q1 2027). No hotfix 1.3.1+ found. Route
 * facts below remain verified only against 1.0.2-era data and have NOT been
 * re-verified against 1.1.x/1.2.x/1.3.0; the sewer-gap entry stays open.
 * PATCH_VERSION stays '1.0.2' until a route-level re-check.
 */

export const PATCH_VERSION = '1.0.2';
export const LAST_VERIFIED = '2026-09-16';

export const items: ItemDef[] = [
  { id: 'escape-key', name: 'Escape Key', status: 'verified' },
  { id: 'bolt-cutters', name: 'Bolt Cutters', status: 'verified' },
  { id: 'repair-kit', name: 'Repair Kit', status: 'verified' },
  { id: 'gas-can', name: 'Gas Can', status: 'verified' },
  { id: 'sedan-keys', name: 'Sedan Keys', status: 'verified' },
  { id: 'fuse', name: 'Fuse', status: 'verified' },
  {
    id: 'telephone',
    name: 'Telephone (Working)',
    status: 'limited',
    note: 'Entry condition for the Police Wagon chain; available locations vary with match state — no fixed-position claims.',
  },
];

export const routes: RouteDef[] = [
  {
    id: 'storm-cellar',
    slug: 'storm-cellar',
    name: 'Storm Cellar',
    status: 'verified',
    requirements: [
      { mode: 'any', items: ['escape-key', 'bolt-cutters'], label: 'Escape Key or Bolt Cutters' },
    ],
    knownMechanics: [
      'Cellar hatch entrance; opened with an Escape Key or Bolt Cutters.',
      'The hatch is usually blocked by vines or wooden boards — clear the obstruction before attempting to open it (reported by most sources).',
      'Open time varies with match state — the tool makes no fixed-duration claims.',
    ],
    prepSteps: [
      'Clear the vines or wooden boards blocking the cellar hatch before using your Escape Key or Bolt Cutters.',
    ],
    evidence: ['EV-01', 'EV-05', 'EV-06'],
    sourceVersion: '1.0.2',
    lastVerified: '2026-09-16',
  },
  {
    id: 'sedan',
    slug: 'sedan',
    name: 'Sedan',
    status: 'verified',
    requirements: [
      { mode: 'all', items: ['repair-kit', 'gas-can', 'sedan-keys'], label: 'Repair Kit + Gas Can + Sedan Keys' },
    ],
    knownMechanics: [
      'With all three items the sedan can reach a Ready state.',
      'Ready is a state, not a permanent unlock — in-match conditions can regress; re-confirm before committing.',
    ],
    evidence: ['EV-02', 'EV-05'],
    sourceVersion: '1.0.2',
    lastVerified: '2026-09-16',
  },
  {
    id: 'outer-gate',
    slug: 'outer-gate',
    name: 'Outer Gate',
    status: 'verified',
    requirements: [
      { mode: 'all', items: ['fuse'], label: 'Fuse' },
      { mode: 'any', items: ['escape-key', 'bolt-cutters'], label: 'Escape Key or Bolt Cutters' },
    ],
    knownMechanics: [
      'Requires a Fuse to restore power, plus an Escape Key or Bolt Cutters for the gate.',
      'The gate is usually blocked by vines or wooden boards — clear the obstruction before restoring power and opening it (reported by most sources).',
      'Current gate state varies per match — the tool never assumes identical in-match states.',
    ],
    prepSteps: [
      'Clear the vines or wooden boards blocking the Outer Gate before restoring power and opening it.',
    ],
    evidence: ['EV-03', 'EV-05', 'EV-06'],
    sourceVersion: '1.0.2',
    lastVerified: '2026-09-16',
  },
  {
    id: 'police-wagon',
    slug: 'police-wagon',
    name: 'Police Wagon',
    status: 'limited',
    requirements: [
      { mode: 'all', items: ['telephone'], label: 'Available telephone (chain entry)' },
    ],
    conditionalSteps: [
      'Phone Available',
      'Police Call Progress',
      'Police Response',
      'Wagon Available',
    ],
    knownMechanics: [
      'Conditional chain: telephone available → police call progress → police response → wagon arrival.',
      'No hardcoded call counts, exact times, or fixed spawn locations (PRD §15).',
    ],
    evidence: ['EV-04'],
    sourceVersion: '1.0.2',
    lastVerified: '2026-09-16',
  },
  {
    id: 'police-car',
    slug: 'police-car',
    name: 'Police Car',
    status: 'limited',
    avoidDefault: true,
    requirements: [
      { mode: 'any', items: ['escape-key', 'bolt-cutters'], label: 'Escape Key or Bolt Cutters' },
    ],
    knownMechanics: [
      'Conditional escape route; not treated as the default best route (PRD §15).',
      'Appearance is strongly match-state dependent; evidence is limited.',
    ],
    evidence: ['EV-04'],
    sourceVersion: '1.0.2',
    lastVerified: '2026-09-16',
  },
];

export const evidence: Evidence[] = [
  {
    id: 'EV-01', level: 'E3', source: 'E3 Corroborated — multiple independent reliable sources',
    verifies: 'Storm Cellar opening-tool requirement (Escape Key / Bolt Cutters)',
    patch: '1.0.2', date: '2026-09-16',
  },
  {
    id: 'EV-02', level: 'E3', source: 'E3 Corroborated — multiple independent reliable sources',
    verifies: 'Sedan three-item requirement (Repair Kit / Gas Can / Sedan Keys)',
    patch: '1.0.2', date: '2026-09-16',
  },
  {
    id: 'EV-03', level: 'E3', source: 'E3 Corroborated — multiple independent reliable sources',
    verifies: 'Outer Gate fuse + opening-tool requirement',
    patch: '1.0.2', date: '2026-09-16',
  },
  {
    id: 'EV-04', level: 'E4', source: 'E4 Community — single reliable source, not independently verified',
    verifies: 'Police Wagon conditional chain and Police Car conditional mechanics',
    patch: '1.0.2', date: '2026-09-16',
  },
  {
    id: 'EV-05', level: 'E4', source: 'E4 Community — community observation',
    verifies: 'Auxiliary mechanic descriptions for Storm Cellar / Sedan (not decision-critical)',
    patch: '1.0.2', date: '2026-09-16',
  },
  {
    id: 'EV-06', level: 'E3', source: 'E3 Corroborated — multiple independent reliable sources',
    verifies: 'Obstacle-clearing prerequisite (vines / wooden boards) before opening Storm Cellar or Outer Gate',
    patch: '1.0.2', date: '2026-09-16',
  },
];

export const getRoute = (id: string): RouteDef | undefined => routes.find((r) => r.id === id);
export const getItem = (id: string): ItemDef | undefined => items.find((i) => i.id === id);
export const getEvidence = (id: string): Evidence | undefined => evidence.find((e) => e.id === id);
