'use client';

import { useEffect } from 'react';

import { hubManager } from './signalr-hub-manager';
import { useAuth } from '@/src/shared/hooks/use-auth';
import { useDispatchRouter } from '@/src/shared/hooks/use-signalr';

interface SignalRProviderProps {
  hubName: string;
  children: React.ReactNode;
}

export function SignalRProvider({ hubName, children }: SignalRProviderProps) {
  const { isAuthenticated, isLoading } = useAuth();

  // Mount the dispatch router so all typed event hooks work
  useDispatchRouter();

  useEffect(() => {
    if (isLoading) return;

    if (isAuthenticated) {
      hubManager.start(hubName);
    } else {
      hubManager.stop();
    }

    return () => {
      hubManager.stop();
    };
  }, [isAuthenticated, isLoading, hubName]);

  return <>{children}</>;
}
