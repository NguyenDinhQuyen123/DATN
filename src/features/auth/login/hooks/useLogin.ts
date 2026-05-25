'use client';

import { useAuth } from '@/src/shared/hooks/use-auth';
import { AuthTokenStore } from '@/src/shared/lib/api-client';
import { useRouter } from 'next/navigation';
import { useCallback, useState } from 'react';
import { authLoginService } from '../services/login.service';

import type {
  LoginResponse,
} from '../types/login.type';

import { ApiResponse } from '@/src/shared/types';
import { AuthRoleValue } from '../constants/auth-role.constant';

export const useLogin = () => {
  const { refreshSession } = useAuth();
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const clearError = useCallback(() => setError(null), []);

  const handleLoginSuccess = useCallback(
    async (data: LoginResponse) => {
      // ✅ Set cookie trước
      if (data.accessToken) {
        document.cookie = `access_token=${data.accessToken}; path=/; max-age=${7 * 24 * 60 * 60}; SameSite=Lax`;
      }
      if (data.refreshToken) {
        document.cookie = `refresh_token=${data.refreshToken}; path=/; max-age=${7 * 24 * 60 * 60}; SameSite=Lax`;
      }
      document.cookie = `is_authenticated=true; path=/; max-age=${7 * 24 * 60 * 60}; SameSite=Lax`;

      const roles = data.user?.roles || [];
      const primaryRole = roles[0]?.toUpperCase() ?? 'USER';
      document.cookie = `ui_role=${primaryRole}; path=/; max-age=${7 * 24 * 60 * 60}; SameSite=Lax`;

      // ✅ refreshSession sau khi đã có cookie
      await refreshSession();

      const isAdmin = roles.map(r => r.toUpperCase()).includes('ADMIN');

      if (isAdmin) {
        router.replace('/admin/dashboard');
        return;
      }

      router.replace('/dashboard');
    },
    [refreshSession, router]
  );

  // ─────────────────────────────────────────────
  // LOGIN
  // ─────────────────────────────────────────────

  const login = useCallback(
    async (
      identifier: string,
      password: string,
      role: AuthRoleValue
    ): Promise<ApiResponse<LoginResponse>> => {
      setLoading(true);
      setError(null);

      try {
        let res;

        if (identifier.includes('@')) {
          res =
            await authLoginService.loginByEmail(
              identifier,
              password,
              role
            );
        } else if (/^\d+$/.test(identifier)) {
          res =
            await authLoginService.loginByPhone(
              identifier,
              password,
              role
            );
        } else {
          res =
            await authLoginService.loginByCustomerCode(
              identifier,
              password,
              role
            );
        }

        const data = res.data;

        await handleLoginSuccess(data);

        return res;
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Đăng nhập Firebase thất bại');
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [handleLoginSuccess],
  );

  const verifyPhoneOtp = useCallback(
    async (data: { phoneNumber: string; firebaseIdToken: string }, role: AuthRoleValue): Promise<LoginResponse> => {
      setLoading(true);
      setError(null);

      try {
        const res = await authLoginService.verifyPhoneOtp(data, role);
        await handleLoginSuccess(res.data);
        return res.data;
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Xác thực OTP thất bại');
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [handleLoginSuccess],
  );

  return { login, loginWithFirebase, verifyPhoneOtp, loading, error, clearError };
};