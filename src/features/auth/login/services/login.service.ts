import apiClient from '@/src/shared/lib/api-client';
import type { LoginResponse, LoginWithFirebaseRequest, VerifyPhoneOtpRequest } from '../types/login.type';
import type { ApiResponse } from '../../account/types/auth.type';

export const authLoginService = {
  loginByEmail: (email: string, password: string) =>
    apiClient.post<ApiResponse<LoginResponse>>('/auth/login-by-email', {
      email,
      password,
    }, {
      headers: {
        'X-User-Role': 'USER',
      },
    }),

  loginByPhone: (phone: string, password: string) =>
    apiClient.post<ApiResponse<LoginResponse>>('/auth/login-by-phone', {
      phone,
      password,
    }, {
      headers: {
        'X-User-Role': 'USER',
      },
    }),

  loginByCustomerCode: (customerCode: string, password: string) =>
    apiClient.post<ApiResponse<LoginResponse>>(
      '/auth/login-by-customer-code',
      { customerCode, password }, {
      headers: {
        'X-User-Role': 'USER',
      },
    }
    ),

  loginWithFirebase: (data: LoginWithFirebaseRequest) =>
    apiClient.post<ApiResponse<LoginResponse>>('/auth/login-firebase', data, {
      headers: {
        'X-User-Role': 'USER',
      },
    }),

  verifyPhoneOtp: (data: VerifyPhoneOtpRequest) =>
    apiClient.post<ApiResponse<LoginResponse>>('/auth/verify-phone-otp', data),
};