"use client";

import { createContext, useEffect, useRef, useState } from "react";
import { authService } from "@/src/services/authService";
import { jwtDecode } from "jwt-decode";
import { useRouter } from "next/navigation";
import type {
  AuthContextType,
  JwtPayloadCustom,
  LoginResponse,
  RegisterRequest,
} from "@/src/types/auth";
import { User } from "@/src/types/user";

export const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const logoutTimer = useRef<NodeJS.Timeout | null>(null);
  const router = useRouter();

  const isTokenExpired = (token: string): boolean => {
    try {
      const decoded = jwtDecode<JwtPayloadCustom>(token);
      return decoded.exp * 1000 < Date.now();
    } catch {
      return true;
    }
  };

  const logout = async (): Promise<void> => {
    if (logoutTimer.current) {
      clearTimeout(logoutTimer.current);
    }

    setUser(null);
    localStorage.removeItem("accessToken");
    router.replace("/login");
    try {
      await authService.logout();
    } catch {}
  };

  const scheduleAutoLogout = (token: string) => {
    try {
      const decoded = jwtDecode<JwtPayloadCustom>(token);

      if (!decoded.exp) return;

      const expireTime = decoded.exp * 1000;
      const timeout = expireTime - Date.now();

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
  };

  useEffect(() => {
  const initAuth = async () => {
    const token = localStorage.getItem("accessToken");

    if (!token) {
      setLoading(false);
      return;
    }

    if (isTokenExpired(token)) {
      localStorage.removeItem("accessToken");
      setUser(null);
      setLoading(false);
      router.replace("/login"); 
      return;
    }

    try {
      scheduleAutoLogout(token);
      const res = await authService.getProfile();
      setUser(res.data.user);
    } catch {
      localStorage.removeItem("accessToken");
      setUser(null);
      router.replace("/login");
    } finally {
      setLoading(false);
    }
  };

  initAuth();
}, []);

  const login = async (
    identifier: string,
    password: string
  ): Promise<LoginResponse> => {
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

      setUser(data.user);
      localStorage.setItem("accessToken", data.accessToken);
      scheduleAutoLogout(data.accessToken);

      return data;
    } catch (err: unknown) {
      const error = err as Error;
      setError(error.message || "Login failed");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const register = async (data: RegisterRequest): Promise<LoginResponse> => {
    const res = await authService.register(data);
    return res.data;
  };

  const getProfile = async () => {
    const res = await authService.getProfile();
    console.log("getProfile data:", res.data);
    setUser(res.data.user);
    return res.data.user;
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, error, login, register, logout, getProfile }}
    >
      {children}
    </AuthContext.Provider>
  );
};