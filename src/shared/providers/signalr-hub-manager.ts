'use client';

// ============================================================================
// SignalR hub manager — module-level singleton with registry pattern
// Inspired by Flutter signal_r_hub_base + signal_r_repository
// ============================================================================

import type { HubConnection } from '@microsoft/signalr';
import { HubConnectionState } from '@microsoft/signalr';

import { createHubConnection } from '@/src/shared/lib/signalr-client';

type DispatchHandler = (envelope: { eventType: string; data?: unknown }) => void;

// ── Module-level singleton ─────────────────────────────────────────────────

const _hubManager = {
  connection: null as HubConnection | null,
  _dispatchHandlers: new Set<DispatchHandler>(),
  _isStarting: false,

  get isConnected() {
    return this.connection?.state === HubConnectionState.Connected;
  },

  _applyDispatchHandlers() {
    if (!this.connection) return;
    this._dispatchHandlers.forEach((handler) => {
      this.connection!.on('dispatch', handler);
    });
  },

  async start(hubName: string) {
    if (this._isStarting) return;
    if (this.connection?.state === HubConnectionState.Connected) return;

    this._isStarting = true;

    // Stop existing
    if (this.connection) {
      try {
        this.connection.off('dispatch');
        await this.connection.stop();
      } catch {
        // Ignore
      }
      this.connection = null;
    }

    const connection = createHubConnection(hubName);

    connection.onreconnecting(() => {
      if (process.env.NEXT_PUBLIC_APP_ENV === 'development') {
        console.log('[SignalR] Reconnecting...');
      }
    });

    connection.onreconnected(() => {
      if (process.env.NEXT_PUBLIC_APP_ENV === 'development') {
        console.log('[SignalR] Reconnected');
      }
      this._applyDispatchHandlers();
    });

    connection.onclose(() => {
      if (process.env.NEXT_PUBLIC_APP_ENV === 'development') {
        console.log('[SignalR] Disconnected');
      }
    });

    try {
      await connection.start();
      this.connection = connection;

      // Register handlers AFTER connection is established (Flutter's onSubscription callback)
      this._applyDispatchHandlers();

      if (process.env.NEXT_PUBLIC_APP_ENV === 'development') {
        console.log('[SignalR] Connected to', hubName);
      }
    } catch (error) {
      console.error('[SignalR] Failed to connect:', error);
    } finally {
      this._isStarting = false;
    }
  },

  async stop() {
    if (this.connection) {
      try {
        this.connection.off('dispatch');
        await this.connection.stop();
      } catch {
        // Ignore
      }
      this.connection = null;
    }
  },

  onDispatch(handler: DispatchHandler): () => void {
    this._dispatchHandlers.add(handler);
    // If hub is already connected, register immediately (handles late-mount handlers)
    if (this.connection?.state === HubConnectionState.Connected) {
      this.connection.on('dispatch', handler);
    }
    return () => {
      this._dispatchHandlers.delete(handler);
      this.connection?.off('dispatch', handler);
    };
  },
};

export const hubManager = _hubManager;
