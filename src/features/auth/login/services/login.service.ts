import apiClient from '@/src/shared/lib/api-client';
import type { LoginResponse } from '../types/login.type';
import type { ApiResponse } from '@/src/shared/types/api.types';
import type { AuthRoleValue } from '../constants/auth-role.constant';

/**
 * Authentication service — thin wrapper around apiClient for auth endpoints.
 * Role is passed from the login UI via the role dropdown.
 */
export const authLoginService = {
  loginByEmail: (
    email: string,
    password: string,
    role: AuthRoleValue
  ) : Promise<ApiResponse<LoginResponse>> => {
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
  ) : Promise<ApiResponse<LoginResponse>> => {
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
  ) : Promise<ApiResponse<LoginResponse>> => {
    return apiClient.post<ApiResponse<LoginResponse>>(
      '/auth/login-by-customer-code',
      { customerCode, password },
      { headers: { 'X-User-Role': role } },
    ),

  loginWithFirebase: (data: { firebaseUid: string; fcmToken?: string }, role: AuthRoleValue) =>
    apiClient.post<ApiResponse<LoginResponse>>('/auth/login-firebase', data, {
      headers: { 'X-User-Role': role },
    }),

  verifyPhoneOtp: (data: { phoneNumber: string; firebaseIdToken: string }, role: AuthRoleValue) =>
    apiClient.post<ApiResponse<LoginResponse>>('/auth/verify-phone-otp', data, {
      headers: { 'X-User-Role': role },
    }),
};
