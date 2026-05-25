import apiClient from '@/src/shared/lib/api-client';
import type { ApiResponse } from '@/src/shared/types/api.types';
import type { FullProfile } from '../types/profile.type';

export const profileService = {
  getProfile: async (): Promise<ApiResponse<FullProfile> | null> => {
    try {
      const response = await apiClient.get<ApiResponse<FullProfile>>('/users/me');
      return response ?? null;
    } catch {
      return null;
    }
  },
};