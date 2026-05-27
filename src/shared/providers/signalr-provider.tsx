'use client';

// ============================================================================
// SignalRProvider — manages SignalR hub connection lifecycle.
//
// Creates a connection when the user is authenticated, automatically
// reconnects on disconnection, and cleans up on unmount.
// ============================================================================

import {
  createContext,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import type { HubConnection } from '@microsoft/signalr';

import { createHubConnection, HubConnectionState } from '@/src/shared/lib/signalr-client';
import { useAuth } from '@/src/shared/hooks/use-auth';
import { useDispatchRouter } from '@/src/shared/hooks/use-signalr';

// ── Context ─────────────────────────────────────────────────────────────

interface SignalRContextValue {
  /** The active hub connection, or null if not connected. */
  connection: HubConnection | null;
  /** Get the active hub connection, or null if not connected. */
  getConnection: () => HubConnection | null;
  /** Whether the connection is currently active. */
  isConnected: boolean;
}

export const SignalRContext = createContext<SignalRContextValue | undefined>(
  undefined,
);

// ── Provider ────────────────────────────────────────────────────────────

interface SignalRProviderProps {
  /** The hub name to connect to (e.g., 'wms'). */
  hubName: string;
  children: React.ReactNode;
}

export function SignalRProvider({ hubName, children }: SignalRProviderProps) {
  const { isAuthenticated, isLoading } = useAuth();
  const [isConnected, setIsConnected] = useState(false);
  const connectionRef = useRef<HubConnection | null>(null);

  const getConnection = useCallback(() => connectionRef.current, []);

  // Mount the dispatch router so all typed event hooks work
  useDispatchRouter();

  // ── Start connection ────────────────────────────────────────────────

  const startConnection = useCallback(async () => {
    // Don't create a new connection if one already exists
    if (connectionRef.current) {
      if (connectionRef.current.state === HubConnectionState.Connected) {
        return;
      }
      // Stop existing connection before creating new one
      try {
        await connectionRef.current.stop();
      } catch {
        // Ignore stop errors
      }
    }

    const connection = createHubConnection(hubName);

    // Connection lifecycle events
    connection.onreconnecting(() => {
      setIsConnected(false);
      if (process.env.NEXT_PUBLIC_APP_ENV === 'development') {
        console.log(`[SignalR] Reconnecting to ${hubName}...`);
      }
    });

    connection.onreconnected(() => {
      setIsConnected(true);
      if (process.env.NEXT_PUBLIC_APP_ENV === 'development') {
        console.log(`[SignalR] Reconnected to ${hubName}`);
      }
    });

    connection.onclose(() => {
      setIsConnected(false);
      if (process.env.NEXT_PUBLIC_APP_ENV === 'development') {
        console.log(`[SignalR] Disconnected from ${hubName}`);
      }
    });

    try {
      await connection.start();
      connectionRef.current = connection;
      setIsConnected(true);

      if (process.env.NEXT_PUBLIC_APP_ENV === 'development') {
        console.log(`[SignalR] Connected to ${hubName}`);
      }
    } catch (error) {
      console.error(`[SignalR] Failed to connect to ${hubName}:`, error);
      connectionRef.current = null;
      setIsConnected(false);
    }
  }, [hubName]);

  // ── Stop connection ─────────────────────────────────────────────────

  const stopConnection = useCallback(async () => {
    if (connectionRef.current) {
      try {
        await connectionRef.current.stop();
      } catch {
        // Ignore stop errors
      }
      connectionRef.current = null;
      setIsConnected(false);
    }
  }, []);

  // ── Manage connection based on auth state ───────────────────────────

  useEffect(() => {
    if (isLoading) return;

    if (isAuthenticated) {
      // eslint-disable-next-line react-hooks/exhaustive-deps
      startConnection();
    } else {
      // eslint-disable-next-line react-hooks/exhaustive-deps
      stopConnection();
    }

    return () => {
      // eslint-disable-next-line react-hooks/exhaustive-deps
      stopConnection();
    };
  }, [isAuthenticated, isLoading, startConnection, stopConnection]);

  // ── Render ──────────────────────────────────────────────────────────

  const value: SignalRContextValue = {
    connection: connectionRef.current,
    getConnection,
    isConnected,
  };

  return (
    <SignalRContext.Provider value={value}>
      {children}
    </SignalRContext.Provider>
  );
}
