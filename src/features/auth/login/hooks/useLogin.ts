'use client';

import { useAuth } from '@/src/shared/hooks/use-auth';
import { AuthTokenStore } from '@/src/shared/lib/api-client';
import { useRouter } from 'next/navigation';
import { useCallback, useState } from 'react';
import { authLoginService } from '../services/login.service';
import type { LoginResponse } from '../types/login.type';
import type { AuthRoleValue } from '../constants/auth-role.constant';
import { ROLE_HOME_ROUTES } from '../constants/auth-role.constant';

function resolveHomeRoute(roles: string[]): string {
  if (roles.includes('ADMIN')) return ROLE_HOME_ROUTES.ADMIN;
  return ROLE_HOME_ROUTES.USER;
}

export const useLogin = () => {
  const { refreshSession } = useAuth();
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const clearError = useCallback(() => setError(null), []);

  const handleLoginSuccess = useCallback(
    async (data: { accessToken: string; refreshToken: string; user?: { roles?: string[] } }) => {
      AuthTokenStore.setTokens({
        accessToken: data.accessToken,
        refreshToken: data.refreshToken,
      });

      document.cookie = 'is_authenticated=true; path=/; max-age=604800; SameSite=Lax';

      await refreshSession();

      const roles = data.user?.roles ?? [];
      const destination = resolveHomeRoute(roles);
      router.replace(destination);
    },
    [refreshSession, router],
  );

  const login = useCallback(
    async (identifier: string, password: string, role: AuthRoleValue): Promise<LoginResponse> => {
      setLoading(true);
      setError(null);

      try {
        let res;

        if (identifier.includes('@')) {
          res = await authLoginService.loginByEmail(identifier, password, role);
        } else if (/^\d+$/.test(identifier)) {
          res = await authLoginService.loginByPhone(identifier, password, role);
        } else {
          res = await authLoginService.loginByCustomerCode(identifier, password, role);
        }

        await handleLoginSuccess(res.data);
        return res.data;
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Đăng nhập thất bại');
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [handleLoginSuccess],
  );

  const loginWithFirebase = useCallback(
    async (data: { firebaseUid: string; fcmToken?: string }, role: AuthRoleValue): Promise<LoginResponse> => {
      setLoading(true);
      setError(null);

      try {
        const res = await authLoginService.loginWithFirebase(data, role);
        await handleLoginSuccess(res.data);
        return res.data;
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