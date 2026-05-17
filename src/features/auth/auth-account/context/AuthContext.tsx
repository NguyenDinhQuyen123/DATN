"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { authService } from "@/src/features/auth/auth-account/services/auth.service";
import { jwtDecode } from "jwt-decode";
import { useRouter } from "next/navigation";

import type {
  AuthContextType,
  JwtPayloadCustom,
  Session,
  UserProfile,
} from "../types/auth.type";

import type { User } from "@/src/features/user/types/user.type";

export const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [refreshToken, setRefreshToken] = useState<string | null>(null);

  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const logoutTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const router = useRouter();


  const clearAuth = useCallback((): void => {
    setUser(null);
    setAccessToken(null);
    setRefreshToken(null);

    if (logoutTimer.current) {
      clearTimeout(logoutTimer.current);
      logoutTimer.current = null;
    }

    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
  }, []);


  const logout = useCallback(async (): Promise<void> => {
    const storedRefreshToken = localStorage.getItem("refreshToken");

    clearAuth();

    if (storedRefreshToken) {
      try {
        await authService.logout({ refreshToken: storedRefreshToken });
      } catch {}
    }

    router.replace("/auth/login");
  }, [clearAuth, router]);


  const scheduleAutoLogout = useCallback(
    (token: string): void => {
      try {
        const decoded = jwtDecode<JwtPayloadCustom>(token);

        if (!decoded.exp) return;

        const timeout = decoded.exp * 1000 - Date.now();

        if (logoutTimer.current) {
          clearTimeout(logoutTimer.current);
        }

        if (timeout <= 0) {
          logout();
          return;
        }

        logoutTimer.current = setTimeout(() => {
          logout();
        }, timeout);
      } catch {
        logout();
      }
    },
    [logout]
  );

  useEffect(() => {
    const handleTokenRefreshed = (e: Event): void => {
      const custom = e as CustomEvent<{ accessToken: string }>;
      const newToken = custom.detail?.accessToken;

      if (!newToken) return;

      try {
        const decoded = jwtDecode<JwtPayloadCustom>(newToken);

        const newUser: User = {
          id: decoded.sub,
          email: decoded.email,
        } as User;

        setAccessToken(newToken);
        setUser(newUser);

        localStorage.setItem("accessToken", newToken);

        scheduleAutoLogout(newToken);
      } catch {
        logout();
      }
    };

    window.addEventListener("tokenRefreshed", handleTokenRefreshed);

    return () => {
      window.removeEventListener("tokenRefreshed", handleTokenRefreshed);
    };
  }, [scheduleAutoLogout, logout]);


  useEffect(() => {
    const initAuth = async (): Promise<void> => {
      const token = localStorage.getItem("accessToken");
      const refresh = localStorage.getItem("refreshToken");

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const decoded = jwtDecode<JwtPayloadCustom>(token);

        if (!decoded.exp || decoded.exp * 1000 < Date.now()) {
          clearAuth();
          router.replace("/auth/login");
          return;
        }

        setAccessToken(token);
        setRefreshToken(refresh);

        setUser({
          id: decoded.sub,
          email: decoded.email,
        } as User);

        scheduleAutoLogout(token);
      } catch {
        clearAuth();
        router.replace("/auth/login");
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, [clearAuth, router, scheduleAutoLogout]);

  const getProfile = useCallback(async (): Promise<UserProfile> => {
    const res = await authService.getProfile();
    return res.data;
  }, []);

  const getSessions = useCallback(async (): Promise<Session[]> => {
    const res = await authService.getSessions();
    return res.data;
  }, []);

  const revokeSession = useCallback(
    async (sessionId: string): Promise<boolean> => {
      const res = await authService.revokeSession(sessionId);
      return res.data;
    },
    []
  );

  const revokeAllSessions = useCallback(async (): Promise<boolean> => {
    const res = await authService.revokeAllSessions();
    return res.data;
  }, []);


  const clearError = useCallback(() => {
    setError(null);
  }, []);


 const value: AuthContextType = {
  user,
  accessToken,
  refreshToken,

  loading,
  error,

  setUser,
  setAccessToken,
  setRefreshToken,
  scheduleAutoLogout,

  logout,

  getProfile,
  getSessions,
  revokeSession,
  revokeAllSessions,

  clearError,
};

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
};