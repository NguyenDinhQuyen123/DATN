import apiClient from '@/src/shared/lib/api-client';
import { ApiResponse } from '@/src/shared/types';
import { FullProfile } from '../types/profile.type';

export const profileService = {
  getProfile: async () => {
  const response = await apiClient.get<ApiResponse<FullProfile>>('/users/me');

  if (!response?.data) {
    throw new Error("Profile not found");
  }

  return response.data;
}
};