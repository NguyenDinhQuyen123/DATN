"use client";

import { useCallback, useContext, useState } from "react";
import { jwtDecode } from "jwt-decode";

import { AuthContext } from "@/src/features/auth/auth-account/context/AuthContext";
import { authLoginService } from "../services/login.service";

import type { JwtPayloadCustom } from "../../auth-account/types/auth.type";
import type { User } from "@/src/features/user/types/user.type";
import type { LoginResponse, LoginWithFirebaseRequest, VerifyPhoneOtpRequest } from "../types/login.type";

export const useLogin = () => {
  const auth = useContext(AuthContext);
  if (!auth) throw new Error("AuthContext not found");

  const {
    setUser,
    setAccessToken,
    setRefreshToken,
    scheduleAutoLogout,
  } = auth;

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const clearError = useCallback(() => setError(null), []);

  const handleLoginSuccess = useCallback((data: LoginResponse) => {
    setAccessToken(data.accessToken);
    setRefreshToken(data.refreshToken);

    localStorage.setItem("accessToken", data.accessToken);
    localStorage.setItem("refreshToken", data.refreshToken);

    const decoded = jwtDecode<JwtPayloadCustom>(data.accessToken);

    const user: User = {
      id: decoded.sub,
      email: decoded.email,
    } as User;

    setUser(user);
    scheduleAutoLogout(data.accessToken);
  }, [setAccessToken, setRefreshToken, setUser, scheduleAutoLogout]);

  const login = useCallback(async (identifier: string, password: string): Promise<LoginResponse> => {
    setLoading(true);
    setError(null);

    try {
      let res;

      if (identifier.includes("@")) {
        res = await authLoginService.loginByEmail(identifier, password);
      } else if (/^\d+$/.test(identifier)) {
        res = await authLoginService.loginByPhone(identifier, password);
      } else {
        res = await authLoginService.loginByCustomerCode(identifier, password);
      }

      const data = res.data;
      handleLoginSuccess(data);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Đăng nhập thất bại");
      throw err;
    } finally {
      setLoading(false);
    }
  }, [handleLoginSuccess]);

  const loginWithFirebase = useCallback(async (data: LoginWithFirebaseRequest): Promise<LoginResponse> => {
    setLoading(true);
    setError(null);

    try {
      const res = await authLoginService.loginWithFirebase(data);
      const resData = res.data;
      handleLoginSuccess(resData);
      return resData;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Đăng nhập Firebase thất bại");
      throw err;
    } finally {
      setLoading(false);
    }
  }, [handleLoginSuccess]);

  const verifyPhoneOtp = useCallback(async (data: VerifyPhoneOtpRequest): Promise<LoginResponse> => {
    setLoading(true);
    setError(null);

    try {
      const res = await authLoginService.verifyPhoneOtp(data);
      const resData = res.data;
      handleLoginSuccess(resData);
      return resData;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Xác thực OTP thất bại");
      throw err;
    } finally {
      setLoading(false);
    }
  }, [handleLoginSuccess]);

  return { login, loginWithFirebase, verifyPhoneOtp, loading, error, clearError };
};