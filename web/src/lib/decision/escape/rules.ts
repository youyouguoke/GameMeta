import type { DecisionRuleMeta } from './types';

/** 可审计决策规则注册表（PRD §24）。empiricalValidation 全部为 false（PRD §25）。 */
export const RULES: DecisionRuleMeta[] = [
  {
    ruleId: 'ESCAPE-REQ-001',
    description: 'A route is eligible only when every verified requirement group is satisfied by items the user confirmed having.',
    evidence: 'Gameplay Reference Data (E1–E3)',
    empiricalValidation: false,
  },
  {
    ruleId: 'ESCAPE-UNK-001',
    description: 'A requirement with unknown status blocks eligibility — unknown is never treated as “no”, and a discovered route with an unverified requirement cannot be confirmed usable.',
    evidence: 'PRD §19 Critical Trust Rule',
    empiricalValidation: false,
  },
  {
    ruleId: 'ESCAPE-RES-001',
    description: 'Exactly one eligible route → Recommended.',
    evidence: 'Deterministic rule set v1',
    empiricalValidation: false,
  },
  {
    ruleId: 'ESCAPE-RES-002',
    description: 'Two or more eligible routes → Both Viable. The tool does not fabricate a winner when evidence cannot separate them.',
    evidence: 'PRD §18, §32',
    empiricalValidation: false,
  },
  {
    ruleId: 'ESCAPE-RES-003',
    description: 'No eligible route but at least one discovered route has known missing requirements → Not Ready, prioritising the route with the fewest missing items.',
    evidence: 'Deterministic rule set v1',
    empiricalValidation: false,
  },
  {
    ruleId: 'ESCAPE-RES-004',
    description: 'No discovered routes, or requirements blocked by unknowns with no known-missing route → Insufficient Information. The tool never guesses a route.',
    evidence: 'PRD §20 Worst Case',
    empiricalValidation: false,
  },
  {
    ruleId: 'ESCAPE-SRC-001',
    description: 'Routes with limited evidence are never the default recommendation over verified routes.',
    evidence: 'PRD §15 Police Car boundary',
    empiricalValidation: false,
  },
];

export const getRule = (ruleId: string): DecisionRuleMeta =>
  RULES.find((r) => r.ruleId === ruleId) ?? {
    ruleId, description: 'Unknown rule', evidence: '', empiricalValidation: false,
  };
