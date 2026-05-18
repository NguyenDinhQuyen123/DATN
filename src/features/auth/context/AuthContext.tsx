"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { authService } from "@/src/features/auth/services/auth.service";
import { jwtDecode } from "jwt-decode";
import { useRouter } from "next/navigation";

import type {
  AuthContextType,
  JwtPayloadCustom,
  LoginResponse,
  RegisterRequest,
} from "../types/auth.type";

import { User } from "@/src/features/admin-users/types/user.type";

export const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const logoutTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const router = useRouter();


  const clearAuth = useCallback((): void => {
    setUser(null);

    if (logoutTimer.current) {
      clearTimeout(logoutTimer.current);
      logoutTimer.current = null;
    }

    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
  }, []);

  const logout = useCallback(async (): Promise<void> => {
    const refreshToken = localStorage.getItem("refreshToken");

    clearAuth();

    if (refreshToken) {
      try {
        await authService.logout(refreshToken);
      } catch {
      }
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
      const customEvent = e as CustomEvent<{ accessToken: string }>;
      const newToken = customEvent.detail?.accessToken;

      if (newToken) {
        try {
          const decoded = jwtDecode<JwtPayloadCustom>(newToken);
          setUser({
            id: decoded.sub,
            email: decoded.email,
          } as User);
          scheduleAutoLogout(newToken);
        } catch {
          logout();
        }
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

  }, []); 


  const login = useCallback(
    async (identifier: string, password: string): Promise<LoginResponse> => {
      setLoading(true);
      setError(null);

      try {
        let res;

        if (identifier.includes("@")) {
          res = await authService.loginByEmail(identifier, password);
        } else if (/^\d+$/.test(identifier)) {
          res = await authService.loginByPhone(identifier, password);
        } else {
          res = await authService.loginByCustomerCode(identifier, password);
        }

        const data = res.data;

        localStorage.setItem("accessToken", data.accessToken);
        localStorage.setItem("refreshToken", data.refreshToken);

   
        try {
          const decoded = jwtDecode<JwtPayloadCustom>(data.accessToken);

          setUser({
            id: decoded.sub,
            email: decoded.email,
          } as User);

          scheduleAutoLogout(data.accessToken);
        } catch {
          clearAuth();
          throw new Error("Token không hợp lệ từ server");
        }

        return data;
      } catch (err: unknown) {
        const message =
          err instanceof Error ? err.message : "Đăng nhập thất bại";

        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [scheduleAutoLogout, clearAuth]
  );


  const register = useCallback(
    async (data: RegisterRequest): Promise<LoginResponse> => {
      setLoading(true);
      setError(null);

      try {
        const res = await authService.register(data);
        const loginData = res.data;

        if (loginData.accessToken && loginData.refreshToken) {
          localStorage.setItem("accessToken", loginData.accessToken);
          localStorage.setItem("refreshToken", loginData.refreshToken);

          try {
            const decoded = jwtDecode<JwtPayloadCustom>(loginData.accessToken);

            setUser({
              id: decoded.sub,
              email: decoded.email,
            } as User);

            scheduleAutoLogout(loginData.accessToken);
          } catch {
            clearAuth();
            throw new Error("Token không hợp lệ từ server");
          }
        }

        return loginData;
      } catch (err: unknown) {
        const message =
          err instanceof Error ? err.message : "Đăng ký thất bại";

        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [scheduleAutoLogout, clearAuth]
  );


  const clearError = useCallback((): void => {
    setError(null);
  }, []);


  const value: AuthContextType = {
    user,
    loading,
    error,
    login,
    register,
    logout,
    clearError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};