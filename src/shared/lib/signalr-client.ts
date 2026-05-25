// ============================================================================
// SignalR Client — connection builder for WebSocket hubs.
// Gets token directly from AuthTokenStore (no BFF endpoint needed).
// ============================================================================

import * as signalR from '@microsoft/signalr';

import { env } from '@/src/shared/config/env';
import { AuthTokenStore } from '@/src/shared/lib/api-client';

/**
 * Create a configured SignalR hub connection.
 *
 * @param hubName - The hub name (e.g., 'wms')
 * @returns A configured but NOT yet started HubConnection
 */
export function createHubConnection(hubName: string): signalR.HubConnection {
  return new signalR.HubConnectionBuilder()
    .withUrl(`${env.SIGNALR_HUB_URL}/${hubName}`, {
      accessTokenFactory: () => AuthTokenStore.accessToken ?? '',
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
        : signalR.LogLevel.Warning,
    )
    .build();
}

export const HubConnectionState = signalR.HubConnectionState;
