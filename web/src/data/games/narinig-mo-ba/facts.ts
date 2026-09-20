/**
 * Narinig Mo Ba? — Facts（方案 §23/§26）。
 * 每个事实挂 evidence_level + source + last_verified + game_version。
 */

import type { EvidenceLevel } from '../../../lib/evidence';

export interface NmbFact {
  id: string;
  claim: string;
  evidenceLevel: EvidenceLevel;
  sourceId: string;
  lastVerified: string;
  version: string; // 该事实对应的版本语境
}

export const NMB_FACTS: NmbFact[] = [
  {
    id: 'F01',
    claim: 'Narinig Mo Ba? is a story-driven psychological horror game presented as a cozy sari-sari store simulator (visual novel / working simulator).',
    evidenceLevel: 'E1', sourceId: 'S1', lastVerified: '2026-09-17', version: 'v1.1.1',
  },
  {
    id: 'F02',
    claim: 'The developers state the only real and safe way to play or download the game is the official itch.io page; there is no Apple App Store or Google Play version.',
    evidenceLevel: 'E1', sourceId: 'S1', lastVerified: '2026-09-17', version: 'v1.1.1',
  },
  {
    id: 'F03',
    claim: 'On 2026-09-17 the update added official, improved touchscreen device support (tablets, iPads, phones). The original was mouse-and-keyboard first.',
    evidenceLevel: 'E1', sourceId: 'S2', lastVerified: '2026-09-17', version: 'v1.1.0',
  },
  {
    id: 'F04',
    claim: 'v1.1.1 (2026-09-17) is a small bugfix that fixes a softlock towards the end of the story. Older builds can softlock near the ending.',
    evidenceLevel: 'E1', sourceId: 'S2', lastVerified: '2026-09-17', version: 'v1.1.1',
  },
  {
    id: 'F05',
    claim: 'The game was made in 4 days for Game Jam Los Baños 2026; a post-jam browser build released 2026-07-25 plays inside the itch.io page.',
    evidenceLevel: 'E1', sourceId: 'S4', lastVerified: '2026-09-17', version: 'post-jam',
  },
  {
    id: 'F06',
    claim: 'The team (students) rebranded from VC Studios to Sealog Studios on 2026-09-13 and communicates via their official devlogs/socials.',
    evidenceLevel: 'E1', sourceId: 'S3', lastVerified: '2026-09-17', version: 'v1.1.1',
  },
  {
    id: 'F07',
    claim: 'Controls (community-documented; no official controls manual exists): left click take/place, hold left click return an item, right click check price, move pointer to screen edge to look around.',
    evidenceLevel: 'E3', sourceId: 'S6', lastVerified: '2026-09-17', version: 'v1.1.0',
  },
  {
    id: 'F08',
    claim: 'The store routine follows a repeatable order: read the customer request → pick the item → check the price when required → place it on the counter → handle payment and return change → let the conversation finish.',
    evidenceLevel: 'E3', sourceId: 'S6', lastVerified: '2026-09-17', version: 'v1.1.0',
  },
  {
    id: 'F09',
    claim: 'When a customer will not continue, the commonly cited checks are: full order handed over, price inspected/calculated, payment and change step handled, and dialogue/animation/audio allowed to finish.',
    evidenceLevel: 'E3', sourceId: 'S6', lastVerified: '2026-09-17', version: 'v1.1.0',
  },
  {
    id: 'F10',
    claim: 'Change-making is intentional design (customers may overpay); it is not a bug. An official discussion thread covers a customer paying more than the minimum.',
    evidenceLevel: 'E3', sourceId: 'S6', lastVerified: '2026-09-17', version: 'v1.1.0',
  },
  {
    id: 'F11',
    claim: 'Players in official comments report occasional progression issues (e.g., a customer not moving after receiving an order) and motion discomfort from high mouse sensitivity between store views.',
    evidenceLevel: 'E4', sourceId: 'S6', lastVerified: '2026-09-17', version: 'v1.1.0',
  },
  {
    id: 'F12',
    claim: 'For a loading screen that refuses to progress, a developer suggested trying a private/incognito browser window; script/cookie-blocking extensions can also interfere with the HTML5 build.',
    evidenceLevel: 'E3', sourceId: 'S6', lastVerified: '2026-09-17', version: 'post-jam',
  },
];
