'use client';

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

// ── Context ─────────────────────────────────────────────────────────────

interface SignalRContextValue {
  connection: HubConnection | null;
  isConnected: boolean;
}

export const SignalRContext = createContext<SignalRContextValue | undefined>(
  undefined,
);

// ── Provider ────────────────────────────────────────────────────────────

interface SignalRProviderProps {
  hubName: string;
  children: React.ReactNode;
}

export function SignalRProvider({ hubName, children }: SignalRProviderProps) {
  const { isAuthenticated, isLoading } = useAuth();
  const [isConnected, setIsConnected] = useState(false);
  const [connection, setConnection] = useState<HubConnection | null>(null);
  const connectionRef = useRef<HubConnection | null>(null);
  // Tracks whether the component is still mounted before calling setState
  const mountedRef = useRef(true);

  // ── Start connection ────────────────────────────────────────────────

  const startConnection = useCallback(async () => {
    if (connectionRef.current) {
      if (connectionRef.current.state === HubConnectionState.Connected) {
        return;
      }
      try {
        await connectionRef.current.stop();
      } catch {
        // Ignore stop errors
      }
    }

    const conn = createHubConnection(hubName);

    conn.onreconnecting(() => {
      if (!mountedRef.current) return;
      setIsConnected(false);
      if (process.env.NEXT_PUBLIC_APP_ENV === 'development') {
        console.log(`[SignalR] Reconnecting to ${hubName}...`);
      }
    });

    conn.onreconnected(() => {
      if (!mountedRef.current) return;
      setIsConnected(true);
      if (process.env.NEXT_PUBLIC_APP_ENV === 'development') {
        console.log(`[SignalR] Reconnected to ${hubName}`);
      }
    });

    conn.onclose(() => {
      if (!mountedRef.current) return;
      setIsConnected(false);
      setConnection(null);
      connectionRef.current = null;
      if (process.env.NEXT_PUBLIC_APP_ENV === 'development') {
        console.log(`[SignalR] Disconnected from ${hubName}`);
      }
    });

    try {
      await conn.start();
      // Don't update state if component unmounted while awaiting
      if (!mountedRef.current) {
        await conn.stop();
        return;
      }
      connectionRef.current = conn;
      setConnection(conn);
      setIsConnected(true);

      if (process.env.NEXT_PUBLIC_APP_ENV === 'development') {
        console.log(`[SignalR] Connected to ${hubName}`);
      }
    } catch (error) {
      if (!mountedRef.current) return;
      console.error(`[SignalR] Failed to connect to ${hubName}:`, error);
      connectionRef.current = null;
      setConnection(null);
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
      if (!mountedRef.current) return;
      setConnection(null);
      setIsConnected(false);
    }
  }, []);

  // ── Manage connection based on auth state ───────────────────────────

  useEffect(() => {
    mountedRef.current = true;

    if (isLoading) return;

    // Defer so setState inside startConnection/stopConnection
    // does not fire synchronously within the effect body
    const timer = setTimeout(() => {
      if (isAuthenticated) {
        startConnection();
      } else {
        stopConnection();
      }
    }, 0);

    return () => {
      clearTimeout(timer);
      mountedRef.current = false;
      stopConnection();
    };
  }, [isAuthenticated, isLoading, startConnection, stopConnection]);

  // ── Render ──────────────────────────────────────────────────────────

  const value: SignalRContextValue = {
    connection,
    isConnected,
  };

  return (
    <SignalRContext.Provider value={value}>
      {children}
    </SignalRContext.Provider>
  );
}