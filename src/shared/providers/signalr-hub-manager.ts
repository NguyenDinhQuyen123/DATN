'use client';

// ============================================================================
// SignalR hub manager — module-level singleton with registry pattern
// Inspired by Flutter signal_r_hub_base + signal_r_repository
// ============================================================================

import type { HubConnection } from '@microsoft/signalr';
import { HubConnectionState } from '@microsoft/signalr';

import { createHubConnection } from '@/src/shared/lib/signalr-client';

type DispatchHandler = (envelope: { eventType: string; data?: unknown }) => void;

const _log = (msg: string, data?: unknown) => {
  if (process.env.NEXT_PUBLIC_APP_ENV === 'development') {
    console.log(`[HubManager] ${msg}`, data ?? '');
  }
};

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
      _log(`Registered handler. Total handlers: ${this._dispatchHandlers.size}`);
    });
  },

  async start(hubName: string) {
    if (this._isStarting) return;
    if (this.connection?.state === HubConnectionState.Connected) return;

    this._isStarting = true;
    _log(`Starting hub: ${hubName}`);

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
      _log('Reconnecting...');
    });

    connection.onreconnected(() => {
      _log('Reconnected');
      this._applyDispatchHandlers();
    });

    connection.onclose(() => {
      _log('Disconnected');
    });

    // Add a raw listener to see ALL incoming messages
    connection.on('dispatch', (envelope) => {
      _log(`RAW dispatch received:`, envelope);
    });

    try {
      await connection.start();
      this.connection = connection;
      _log(`Connected to ${hubName}. State: ${connection.state}`);
      this._applyDispatchHandlers();
    } catch (error) {
      console.error('[HubManager] Failed to connect:', error);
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
    _log(`onDispatch called. Total: ${this._dispatchHandlers.size}`);
    if (this.connection?.state === HubConnectionState.Connected) {
      this.connection.on('dispatch', handler);
      _log('Hub already connected — registered handler immediately');
    }
    return () => {
      this._dispatchHandlers.delete(handler);
      this.connection?.off('dispatch', handler);
    };
  },

  async joinGroup(groupName: string): Promise<void> {
    if (!this.connection || this.connection.state !== HubConnectionState.Connected) {
      _log(`joinGroup skipped — not connected: ${groupName}`);
      return;
    }
    try {
      await this.connection.invoke('JoinGroup', groupName);
      _log(`Joined group: ${groupName}`);
    } catch (err) {
      console.error(`[HubManager] Failed to join group ${groupName}:`, err);
    }
  },

  async leaveGroup(groupName: string): Promise<void> {
    if (!this.connection || this.connection.state !== HubConnectionState.Connected) {
      _log(`leaveGroup skipped — not connected: ${groupName}`);
      return;
    }
    try {
      await this.connection.invoke('LeaveGroup', groupName);
      _log(`Left group: ${groupName}`);
    } catch (err) {
      console.error(`[HubManager] Failed to leave group ${groupName}:`, err);
    }
  },
};

export const hubManager = _hubManager;

export function getSignalRHubManager() {
  return hubManager;
}
