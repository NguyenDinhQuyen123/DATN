'use client';

import { useCallback, useState } from 'react';
import { useAuth } from '@/src/shared/hooks/use-auth';
import { authRegisterService } from '../services/register.service';
import type { RegisterRequest } from '../types/register.type';

/**
 * Register hook — handles user registration.
 *
 * After successful registration, refreshes the auth session
 * (backend may auto-login on register).
 */
export const useRegister = () => {
  const { refreshSession } = useAuth();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const register = useCallback(
    async (dataReq: RegisterRequest) => {
      setLoading(true);
      setError(null);

      try {
        const res = await authRegisterService.register(dataReq);

        // Backend may auto-login on register — refresh session
        await refreshSession();

        return res.data;
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Đăng ký thất bại');
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [refreshSession],
  );

  return { register, loading, error };
};