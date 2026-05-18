'use client';

// ============================================================================
// AuthProvider — manages auth state with in-memory tokens.
//
// Tokens are stored in AuthTokenStore (memory only, never localStorage).
// On login: calls backend → stores tokens in memory → sets a simple cookie
// for middleware route guard.
// On logout: clears memory + cookie.
// On page refresh: session is lost (user must re-login).
//   → To persist across refreshes, we could add a /me endpoint check.
// ============================================================================

import { useRouter } from 'next/navigation';
import {
  createContext,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';

import type { LoginResponse } from '@/src/features/auth/login/types/login.type';
import apiClient, { AuthTokenStore } from '@/src/shared/lib/api-client';
import type { ApiResponse } from '@/src/shared/types/api.types';
import type { AuthContextType, AuthUser } from '@/src/shared/types/auth.types';

// ── Context ─────────────────────────────────────────────────────────────

export const AuthContext = createContext<AuthContextType | null>(null);

// ── Cookie helper (simple, NOT httpOnly — just for middleware) ─────────

function setAuthCookie(value: boolean): void {
  if (typeof document === 'undefined') return;
  if (value) {
    document.cookie = 'is_authenticated=true; path=/; max-age=604800; SameSite=Lax';
  } else {
    document.cookie = 'is_authenticated=; path=/; max-age=0';
  }
}

// ── Provider ────────────────────────────────────────────────────────────

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  // ── Initialize state from memory (lazy) ─────────────────────────────

  const [state, setState] = useState<{
    user: AuthUser | null;
    isAuthenticated: boolean;
    isLoading: boolean;
  }>(() => {
    // If tokens are in memory (e.g. after HMR), restore session
    if (AuthTokenStore.isAuthenticated) {
      const token = AuthTokenStore.accessToken!;
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        if (payload.exp * 1000 > Date.now()) {
          setAuthCookie(true);
          return {
            user: {
              id: payload.sub,
              email: payload.email ?? null,
              fullName: payload.fullName ?? '',
              roles: payload.role ? [payload.role] : [],
            },
            isAuthenticated: true,
            isLoading: false,
          };
        } else {
          AuthTokenStore.clear();
          setAuthCookie(false);
        }
      } catch {
        AuthTokenStore.clear();
        setAuthCookie(false);
      }
    }
    return { user: null, isAuthenticated: false, isLoading: false };
  });

  const { user, isAuthenticated, isLoading } = state;

  // ── Login ───────────────────────────────────────────────────────────

  const login = useCallback(async (email: string, password: string): Promise<void> => {
    const res = await apiClient.post<ApiResponse<LoginResponse>>('/auth/login-by-email', {
      email,
      password,
    });

    const { accessToken, refreshToken, user: userData } = res.data;

    // Store tokens in memory
    AuthTokenStore.setTokens({ accessToken, refreshToken });

    // Set simple cookie for middleware
    setAuthCookie(true);

    // Update state
    setState({
      user: {
        id: userData?.id,
        email: userData?.email ?? null,
        fullName: userData?.fullName ?? '',
        roles: userData?.roles ?? [],
        customerCode: userData?.customerCode,
      },
      isAuthenticated: true,
      isLoading: false,
    });
  }, []);

  // ── Logout ──────────────────────────────────────────────────────────

  const logout = useCallback(async (): Promise<void> => {
    const currentRefreshToken = AuthTokenStore.refreshToken;

    // Best-effort: tell backend to invalidate
    if (currentRefreshToken) {
      try {
        await apiClient.post('/auth/logout', {
          refreshToken: currentRefreshToken,
        });
      } catch {
        // Ignore — we still clear local state
      }
    }

    AuthTokenStore.clear();
    setAuthCookie(false);
    setState({ user: null, isAuthenticated: false, isLoading: false });
    router.replace('/login');
  }, [router]);

  // ── Refresh session ─────────────────────────────────────────────────

  const refreshSession = useCallback(async (): Promise<void> => {
    if (!AuthTokenStore.isAuthenticated) return;

    const token = AuthTokenStore.accessToken!;
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      setState({
        user: {
          id: payload.sub,
          email: payload.email ?? null,
          fullName: payload.fullName ?? '',
          roles: payload.role ? [payload.role] : [],
        },
        isAuthenticated: true,
        isLoading: false,
      });
    } catch {
      // Token invalid
      AuthTokenStore.clear();
      setAuthCookie(false);
      setState({ user: null, isAuthenticated: false, isLoading: false });
    }
  }, []);

  // ── Render ──────────────────────────────────────────────────────────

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
