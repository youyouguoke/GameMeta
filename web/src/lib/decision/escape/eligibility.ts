import type { EscapeAnswers, RouteAssessment, TriState, Requirement } from './types';
import { getRoute, getItem, routes } from '../../../data/games/halloween/escapes';

/**
 * Eligibility Filter（PRD §17）
 * 输入 → Known/Unknown 判定 → 需求检查 → 每条路线的 eligibility。
 *
 * 三态语义（PRD §19）：unknown ≠ no。
 * - Q2 选了「Not sure」→ 未勾选的物品全部为 unknown；
 * - Q2 勾选了具体物品（无 Not sure）→ 未勾选 = 明确没有（known no）；
 * - Q2 完全空 → 全部 unknown。
 */

export interface InputKnowledge {
  /** 物品持有状态（yes=确认有 / no=确认没有 / unknown=未知） */
  itemStates: Map<string, TriState>;
  /** Q1 发现状态 */
  discoveredStates: Map<string, TriState>;
  /** 是否完全没有任何已知信息（worst case 判定用） */
  allUnknown: boolean;
}

export function evaluateKnowledge(a: EscapeAnswers): InputKnowledge {
  const itemStates = new Map<string, TriState>();
  const discoveredStates = new Map<string, TriState>();

  // Q1：显式 None → 全部 known no；Not sure → 全部 unknown；否则勾选=yes，未勾选=no
  for (const r of routes) {
    if (a.discoveredNone) discoveredStates.set(r.id, 'no');
    else if (a.discoveredNotSure || (a.discovered.length === 0 && !a.discoveredNone)) discoveredStates.set(r.id, 'unknown');
    else discoveredStates.set(r.id, a.discovered.includes(r.id) ? 'yes' : 'no');
  }

  // Q2
  const itemIds = ['escape-key', 'bolt-cutters', 'repair-kit', 'gas-can', 'sedan-keys', 'fuse', 'telephone'];
  for (const id of itemIds) {
    if (a.itemsNotSure) itemStates.set(id, a.items.includes(id) ? 'yes' : 'unknown');
    else if (a.items.length === 0) itemStates.set(id, 'unknown');
    else itemStates.set(id, a.items.includes(id) ? 'yes' : 'no');
  }

  const anyKnown =
    [...discoveredStates.values()].some((v) => v === 'yes') ||
    [...itemStates.values()].some((v) => v === 'yes') ||
    a.progress !== null || a.michael !== null || a.team !== null;

  return { itemStates, discoveredStates, allUnknown: !anyKnown };
}

/** 单个需求组的满足状态 */
function requirementState(req: Requirement, k: InputKnowledge): { state: TriState; missing: string[]; unknown: string[] } {
  const states = req.items.map((id) => k.itemStates.get(id) ?? 'unknown');
  const missing = req.items.filter((id) => k.itemStates.get(id) === 'no');
  const unknown = req.items.filter((id) => k.itemStates.get(id) === 'unknown');
  if (req.mode === 'all') {
    if (missing.length > 0) return { state: 'no', missing, unknown };
    if (unknown.length > 0) return { state: 'unknown', missing, unknown };
    return { state: 'yes', missing, unknown };
  }
  // any
  if (states.includes('yes')) return { state: 'yes', missing: [], unknown: [] };
  if (unknown.length > 0) return { state: 'unknown', missing, unknown };
  return { state: 'no', missing, unknown };
}

export function assessRoutes(a: EscapeAnswers, k: InputKnowledge): RouteAssessment[] {
  return routes.map((route) => {
    const discovered = k.discoveredStates.get(route.id) ?? 'unknown';
    if (discovered !== 'yes') {
      return {
        routeId: route.id,
        discovered,
        requirementStates: [],
        missingItems: [],
        unknownItems: [],
        eligibility: 'not-discovered' as const,
        appliedRules: [],
      };
    }

    const reqStates = route.requirements.map((req) => ({ req, ...requirementState(req, k) }));
    const missingItems = [...new Set(reqStates.flatMap((s) => s.missing))];
    const unknownItems = [...new Set(reqStates.flatMap((s) => s.unknown))];

    let eligibility: RouteAssessment['eligibility'];
    const appliedRules: string[] = [];
    if (reqStates.every((s) => s.state === 'yes')) {
      eligibility = 'eligible';
      appliedRules.push('ESCAPE-REQ-001');
    } else if (missingItems.length > 0) {
      eligibility = 'not-ready';
      appliedRules.push('ESCAPE-REQ-001');
    } else {
      // 只有 unknown 阻塞（conflict case：discovered + requirement unknown ≠ usable）
      eligibility = 'unknown-blocked';
      appliedRules.push('ESCAPE-UNK-001');
    }

    return {
      routeId: route.id,
      discovered,
      requirementStates: reqStates.map((s) => ({ label: s.req.label, state: s.state })),
      missingItems,
      unknownItems,
      eligibility,
      appliedRules,
    };
  });
}

export const itemName = (id: string): string => getItem(id)?.name ?? id;
export const routeName = (id: string): string => getRoute(id)?.name ?? id;
