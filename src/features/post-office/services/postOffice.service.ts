import apiClient from '@/src/shared/lib/api-client';
import { buildQuery } from '@/src/shared/utils/build-query';

import type { ApiResponse, PaginatedResponse} from '@/src/shared/types/api.types';

import type {
  PostOffice,
  GetPostOfficesParams,
  GetNearbyPostOfficesParams,
  CreatePostOfficeRequest,
  UpdatePostOfficeRequest,
} from '@/src/features/post-office/types/postOffice.type';

export const postOfficeService = {
  getAll: async (
    params?: GetPostOfficesParams,
  ): Promise<ApiResponse<PostOffice[]>> => {
    const query = buildQuery(params as Record<string, unknown>);

    return apiClient.get<ApiResponse<PostOffice[]>>(
      `/post-offices${query ? `?${query}` : ''}`,
    );
  },

  getById: (id: string) =>
    apiClient.get<ApiResponse<PostOffice>>(
      `/post-offices/${id}`,
    ),

  getNearby: (
    params: GetNearbyPostOfficesParams,
  ) => {
    const query = buildQuery(
      params as unknown as Record<string, unknown>,
    );

    return apiClient.get<ApiResponse<PostOffice[]>>(
      `/post-offices/nearby${query ? `?${query}` : ''}`,
    );
  },

  create: (data: CreatePostOfficeRequest) =>
    apiClient.post<ApiResponse<PostOffice>>(
      '/post-offices',
      data,
    ),

  update: (id: string, data: UpdatePostOfficeRequest) =>
    apiClient.put<ApiResponse<PostOffice>>(
      `/post-offices/${id}`,
      data,
    ),

  delete: (id: string) =>
    apiClient.delete<ApiResponse<boolean>>(
      `/post-offices/${id}`,
    ),
};