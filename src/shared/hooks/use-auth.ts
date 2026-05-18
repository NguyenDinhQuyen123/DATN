'use client';

// ============================================================================
// useAuth — hook to access auth context.
// ============================================================================

import { useContext } from 'react';

import { AuthContext } from '@/src/shared/providers/auth-provider';
import type { AuthContextType } from '@/src/shared/types/auth.types';

/**
 * Access the auth context.
 * Must be used within an AuthProvider.
 *
 * @example
 * ```tsx
 * const { user, isAuthenticated, login, logout } = useAuth();
 * ```
 */
export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      'useAuth must be used within an AuthProvider. ' +
      'Make sure your component is wrapped in <AuthProvider>.',
    );
  }

  return context;
}
