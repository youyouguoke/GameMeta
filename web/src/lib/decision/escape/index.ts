/** Escape Decision Engine 入口（Deterministic · No AI，PRD §46）。 */
export * from './types';
export { evaluateKnowledge, assessRoutes } from './eligibility';
export { recommend } from './recommend';
export { RULES, getRule } from './rules';
