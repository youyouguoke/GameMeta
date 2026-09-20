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
  // V1.1 Command An Army（Release §36）：tool_view/tool_start 复用上方既有事件（带 game 属性），其余新增
  GAME_VIEW: 'game_view',
  CODES_VIEW: 'codes_view',
  CODE_COPY: 'code_copy',
  TOOL_COMPLETE: 'tool_complete',
  DIAGNOSIS_START: 'diagnosis_start',
  DIAGNOSIS_COMPLETE: 'diagnosis_complete',
  // V1.2：Guide → Tool 转化（方案 §34 KPI：Guide → Tool CTR）
  GUIDE_TOOL_CLICK: 'guide_tool_click',
  GUIDE_VIEW: 'guide_view',
  NEXT_ACTION_CLICK: 'next_action_click',
  // V1.3 Narinig Mo Ba?（方案 §37）
  NMB_STUCK_REASON: 'nmb_stuck_reason_selected',
  NMB_NEXT_CHECK: 'nmb_next_check_selected',
  NMB_UNKNOWN_RESULT: 'nmb_unknown_result',
} as const;

export type AnalyticsEvent = (typeof ANALYTICS_EVENTS)[keyof typeof ANALYTICS_EVENTS];

export function track(event: AnalyticsEvent, props?: Record<string, string | number | boolean>): void {
  if (typeof window === 'undefined') return;
  const payload = { page: window.location.pathname, ...props };
  if (typeof window.gtag === 'function') {
    window.gtag('event', event, payload);
  }
}
