import apiClient from '@/src/shared/lib/api-client';
import type { LoginResponse, LoginWithFirebaseRequest, VerifyPhoneOtpRequest } from '../types/login.type';
import { ApiResponse } from '@/src/shared/types';

/**
 * Authentication service — thin wrapper around apiClient for auth endpoints.
 * Role is passed from the login UI via the role dropdown.
 */
export const authLoginService = {
  loginByEmail: (email: string, password: string) => {
  console.log('📤 Gọi loginByEmail:', email );
    console.log('📤 Gọi loginByEmail:', password );

  return apiClient.post<ApiResponse<LoginResponse>>('/auth/login-by-email', {
    email,
    password,
  }, {
    headers: { 'X-User-Role': 'USER' },
  });
},

   loginByPhone: (phone: string, password: string) => {
  console.log('📤 Gọi LoginByPhone:', phone);
    console.log('📤 Gọi loginByPhone:', password );
  return apiClient.post<ApiResponse<LoginResponse>>('/auth/login-by-phone', {
    phone,
    password,
  }, {
    headers: { 'X-User-Role': 'USER' },
  });
},

  loginByCustomerCode: (customerCode: string, password: string, role: AuthRoleValue) =>
    apiClient.post<ApiResponse<LoginResponse>>(
      '/auth/login-by-customer-code',
      { customerCode, password },
      { headers: { 'X-User-Role': role } },
    ),

  loginWithFirebase: (data: { firebaseUid: string; fcmToken?: string }, role: AuthRoleValue) =>
    apiClient.post<ApiResponse<LoginResponse>>('/auth/login-firebase', data, {
      headers: { 'X-User-Role': role },
    }),

  verifyPhoneOtp: (data: VerifyPhoneOtpRequest) =>
    apiClient.post<ApiResponse<LoginResponse>>('/auth/verify-phone-otp', data),

};
