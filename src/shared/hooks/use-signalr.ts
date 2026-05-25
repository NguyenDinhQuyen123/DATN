'use client';

// ============================================================================
// useSignalR — hook to access the SignalR connection.
// ============================================================================

import { useContext, useEffect } from 'react';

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
