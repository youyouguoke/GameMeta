/** GameMeta Analytics（PRD §40）。无 PII；gtag 缺失时静默跳过。 */
export const ANALYTICS_EVENTS = {
  TOOL_VIEW: 'escape_tool_view',
  TOOL_START: 'escape_tool_start',
  QUESTION_ANSWERED: 'escape_question_answered',
  RESULT_VIEW: 'escape_result_view',
  RECOMMENDATION_CLICKED: 'escape_recommendation_clicked',
  ALTERNATIVE_CLICKED: 'escape_alternative_clicked',
  RESTART: 'escape_restart',
  SOURCE_CLICKED: 'escape_source_clicked',
  INSUFFICIENT_INFORMATION: 'escape_insufficient_information',
  BOTH_VIABLE: 'escape_both_viable',
  INPUT_CONFLICT: 'escape_input_conflict',
} as const;

export type AnalyticsEvent = (typeof ANALYTICS_EVENTS)[keyof typeof ANALYTICS_EVENTS];

export function track(event: AnalyticsEvent, props?: Record<string, string | number | boolean>): void {
  if (typeof window === 'undefined') return;
  const payload = { page: window.location.pathname, ...props };
  if (typeof window.gtag === 'function') {
    window.gtag('event', event, payload);
  }
}
