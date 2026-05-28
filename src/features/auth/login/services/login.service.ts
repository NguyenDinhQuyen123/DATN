import apiClient from '@/src/shared/lib/api-client';

import type {
  LoginResponse,
} from '../types/login.type';

import type { AuthRoleValue } from '../constants/auth-role.constant';

import { ApiResponse } from '@/src/shared/types';

export const authLoginService = {
  loginByEmail: (
    email: string,
    password: string,
    role: AuthRoleValue
  ) => {
    return apiClient.post<ApiResponse<LoginResponse>>(
      '/auth/login-by-email',
      {
        email,
        password,
        role,
      }
    );
  },

  loginByPhone: (
    phone: string,
    password: string,
    role: AuthRoleValue
  ) => {
    return apiClient.post<ApiResponse<LoginResponse>>(
      '/auth/login-by-phone',
      {
        phone,
        password,
        role,
      }
    );
  },

  loginByCustomerCode: (
    customerCode: string,
    password: string,
    role: AuthRoleValue
  ) => {
    return apiClient.post<ApiResponse<LoginResponse>>(
      '/auth/login-by-customer-code',
      {
        customerCode,
        password,
        role,
      }
    );
  },

}