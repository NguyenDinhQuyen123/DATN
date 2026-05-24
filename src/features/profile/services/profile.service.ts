import apiClient from '@/src/shared/lib/api-client';
import type { ProfileResponse } from '../types/profile.type';

export const profileService = {
  getProfile: async () => {
    const response = await apiClient.get<ProfileResponse>('/users/me', {
      
    });
    return response.data.user;
  },
};