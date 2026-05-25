'use client';

import { useRouter } from 'next/navigation';
import {
  createContext,
  useCallback,
  useState,
  useEffect,
  useRef,
} from 'react';
import { useQueryClient } from '@tanstack/react-query';

import apiClient from '@/src/shared/lib/api-client';

import type { LoginResponse } from '@/src/features/auth/login/types/login.type';
import type { ApiResponse } from '@/src/shared/types/api.types';
import type { BaseUserDto } from '@/src/shared/types/api.types';
import type { AuthContextType, AuthUser } from '@/src/shared/types/auth.types';

// ─────────────────────────────────────────────
// Context
// ─────────────────────────────────────────────

export const AuthContext = createContext<AuthContextType | null>(null);

// ─────────────────────────────────────────────
// Cookie helpers
// ─────────────────────────────────────────────

function getCookie(name: string): string | null {
  if (typeof document === 'undefined') return null;

  return (
    document.cookie
      .split('; ')
      .find((row) => row.startsWith(name + '='))
      ?.split('=')[1] ?? null
  );
}

function setCookie(name: string, value: string, days = 7): void {
  if (typeof document === 'undefined') return;

  document.cookie = `${name}=${value}; path=/; max-age=${
    days * 24 * 60 * 60
  }; SameSite=Lax`;
}

function removeCookie(name: string): void {
  if (typeof document === 'undefined') return;
  document.cookie = `${name}=; path=/; max-age=0`;
}

function setAuthCookie(value: boolean): void {
  if (value) setCookie('is_authenticated', 'true');
  else removeCookie('is_authenticated');
}

// ─────────────────────────────────────────────
// JWT decode
// ─────────────────────────────────────────────

interface JwtPayload {
  sub: string;
  email?: string;
  fullName?: string;
  role?: string;
  exp: number;
}

function decodeJWT(token: string): JwtPayload | null {
  try {
    const base64Url = token.split('.')[1];
    if (!base64Url) return null;

    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');

    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );

    return JSON.parse(jsonPayload);
  } catch {
    return null;
  }
}

// ─────────────────────────────────────────────
// INIT STATE
// ─────────────────────────────────────────────

function initAuthState(): {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
} {
  if (typeof window === 'undefined') {
    return {
      user: null,
      isAuthenticated: false,
      isLoading: true,
    };
  }

  const token = getCookie('access_token');

  if (!token) {
    return {
      user: null,
      isAuthenticated: false,
      isLoading: false,
    };
  }

  const payload = decodeJWT(token);

  if (!payload || payload.exp * 1000 < Date.now()) {
    removeCookie('access_token');
    removeCookie('refresh_token');
    setAuthCookie(false);

    return {
      user: null,
      isAuthenticated: false,
      isLoading: false,
    };
  }

  const roles = payload.role ? [payload.role.toUpperCase()] : [];

  return {
    user: {
      id: payload.sub,
      email: payload.email ?? null,
      fullName: payload.fullName ?? '',
      roles,
    },
    isAuthenticated: true,
    isLoading: false,
  };
}

// ─────────────────────────────────────────────
// PROVIDER
// ─────────────────────────────────────────────

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const queryClient = useQueryClient();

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
      user: null,
      isAuthenticated: false,
      isLoading: false,
    });

    router.replace('/login');
  }, [router, queryClient]);

  // ─────────────────────────────
  // AUTO LOGOUT EFFECT
  // ─────────────────────────────

  useEffect(() => {
    const token = getCookie('access_token');
    if (!token) return;

    const payload = decodeJWT(token);
    if (!payload?.exp) return;

    const timeout = payload.exp * 1000 - Date.now();

    if (timeout <= 0) {
      setTimeout(() => {
        logout();
      }, 0);
      return;
    }

    if (logoutTimerRef.current) {
      clearTimeout(logoutTimerRef.current);
    }

    logoutTimerRef.current = setTimeout(() => {
      logout();
    }, timeout);

    return () => {
      if (logoutTimerRef.current) {
        clearTimeout(logoutTimerRef.current);
      }
    };
  }, [logout, isAuthenticated]);

  // ─────────────────────────────
  // LOGIN
  // ─────────────────────────────

  const login = useCallback(
    async (email: string, password: string): Promise<void> => {
      const res = await apiClient.post<ApiResponse<LoginResponse>>(
        '/auth/login-by-email',
        { email, password }
      );

      const { accessToken, refreshToken, user } = res.data;

      const roles = (user?.roles ?? []).map((r) => r.toUpperCase());
      const primaryRole = roles[0] ?? 'USER';

      setCookie('access_token', accessToken);
      setCookie('refresh_token', refreshToken);
      setAuthCookie(true);
      setCookie('ui_role', primaryRole);

      setState({
        user: {
          id: user?.id,
          email: user?.email ?? null,
          fullName: user?.fullName ?? '',
          roles,
          customerCode: user?.customerCode,
        },
        isAuthenticated: true,
        isLoading: false,
      });

      await queryClient.invalidateQueries({ queryKey: ['profile'] });

      const isAdmin = roles.includes('ADMIN');
      router.replace(isAdmin ? '/admin' : '/dashboard');
    },
    [router, queryClient]
  );

  // ─────────────────────────────
  // REFRESH SESSION
  // ─────────────────────────────

  const refreshSession = useCallback(async (): Promise<void> => {
    const token = getCookie('access_token');
    if (!token) return;

    const payload = decodeJWT(token);

    if (!payload || payload.exp * 1000 < Date.now()) {
      await logout();
      return;
    }

    const roles = payload.role ? [payload.role.toUpperCase()] : [];

    setState({
      user: {
        id: payload.sub,
        email: payload.email ?? null,
        fullName: payload.fullName ?? '',
        roles,
      },
      isAuthenticated: true,
      isLoading: false,
    });

    await queryClient.invalidateQueries({ queryKey: ['profile'] });
  }, [logout, queryClient]);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        isLoading,
        login,
        logout,
        refreshSession,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}