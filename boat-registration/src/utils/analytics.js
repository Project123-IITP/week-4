/**
 * analytics.js
 * -----------------------------------------------------------------------
 * Lightweight analytics logging layer.
 * In a real deployment this would forward events to a vendor
 * (Segment, GA4, etc). For this offline/mock build we log to console
 * so behavior is observable and testable.
 * -----------------------------------------------------------------------
 */

export const ANALYTICS_EVENTS = {
  FORM_STEP_VIEWED: 'form_step_viewed',
  FORM_SUBMITTED: 'form_submitted',
  DRAFT_SAVED: 'draft_saved',
  DRAFT_CLEARED: 'draft_cleared',
};

/**
 * Logs a generic analytics event to the console.
 * @param {string} eventName
 * @param {Object} [meta]
 */
export function logEvent(eventName, meta = {}) {
  // eslint-disable-next-line no-console
  console.log(`[Analytics] ${eventName}`, meta);
}

/**
 * Logs the required completion event, exactly as specified by the project brief.
 */
export function logSubmissionComplete() {
  // eslint-disable-next-line no-console
  console.log('[Analytics] User interacted with Boat Registration & Insurance Upload');
}
