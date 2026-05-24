'use client';

import { useAuth } from '@/src/shared/hooks/use-auth';
import apiClient, { AuthTokenStore } from '@/src/shared/lib/api-client';
import type { ApiResponse } from '@/src/shared/types/api.types';
import { useRouter } from 'next/navigation';
import { useCallback, useState } from 'react';
import type { LoginResponse, LoginWithFirebaseRequest, VerifyPhoneOtpRequest } from '../types/login.type';

export const useLogin = () => {
  const { refreshSession } = useAuth();
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const clearError = useCallback(() => setError(null), []);

  const handleLoginSuccess = useCallback(
    async (data: { accessToken: string; refreshToken: string }) => {
      // Store tokens in memory
      AuthTokenStore.setTokens({
        accessToken: data.accessToken,
        refreshToken: data.refreshToken,
      });
console.log('Tokens stored in AuthTokenStore:', AuthTokenStore);
      // Set simple cookie for middleware
      document.cookie = 'is_authenticated=true; path=/; max-age=604800; SameSite=Lax';

      // Refresh auth provider state
      await refreshSession();

      // Navigate to home
      router.replace('/dashboard');
    },
    [refreshSession, router],
  );

  const login = useCallback(
    async (identifier: string, password: string): Promise<LoginResponse> => {
      setLoading(true);
      setError(null);

      try {
        let res;

        if (identifier.includes('@')) {
          res = await apiClient.post<ApiResponse<LoginResponse>>(
            '/auth/login-by-email',
            {
              email: identifier,
              password,
            },
            {
              headers: {
                'X-User-Role': 'USER',
              },
            },
          );
        } else if (/^\d+$/.test(identifier)) {
          res = await apiClient.post<ApiResponse<LoginResponse>>(
            '/auth/login-by-phone',
            {
              phone: identifier,
              password,
            },
            {
              headers: {
                'X-User-Role': 'USER',
              },
            },
          );
        } else {
          res = await apiClient.post<ApiResponse<LoginResponse>>(
            '/auth/login-by-customer-code',
            {
              customerCode: identifier,
              password,
            },
          );
        }

        const data = res.data;
        console.log('Login successful, response data:', data);
        await handleLoginSuccess(data);
        return data;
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
    async (data: LoginWithFirebaseRequest): Promise<LoginResponse> => {
      setLoading(true);
      setError(null);

      try {
        const res = await apiClient.post<ApiResponse<LoginResponse>>(
          '/auth/login-firebase',
          data,
          {
            headers: {
              'X-User-Role': 'USER',
            },
          },
        );
        const resData = res.data;
        await handleLoginSuccess(resData);
        return resData;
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
    async (data: VerifyPhoneOtpRequest): Promise<LoginResponse> => {
      setLoading(true);
      setError(null);

      try {
        const res = await apiClient.post<ApiResponse<LoginResponse>>(
          '/auth/verify-phone-otp',
          data,
        );
        const resData = res.data;
        await handleLoginSuccess(resData);
        return resData;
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