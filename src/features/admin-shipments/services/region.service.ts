import apiClient from '@/src/shared/lib/api-client';
import { ApiResponse } from '@/src/shared/types';
import { buildQuery } from '@/src/shared/utils/build-query';
import { ProvinceApi, WardApi } from '../types/region.type';



export const regionService = {
  getProvinces: () =>
    apiClient.get<ApiResponse<ProvinceApi>>('/regions/level1'),

  getWardsByProvince: (level1Code: string) => {
    const query = buildQuery({ level1Code });
    return apiClient.get<ApiResponse<WardApi>>(
      `/regions/level2${query ? `?${query}` : ''}`,
    );
  },
};