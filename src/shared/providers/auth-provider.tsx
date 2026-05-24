'use client';

// ============================================================================
// AuthProvider — manages auth state with in-memory tokens.
//
// Tokens are stored in AuthTokenStore (memory only, never localStorage).
// On login: calls backend → stores tokens in memory → sets a simple cookie
// for middleware route guard.
// On logout: clears memory + cookie.
// On page refresh: session is restored from the JWT in AuthTokenStore.
// ============================================================================

import { useRouter } from 'next/navigation';
import {
  createContext,
  useCallback,
  useEffect,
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

// ── JWT helpers ────────────────────────────────────────────────────────

interface JwtPayload {
  sub: string;
  email?: string;
  fullName?: string;
  exp: number;
  iat?: number;
  [claim: string]: unknown;
}

/**
 * Decode a JWT (base64url) and return the payload.
 * Does NOT verify the signature — only for extracting claims already validated by the backend.
 */
function decodeJwt(token: string): JwtPayload | null {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const payload = parts[1]
      .replace(/-/g, '+')
      .replace(/_/g, '/');
    const padded = payload + '='.repeat((4 - (payload.length % 4)) % 4);
    return JSON.parse(atob(padded)) as JwtPayload;
  } catch {
    return null;
  }
}

/**
 * Extract all roles from a decoded JWT payload.
 * Backend stores each role as a separate ClaimTypes.Role claim,
 * so we iterate all keys and collect the ones whose values are role strings.
 */
function extractRoles(payload: JwtPayload): string[] {
  const roles = new Set<string>();
  for (const key of Object.keys(payload)) {
    const value = payload[key];
    if (value === 'ADMIN' || value === 'USER' || value === 'WAREHOUSE' ||
        value === 'MANAGER' || value === 'SUPER_ADMIN' || value === 'DELIVERY') {
      roles.add(value as string);
    }
  }
  return roles.size > 0 ? Array.from(roles) : [];
}

function buildUserFromPayload(payload: JwtPayload, savedUser?: AuthUser | null): AuthUser {
  const roles = extractRoles(payload);
  return {
    id: payload.sub,
    email: payload.email ?? savedUser?.email ?? null,
    fullName: payload.fullName ?? savedUser?.fullName ?? '',
    roles,
  };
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
    if (AuthTokenStore.isAuthenticated) {
      const token = AuthTokenStore.accessToken!;
      const payload = decodeJwt(token);
      if (payload) {
        if (payload.exp * 1000 > Date.now()) {
          setAuthCookie(true);
          return {
            user: buildUserFromPayload(payload),
            isAuthenticated: true,
            isLoading: false,
          };
        }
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

    AuthTokenStore.setTokens({ accessToken, refreshToken });

    setAuthCookie(true);

    const payload = decodeJwt(accessToken);
    setState({
      user: buildUserFromPayload(payload!, {
        id: userData?.id ?? '',
        email: userData?.email ?? null,
        fullName: userData?.fullName ?? '',
        roles: [],
      }),
      isAuthenticated: true,
      isLoading: false,
    });
  }, []);

  // ── Logout ──────────────────────────────────────────────────────────

  const logout = useCallback(async (): Promise<void> => {
    const currentRefreshToken = AuthTokenStore.refreshToken;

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
    const payload = decodeJwt(token);

    if (payload && payload.exp * 1000 > Date.now()) {
      setState({
        user: buildUserFromPayload(payload),
        isAuthenticated: true,
        isLoading: false,
      });
    } else {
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
