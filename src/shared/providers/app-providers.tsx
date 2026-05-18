'use client';

// ============================================================================
// AppProviders — composition root for all React providers.
//
// This is the single entry point that wraps the entire app.
// Order matters: outer providers are available to inner ones.
// ============================================================================

import { QueryProvider } from '@/src/shared/providers/query-provider';
import { AuthProvider } from '@/src/shared/providers/auth-provider';
import { SignalRProvider } from '@/src/shared/providers/signalr-provider';

/**
 * Composes all application-level providers.
 *
 * Provider order (outermost → innermost):
 * 1. QueryProvider — React Query (no dependencies)
 * 2. AuthProvider — Auth state (uses React Query internally for session check)
 * 3. SignalRProvider — WebSocket (depends on auth state)
 */
export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <QueryProvider>
      <AuthProvider>
        <SignalRProvider hubName="wms">
          {children}
        </SignalRProvider>
      </AuthProvider>
    </QueryProvider>
  );
}
