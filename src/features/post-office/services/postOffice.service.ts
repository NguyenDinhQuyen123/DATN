import apiClient from '@/src/shared/lib/api-client';
import { buildQuery } from '@/src/shared/utils/build-query';

import type {
  ApiResponse,
  CreatePostOfficeRequest,
  GetNearbyPostOfficesParams,
  GetPostOfficesParams,
  PostOffice,
  PostOfficeListResponse,
  UpdatePostOfficeRequest,
} from '@/src/features/post-office/types/postOffice.type';

export const postOfficeService = {
  getAll: (params?: GetPostOfficesParams) => {
    const query = buildQuery(params as Record<string, unknown>);
    return apiClient.get<PostOfficeListResponse>(
      `/post-offices${query ? `?${query}` : ''}`,
    );
  },

  getById: async (id: string): Promise<PostOffice> => {
    const res = await apiClient.get<ApiResponse<PostOffice>>(
      `/post-offices/${id}`,
    );
    if (!res.success) {
      throw new Error(res.error ?? 'Failed to get post office');
    }
    return res.data;
  },

  getNearby: (params: GetNearbyPostOfficesParams) => {
    const query = buildQuery(params as unknown as Record<string, unknown>);
    return apiClient.get<PostOfficeListResponse>(
      `/post-offices/nearby${query ? `?${query}` : ''}`,
    );
  },

  create: async (data: CreatePostOfficeRequest): Promise<PostOffice> => {
    const res = await apiClient.post<ApiResponse<PostOffice>>(
      '/post-offices',
      data,
    );
    if (!res.success) {
      throw new Error(res.error ?? 'Failed to create post office');
    }
    return res.data;
  },

  update: async (
    id: string,
    data: UpdatePostOfficeRequest,
  ): Promise<PostOffice> => {
    const res = await apiClient.put<ApiResponse<PostOffice>>(
      `/post-offices/${id}`,
      data,
    );
    if (!res.success) {
      throw new Error(res.error ?? 'Failed to update post office');
    }
    return res.data;
  },

  delete: async (id: string): Promise<boolean> => {
    const res = await apiClient.delete<ApiResponse<boolean>>(
      `/post-offices/${id}`,
    );
    if (!res.success) {
      throw new Error(res.error ?? 'Failed to delete post office');
    }
    return res.data;
  },
};