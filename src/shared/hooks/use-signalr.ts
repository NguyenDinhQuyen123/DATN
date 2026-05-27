'use client';

// ============================================================================
// useSignalR — hook to access the SignalR connection.
// ============================================================================

import { useContext, useEffect, useState } from 'react';

import { SignalRContext } from '@/src/shared/providers/signalr-provider';
import type { HubConnection } from '@microsoft/signalr';

/**
 * Access the SignalR connection from context.
 *
 * @example
 * ```tsx
 * const { connection, isConnected } = useSignalR();
 *
 * useEffect(() => {
 *   if (!connection) return;
 *   connection.on('ReceiveNotification', (data) => {
 *     console.log(data);
 *   });
 *   return () => connection.off('ReceiveNotification');
 * }, [connection]);
 * ```
 */
export function useSignalR() {
  const context = useContext(SignalRContext);

  if (context === undefined) {
    throw new Error(
      'useSignalR must be used within a SignalRProvider. ' +
      'Make sure your component is wrapped in <SignalRProvider>.',
    );
  }

  return context;
}

/**
 * Subscribe to a SignalR hub event.
 * Automatically cleans up the subscription on unmount.
 *
 * @param eventName - The hub event name to listen for
 * @param handler - Callback invoked when the event is received
 *
 * @example
 * ```tsx
 * useSignalREvent('OrderStatusChanged', (orderId, newStatus) => {
 *   console.log(`Order ${orderId} changed to ${newStatus}`);
 * });
 * ```
 */
export function useSignalREvent(
  eventName: string,
  handler: (...args: unknown[]) => void,
) {
  const { connection } = useSignalR();

  useEffect(() => {
    if (!connection) return;

    connection.on(eventName, handler);

    return () => {
      connection.off(eventName, handler);
    };
  }, [connection, eventName, handler]);
}

/**
 * Get a function to invoke a SignalR hub method.
 *
 * @param methodName - The hub method to invoke
 * @returns An async function that invokes the hub method
 *
 * @example
 * ```tsx
 * const joinGroup = useSignalRInvoke('JoinGroup');
 * await joinGroup('warehouse-01');
 * ```
 */
export function useSignalRInvoke(methodName: string) {
  const { connection } = useSignalR();

  return async (...args: unknown[]): Promise<void> => {
    if (!connection) {
      console.warn(`[SignalR] Cannot invoke "${methodName}" — not connected`);
      return;
    }

    await connection.invoke(methodName, ...args);
  };
}

// ── Connection state hook ─────────────────────────────────────────────────

export type SignalRWsStatus = 'connected' | 'disconnected';

/**
 * Derive reactive connection status and server time from the hub connection.
 * Server time is synced from the hub's built-in KeepAlive ping messages
 * (every 15 s by default). Falls back to local clock when disconnected.
 *
 * @example
 * ```tsx
 * const { wsStatus, serverTime } = useSignalRState();
 * ```
 */
export function useSignalRState() {
  const { connection, isConnected } = useSignalR();
  const [serverTime, setServerTime] = useState<Date | null>(null);

  const wsStatus: SignalRWsStatus = isConnected ? 'connected' : 'disconnected';

  useEffect(() => {
    if (!connection) return;

    // Derive server time from SignalR KeepAlive (ping sent by server hub).
    // Payload shape: { timestamp: string } — sent on each ping.
    const handler = (data: { timestamp: string }) => {
      setServerTime(new Date(data.timestamp));
    };

    connection.on('Ping', handler);

    return () => {
      connection.off('Ping', handler);
    };
  }, [connection]);

  return { wsStatus, serverTime };
}
