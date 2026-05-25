import apiClient from '@/src/shared/lib/api-client';
import { buildQuery } from '@/src/shared/utils/build-query';

import type {
  ProvinceApi,
  WardApi,
  RegionResponse,
} from '../types/region.type';

export const regionService = {
  getProvinces: () =>
    apiClient.get<RegionResponse<ProvinceApi>>('/regions/level1'),

  getWardsByProvince: (level1Code: string) => {
    const query = buildQuery({ level1Code });
    return apiClient.get<RegionResponse<WardApi>>(
      `/regions/level2${query ? `?${query}` : ''}`,
    );
  },
};