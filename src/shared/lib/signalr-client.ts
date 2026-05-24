// ============================================================================
// SignalR Client — cookie-based auth (SYNC with AuthProvider)
// ============================================================================

import * as signalR from '@microsoft/signalr';

import { env } from '@/src/shared/config/env';

// ─────────────────────────────────────────────────────────────────────────────
// Cookie helper (same logic as AuthProvider)
// ─────────────────────────────────────────────────────────────────────────────

function getCookie(name: string): string | null {
  if (typeof document === 'undefined') return null;

  const match = document.cookie.match(
    new RegExp(`(^| )${name}=([^;]+)`)
  );

  return match?.[2] ?? null;
}

// ─────────────────────────────────────────────────────────────────────────────
// SignalR Connection Factory
// ─────────────────────────────────────────────────────────────────────────────

export function createHubConnection(
  hubName: string
): signalR.HubConnection {
  return new signalR.HubConnectionBuilder()
    .withUrl(`${env.SIGNALR_HUB_URL}/${hubName}`, {
      accessTokenFactory: () => {
        // ⭐ ALWAYS read fresh token from cookie
        return getCookie('access_token') ?? '';
      },
    })
    .withAutomaticReconnect({
      nextRetryDelayInMilliseconds: (retryContext) => {
        const delays = [0, 2000, 5000, 10000, 30000];

        return retryContext.previousRetryCount < delays.length
          ? delays[retryContext.previousRetryCount]
          : null;
      },
    })
    .configureLogging(
      env.APP_ENV === 'development'
        ? signalR.LogLevel.Information
        : signalR.LogLevel.Warning
    )
    .build();
}

export const HubConnectionState = signalR.HubConnectionState;