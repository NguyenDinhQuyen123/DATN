export const env = {
  API_BASE_URL:
    process.env.NEXT_PUBLIC_API_BASE_URL ??
    'https://api.astrov3.app/api/v1',

  SIGNALR_HUB_URL:
    process.env.NEXT_PUBLIC_SIGNALR_HUB_URL ??
    'https://api.astrov3.app/hubs',

  APP_ENV: (process.env.NEXT_PUBLIC_APP_ENV ?? 'development') as
    | 'development'
    | 'staging'
    | 'production',

  /** Request timeout in milliseconds */
  REQUEST_TIMEOUT_MS: Number(process.env.REQUEST_TIMEOUT_MS ?? 30_000),
} as const;