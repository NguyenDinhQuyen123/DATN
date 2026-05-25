import apiClient from '@/src/shared/lib/api-client';
import type { RegisterRequest } from '../types/register.type';
import type { LoginResponse } from '../../login/types/login.type';
import { ApiResponse } from '@/src/shared/types';

export const authRegisterService = {
  register: (data: RegisterRequest) =>
    apiClient.post<ApiResponse<LoginResponse>>('/auth/register', data),
};