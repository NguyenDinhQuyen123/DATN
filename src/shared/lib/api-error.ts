// ============================================================================
// API Error — typed error class for HTTP failures.
// ============================================================================

/**
 * Represents an HTTP error response from the API.
 *
 * @example
 * ```ts
 * try {
 *   await apiClient.get('/products');
 * } catch (error) {
 *   if (ApiError.isApiError(error) && error.status === 404) {
 *     // handle not found
 *   }
 * }
 * ```
 */
export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly data?: unknown,
  ) {
    super(message);
    this.name = 'ApiError';
  }

  /** Type-guard to check if an unknown error is an ApiError. */
  static isApiError(error: unknown): error is ApiError {
    return error instanceof ApiError;
  }

  /** Whether this is a client-side error (4xx). */
  get isClientError(): boolean {
    return this.status >= 400 && this.status < 500;
  }

  /** Whether this is a server-side error (5xx). */
  get isServerError(): boolean {
    return this.status >= 500;
  }

  /** Whether this is an authentication error (401). */
  get isUnauthorized(): boolean {
    return this.status === 401;
  }

  /** Whether this is a forbidden error (403). */
  get isForbidden(): boolean {
    return this.status === 403;
  }
}
