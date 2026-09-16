import type { EscapeAnswers, DecisionResult, RouteAssessment } from './types';
import { evaluateKnowledge, assessRoutes, itemName, routeName } from './eligibility';
import { getRule } from './rules';
import { getRoute, routes } from '../../../data/games/halloween/escapes';

/**
 * Recommendation（PRD §17-18）：Eligibility Filter + Priority Rules，无数值打分。
 */

const PRIORITY_ORDER = ['verified', 'limited', 'review-needed'] as const;

function priorityRank(routeId: string): number {
  const status = getRoute(routeId)?.status ?? 'review-needed';
  return PRIORITY_ORDER.indexOf(status);
}

export function recommend(a: EscapeAnswers): DecisionResult {
  const knowledge = evaluateKnowledge(a);
  const assessments = assessRoutes(a, knowledge);

  const eligible = assessments.filter((x) => x.eligibility === 'eligible');
  const notReady = assessments.filter((x) => x.eligibility === 'not-ready');

  const applied = new Set<string>();
  for (const x of assessments) for (const r of x.appliedRules) applied.add(r);

  let status: DecisionResult['status'];
  let primaryRouteId: string | null = null;
  let viableRouteIds: string[] = [];

  if (eligible.length === 1) {
    status = 'recommended';
    primaryRouteId = eligible[0].routeId;
    applied.add('ESCAPE-RES-001');
  } else if (eligible.length >= 2) {
    status = 'both-viable';
    viableRouteIds = eligible.map((x) => x.routeId);
    applied.add('ESCAPE-RES-002');
  } else if (notReady.length > 0) {
    status = 'not-ready';
    const best = [...notReady].sort(
      (x, y) => x.missingItems.length - y.missingItems.length || priorityRank(x.routeId) - priorityRank(y.routeId),
    )[0];
    primaryRouteId = best.routeId;
    applied.add('ESCAPE-RES-003');
  } else {
    status = 'insufficient-information';
    applied.add('ESCAPE-RES-004');
  }

  // limited 证据路线 never 作为 verified 之上的默认推荐（ESCAPE-SRC-001 记录）
  if (primaryRouteId && getRoute(primaryRouteId)?.status !== 'verified') {
    applied.add('ESCAPE-SRC-001');
  }

  const explanation = buildExplanation(status, primaryRouteId, viableRouteIds, assessments, a);

  return {
    status,
    primaryRouteId,
    viableRouteIds,
    assessments,
    appliedRules: [...applied].map((id) => ({ id, ...getRule(id) })).map((r) => ({
      ruleId: r.ruleId,
      description: r.description,
      evidence: r.evidence,
      empiricalValidation: r.empiricalValidation,
    })),
    explanation,
    alternative: pickAlternative(status, primaryRouteId, viableRouteIds, assessments),
  };
}

