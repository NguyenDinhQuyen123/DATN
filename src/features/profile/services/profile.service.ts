import apiClient from '@/src/shared/lib/api-client';
import type { EditProfile, FullProfile } from '../types/profile.type';
import { ApiResponse } from '@/src/shared/types';

export const profileService = {
  getProfile: async () => {
  const response = await apiClient.get<ApiResponse<FullProfile>>('/users/me');

  if (!response?.data) {
    throw new Error("Profile not found");
  }

  return response.data;
},
updatePofile: async (id: string, data: EditProfile) => {
  const response = await apiClient.put<ApiResponse<FullProfile>>(
    `/users/${id}`,
    data
  );

  if (!response?.data) {
    throw new Error("Update profile failed");
  }

  return response.data;
},

};
