import apiClient from '@/src/shared/lib/api-client';
import type { RegisterRequest } from '../types/register.type';
import type { LoginResponse } from '../../login/types/login.type';
import type { ApiResponse } from '../../account/types/auth.type';

export const authRegisterService = {
  register: (data: RegisterRequest) =>
    apiClient.post<ApiResponse<LoginResponse>>('/auth/register', data),
};