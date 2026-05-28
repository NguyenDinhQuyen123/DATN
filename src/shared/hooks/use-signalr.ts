'use client';

// ============================================================================
// useSignalR — dispatch routing via module-level singleton
// This avoids React context circular dependency issues.
// ============================================================================

import type { HubConnection } from '@microsoft/signalr';
import { hubManager } from '@/src/shared/providers/signalr-hub-manager';

// ── Event handler registry ─────────────────────────────────────────────────

type EventHandler = (...args: unknown[]) => void;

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

// ── Dispatch routing ────────────────────────────────────────────────────────

function _dispatchRouter(envelope: { eventType: string; data?: unknown }) {
  _invokeHandlers(envelope.eventType, envelope.data ?? envelope);
}

// ── Hooks ──────────────────────────────────────────────────────────────────

export function useSignalR(): {
  connection: HubConnection | null;
  getConnection: () => HubConnection | null;
  isConnected: boolean;
} {
  return {
    connection: hubManager.connection,
    getConnection: () => hubManager.connection,
    isConnected: hubManager.isConnected,
  };
}

/**
 * Subscribe to the unified `dispatch` hub method.
 * Routes envelopes to the handler registry based on eventType.
 */
export function useDispatchHubEvent(eventName: string, handler: EventHandler) {
  // Register to internal registry (not directly to hub)
  _registerHandler(eventName, handler);

  return () => {
    _unregisterHandler(eventName, handler);
  };
}

/**
 * Mount the dispatch router — called once by SignalRProvider.
 */
export function useDispatchRouter() {
  // Register the router to hubManager's dispatch handlers
  hubManager.onDispatch(_dispatchRouter);
}

/**
 * Subscribe to a SignalR hub event.
 */
export function useSignalREvent(eventName: string, handler: EventHandler) {
  const { connection } = useSignalR();

  if (!connection) return;

  connection.on(eventName, handler);

  return () => {
    connection.off(eventName, handler);
  };
}

/**
 * Get a function to invoke a SignalR hub method.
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

export type SignalRWsStatus = 'connected' | 'disconnected';

export function useSignalRState(): { wsStatus: SignalRWsStatus; serverTime: Date | null } {
  const { isConnected } = useSignalR();
  return {
    wsStatus: isConnected ? 'connected' : 'disconnected',
    serverTime: null,
  };
}
