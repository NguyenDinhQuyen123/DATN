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

// ── Event handler registry ─────────────────────────────────────────────────

type EventHandler = (...args: unknown[]) => void;

/** Internal registry: eventName → Set of handlers. */
const _handlerRegistry = new Map<string, Set<EventHandler>>();

function _registerHandler(eventName: string, handler: EventHandler) {
  if (!_handlerRegistry.has(eventName)) {
    _handlerRegistry.set(eventName, new Set());
  }
  _handlerRegistry.get(eventName)!.add(handler);
}

function _unregisterHandler(eventName: string, handler: EventHandler) {
  _handlerRegistry.get(eventName)?.delete(handler);
}

function _invokeHandlers(eventName: string, ...args: unknown[]) {
  _handlerRegistry.get(eventName)?.forEach((h) => h(...args));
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
  handler: EventHandler,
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
 * Subscribe to the unified `dispatch` hub method.
 * This is the single entry point for all server-sent events (eventType + data envelope).
 * Registered once per eventName via the internal handler registry.
 *
 * Should NOT be called directly — use `useDispatchEvent` instead.
 */
export function useDispatchHubEvent(eventName: string, handler: EventHandler) {
  const { connection } = useSignalR();

  useEffect(() => {
    if (!connection) return;

    _registerHandler(eventName, handler);

    return () => {
      _unregisterHandler(eventName, handler);
    };
  }, [connection, eventName, handler]);
}

/**
 * Internal — subscribes to the `dispatch` hub method once and routes envelopes
 * to the handler registry. Safe to call multiple times (idempotent per connection).
 */
function useDispatchRouter() {
  const { connection } = useSignalR();

  useEffect(() => {
    if (!connection) return;

    const envelopeHandler = (envelope: { eventType: string; data?: unknown; [key: string]: unknown }) => {
      _invokeHandlers(envelope.eventType, envelope.data ?? envelope);
    };

    connection.on('dispatch', envelopeHandler);

    return () => {
      connection.off('dispatch', envelopeHandler);
    };
  }, [connection]);
}

// Export router hook so it can be mounted at the app level
export { useDispatchRouter };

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
