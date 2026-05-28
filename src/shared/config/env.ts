export const env = {
  API_BASE_URL:
    process.env.NEXT_PUBLIC_API_BASE_URL,

  SIGNALR_HUB_URL:
    process.env.NEXT_PUBLIC_SIGNALR_HUB_URL,

  APP_ENV: process.env.NEXT_PUBLIC_APP_ENV,

  /** Request timeout in milliseconds */
  REQUEST_TIMEOUT_MS: Number(process.env.REQUEST_TIMEOUT_MS),
} as const;