/** Explanation Engine（PRD §23）——解释规则，不解释 AI。 */
function buildExplanation(
  status: DecisionResult['status'],
  primaryRouteId: string | null,
  viableRouteIds: string[],
  assessments: RouteAssessment[],
  a: EscapeAnswers,
): DecisionResult['explanation'] {
  const why: string[] = [];
  const missing: string[] = [];
  const next: string[] = [];

  const knownMissing = (id: string | null): string[] =>
    id ? (assessments.find((x) => x.routeId === id)?.missingItems ?? []) : [];

  switch (status) {
    case 'recommended': {
      const r = getRoute(primaryRouteId!);
      why.push(
        `You have discovered the ${r!.name}, and the items you confirmed match its currently verified requirements (ESCAPE-REQ-001).`,
      );
      const m = knownMissing(primaryRouteId);
      missing.push(...m.map((id) => itemName(id)));
      if (m.length === 0) {
        missing.push('No verified requirement is currently missing from your answers.');
      }
      next.push(...(r?.prepSteps ?? []));
      next.push('Check the current escape state before committing — in-match conditions can change.');
      next.push(progressHint(a.progress, r!.id));
      break;
    }
    case 'both-viable': {
      why.push(
        `You currently have enough information for more than one route: ${viableRouteIds.map(routeName).join(' + ')}.`,
      );
      why.push('The available evidence does not support a reliable winner between them (ESCAPE-RES-002).');
      missing.push(...viableRouteIds.flatMap(knownMissing).map(itemName));
      if (missing.length === 0) missing.push('No verified requirement is currently missing from your answers.');
      next.push(...viableRouteIds.flatMap((id) => getRoute(id)?.prepSteps ?? []));
      next.push('Pick the route closest to your current position, then verify its state before committing.');
      next.push(progressHint(a.progress, null));
      break;
    }
    case 'not-ready': {
      const r = getRoute(primaryRouteId!);
      const m = knownMissing(primaryRouteId);
      why.push(
        `The ${r!.name} is discovered, but your answers show missing verified requirements (ESCAPE-REQ-001).`,
      );
      missing.push(...m.map((id) => itemName(id)));
      next.push(`Prioritise finding: ${m.map(itemName).join(', ')}.`);
      next.push(...(r?.prepSteps ?? []));
      next.push(progressHint(a.progress, r!.id));
      break;
    }
    case 'insufficient-information': {
      why.push("We don't have enough information to recommend an escape yet (ESCAPE-RES-004).");
      if (discoveredCount(assessments) === 0) {
        next.push('Start by checking which escape locations you have discovered.');
      } else {
        next.push('Confirm which key items you are carrying — unknown is treated as unknown, never as “no”.');
      }
      missing.push('Unknown inputs cannot be resolved into a recommendation.');
      break;
    }
  }

  const ifMichaelShowsUp =
    a.michael === 'chasing'
      ? 'Break line of sight first. Do not start a long interaction while being chased.'
      : a.michael === 'nearby'
        ? 'Watch for patrol pressure near the objective; re-check before starting any timed step.'
        : a.michael === null
          ? 'If Michael shows up, break off and reassess — this tool never tracks his live position.'
          : null;

  return { why, missing, next, ifMichaelShowsUp };
}

function discoveredCount(assessments: RouteAssessment[]): number {
  return assessments.filter((x) => x.discovered === 'yes').length;
}

function progressHint(progress: EscapeAnswers['progress'], routeId: string | null): string {
  const name = routeId ? routeName(routeId) : 'your chosen route';
  switch (progress) {
    case 'ready': return `Your answers suggest ${name} is close to ready — verify the final state in-match.`;
    case 'almost': return `One key condition may still be missing for ${name} — confirm it before committing.`;
    case 'missing-multiple': return `${name} still has multiple conditions unmet; keep gathering requirements.`;
    case 'not-started': return `If you have not started preparing ${name}, begin with its listed requirements above.`;
    default: return 'Progress is unknown — treat the route state as unconfirmed until you check it.';
  }
}

/** Alternative（PRD §22, §30）：无可靠备选时不输出空卡片。 */
function pickAlternative(
  status: DecisionResult['status'],
  primaryRouteId: string | null,
  viableRouteIds: string[],
  assessments: RouteAssessment[],
): DecisionResult['alternative'] {
  if (status === 'insufficient-information') return null;

  const excluded = new Set([primaryRouteId, ...viableRouteIds].filter(Boolean) as string[]);
  const candidates = assessments
    .filter((x) => !excluded.has(x.routeId) && x.discovered === 'yes')
    .sort((x, y) => priorityRank(x.routeId) - priorityRank(y.routeId));

  for (const c of candidates) {
    if (c.eligibility === 'eligible') {
      return { routeId: c.routeId, condition: `Requirements currently satisfied — ${routeName(c.routeId)} is also viable.` };
    }
    if (c.eligibility === 'not-ready') {
      return {
        routeId: c.routeId,
        condition: `Viable if: ${c.missingItems.map(itemName).join(', ')} ${c.missingItems.length > 1 ? 'are' : 'is'} available.`,
      };
    }
    // unknown-blocked 不作为备选（无法验证）
  }

  // 未被发现但状态 verified 的路线可作为「探索方向」
  const unexplored = routes.filter((r) => !excluded.has(r.id) && !assessments.some((x) => x.routeId === r.id && x.discovered === 'yes'));
  const best = unexplored.find((r) => r.status === 'verified');
  if (best) {
    return { routeId: best.id, condition: 'Not confirmed in your answers — explore to verify its requirements.' };
  }
  return null;
}
