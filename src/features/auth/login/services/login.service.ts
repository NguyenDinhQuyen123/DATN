import apiClient from '@/src/shared/lib/api-client';
import type { LoginResponse, LoginWithFirebaseRequest, VerifyPhoneOtpRequest } from '../types/login.type';
import type { ApiResponse } from '../../account/types/auth.type';

export const authLoginService = {
  loginByEmail: (email: string, password: string) =>
    apiClient.post<ApiResponse<LoginResponse>>('/auth/login-by-email', {
      email,
      password,
    }),

  loginByPhone: (phone: string, password: string) =>
    apiClient.post<ApiResponse<LoginResponse>>('/auth/login-by-phone', {
      phone,
      password,
    }),

  loginByCustomerCode: (customerCode: string, password: string) =>
    apiClient.post<ApiResponse<LoginResponse>>(
      '/auth/login-by-customer-code',
      { customerCode, password },
    ),

  loginWithFirebase: (data: LoginWithFirebaseRequest) =>
    apiClient.post<ApiResponse<LoginResponse>>('/auth/login-firebase', data),

  verifyPhoneOtp: (data: VerifyPhoneOtpRequest) =>
    apiClient.post<ApiResponse<LoginResponse>>('/auth/verify-phone-otp', data),
};