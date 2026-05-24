// ============================================================================
// Build query string from an object of params.
// ============================================================================

/**
 * Converts an object of key-value pairs into a URL query string.
 * Skips null, undefined, and empty string values.
 *
 * @example
 * ```ts
 * buildQuery({ page: 1, search: 'hello', status: null });
 * // → "page=1&search=hello"
 * ```
 */
export function buildQuery(params?: Record<string, unknown>): string {
  if (!params) return '';
  console.log("params", params);
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value === null || value === undefined || value === '') return;
    searchParams.append(key, String(value));
  });

  return searchParams.toString();
}
