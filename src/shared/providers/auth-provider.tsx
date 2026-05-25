'use client';

// ============================================================================
// AuthProvider — manages auth state.
//
// Token storage (localStorage — survives page refresh):
//   - accessToken + refreshToken stored in localStorage on login
//   - On mount: useEffect restores auth state from localStorage
//   - Shows loading spinner during initial hydration to avoid flash
//   - Proxy.ts reads is_authenticated cookie — set here on login/logout
// ============================================================================

import { useRouter } from 'next/navigation';
import {
  createContext,
  useCallback,
  useEffect,
  useState,
} from 'react';

import apiClient, { AuthTokenStore } from '@/src/shared/lib/api-client';
import type { ApiResponse } from '@/src/shared/types/api.types';
import type { BaseUserDto } from '@/src/shared/types/api.types';
import type { AuthContextType, AuthUser } from '@/src/shared/types/auth.types';

// ── Context ─────────────────────────────────────────────────────────────

export const AuthContext = createContext<AuthContextType | null>(null);

// ── Cookie helper (for proxy.ts route guard only) ───────────────────────

function setAuthCookie(value: boolean): void {
  if (typeof document === 'undefined') return;
  if (value) {
    document.cookie = 'is_authenticated=true; path=/; max-age=604800; SameSite=Lax';
  } else {
    document.cookie = 'is_authenticated=; path=/; max-age=0';
  }
}

// ── JWT helpers ────────────────────────────────────────────────────────

function decodeJwt(token: string): Record<string, unknown> | null {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    let payload = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const padded = payload + '='.repeat((4 - (payload.length % 4)) % 4);
    return JSON.parse(atob(padded));
  } catch {
    return null;
  }
}

function extractRoles(payload: Record<string, unknown>): string[] {
  const roleNames = ['ADMIN', 'USER', 'WAREHOUSE', 'MANAGER', 'SUPER_ADMIN', 'DELIVERY'];
  const roles = new Set<string>();
  for (const key of Object.keys(payload)) {
    const value = payload[key];
    if (roleNames.includes(value as string)) {
      roles.add(value as string);
    }
  }
  return roles.size > 0 ? Array.from(roles) : [];
}

function buildUser(
  payload: Record<string, unknown>,
  userData?: BaseUserDto,
): AuthUser {
  return {
    id: payload.sub as string,
    email: (payload.email as string) ?? userData?.email ?? null,
    fullName: (payload.fullName as string) ?? userData?.fullName ?? '',
    roles: userData?.roles?.length ? userData.roles : extractRoles(payload),
  };
}

// ── Provider ────────────────────────────────────────────────────────────

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  const [state, setState] = useState(() => {
    // If on login/register page, start with unauthenticated state
    if (typeof window !== 'undefined' &&
        (window.location.pathname === '/login' || window.location.pathname === '/register')) {
      AuthTokenStore.clear();
      setAuthCookie(false);
      console.log('[AuthProvider] Init: Auth page detected, clearing tokens');
      return { user: null, isAuthenticated: false, isLoading: false };
    }

    // Otherwise start with loading state, will restore in useEffect
    console.log('[AuthProvider] Init: Not auth page, will restore from localStorage');
    return {
      user: null as AuthUser | null,
      isAuthenticated: false,
      isLoading: true,
    };
  });

  const { user, isAuthenticated, isLoading } = state;

  console.log('[AuthProvider] Render:', { isAuthenticated, isLoading, pathname: typeof window !== 'undefined' ? window.location.pathname : 'SSR' });

  // Restore auth state from localStorage after hydration
  useEffect(() => {
    // Skip if already handled in initial state (login/register pages)
    if (typeof window !== 'undefined' &&
        (window.location.pathname === '/login' || window.location.pathname === '/register')) {
      return;
    }

    if (AuthTokenStore.isAuthenticated) {
      const token = AuthTokenStore.accessToken!;
      const payload = decodeJwt(token);

      if (payload) {
        const exp = payload.exp as number;
        if (exp * 1000 > Date.now()) {
          setState({
            user: buildUser(payload),
            isAuthenticated: true,
            isLoading: false,
          });
          return;
        }
      }
    }

    setState({ user: null, isAuthenticated: false, isLoading: false });
  }, []);

  const login = useCallback(async (email: string, password: string): Promise<void> => {
    const res = await apiClient.post<
      ApiResponse<{ accessToken: string; refreshToken: string; user: BaseUserDto }>
    >('/auth/login-by-email', { email, password });

    const { accessToken, refreshToken, user: userData } = res.data;
    AuthTokenStore.setTokens({ accessToken, refreshToken });
    setAuthCookie(true);

    const payload = decodeJwt(accessToken);
    setState({
      user: buildUser(payload!, userData),
      isAuthenticated: true,
      isLoading: false,
    });
  }, []);

  const logout = useCallback(async (): Promise<void> => {
    try {
      await apiClient.post('/auth/logout', {});
    } catch {
      // Ignore
    }

    AuthTokenStore.clear();
    setAuthCookie(false);
    setState({ user: null, isAuthenticated: false, isLoading: false });
    router.replace('/login');
  }, [router]);

  const refreshSession = useCallback(async (): Promise<void> => {
    if (!AuthTokenStore.isAuthenticated) return;

    const token = AuthTokenStore.accessToken!;
    const payload = decodeJwt(token);

    if (payload && (payload.exp as number) * 1000 > Date.now()) {
      setState({
        user: buildUser(payload),
        isAuthenticated: true,
        isLoading: false,
      });
    } else {
      AuthTokenStore.clear();
      setAuthCookie(false);
      setState({ user: null, isAuthenticated: false, isLoading: false });
    }
  }, []);

  const value: AuthContextType = {
    user,
    isAuthenticated,
    isLoading,
    login,
    logout,
    refreshSession,
  };

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
}
