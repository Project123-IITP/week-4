/**
 * sanitize.js
 * -----------------------------------------------------------------------
 * Central place for all input sanitization logic.
 *
 * Every piece of free-text user input must be passed through sanitizeInput()
 * BEFORE it is stored in React state. This prevents stored/reflected XSS
 * because we never persist raw angle brackets or quote characters that
 * could be used to break out of an HTML attribute or inject markup.
 * -----------------------------------------------------------------------
 */

/**
 * Escapes characters that are commonly used in XSS payloads:
 * <, >, ", '
 * Also escapes ampersand so entity-escaping itself cannot be abused.
 *
 * @param {string} value - raw user input
 * @returns {string} sanitized string safe to store/render
 */
export function sanitizeInput(value) {
  if (value === null || value === undefined) return '';

  // Ensure we always operate on a string, even if a number or other type sneaks in
  const str = String(value);

  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Sanitizes every string value inside a flat object.
 * Useful when persisting an entire form-step object at once (e.g. to localStorage).
 *
 * @param {Object} obj
 * @returns {Object} a new object (no mutation) with sanitized string fields
 */
export function sanitizeObject(obj) {
  const result = {};
  Object.keys(obj).forEach((key) => {
    const val = obj[key];
    result[key] = typeof val === 'string' ? sanitizeInput(val) : val;
  });
  return result;
}

/**
 * Reverses HTML-entity escaping so previously sanitized text can be shown
 * back inside plain-text form inputs without double-escaping on re-render.
 * (Only used for repopulating <input> "value" props, never dangerouslySetInnerHTML.)
 *
 * @param {string} value
 * @returns {string}
 */
export function unescapeForInput(value) {
  if (!value) return '';
  return String(value)
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}
