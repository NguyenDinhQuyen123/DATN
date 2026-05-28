'use client';

import { createContext } from 'react';
import type { HubConnection } from '@microsoft/signalr';

export interface SignalRContextValue {
  connection: HubConnection | null;
  getConnection: () => HubConnection | null;
  isConnected: boolean;
}

export const SignalRContext = createContext<SignalRContextValue | undefined>(
  undefined,
);
