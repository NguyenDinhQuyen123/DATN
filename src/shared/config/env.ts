/**
 * Centralized environment configuration.
 * All variables use NEXT_PUBLIC_ prefix (accessible client-side).
 */
export const env = {
  /** Backend API URL — Axios calls this directly */
  API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL ?? 'https://api.astrov3.app/api/v1',

  /** SignalR hub base URL */
  SIGNALR_HUB_URL: process.env.NEXT_PUBLIC_SIGNALR_HUB_URL ?? '',

  /** Application environment */
  APP_ENV: (process.env.NEXT_PUBLIC_APP_ENV ?? 'development') as
    | 'development'
    | 'staging'
    | 'production',

  /** Request timeout in milliseconds */
  REQUEST_TIMEOUT_MS: Number(process.env.REQUEST_TIMEOUT_MS ?? 15_000),
} as const;
