import apiClient from '@/src/shared/lib/api-client';
import { buildQuery } from '@/src/shared/utils/build-query';
import { CreateProductTypeRequest, GetProductTypesParams, ProductType, ProductTypeListData, UpdateProductTypeRequest } from '../types/productType.type';
import { ApiResponse } from '@/src/shared/types';



export const productTypeService = {
  getAll: (params?: GetProductTypesParams) => {
    const query = buildQuery(params as Record<string, unknown>);
    return apiClient.get<ApiResponse<ProductTypeListData>>(
      `/product-types${query ? `?${query}` : ''}`,
    );
  },

  getById: async (id: string) => {
    const res = await apiClient.get<ApiResponse<ProductType>>(
      `/product-types/${id}`,
    );
    return res;
  },

  create: async (data: CreateProductTypeRequest) => {
    const res = await apiClient.post<ApiResponse<ProductType>>(
      '/product-types',
      data,
    );
    return res;
  },

  update: async (id: string, data: UpdateProductTypeRequest) => {
    const res = await apiClient.put<ApiResponse<ProductType>>(
      `/product-types/${id}`,
      data,
    );
    return res;
  },

  delete: async (id: string) => {
    const res = await apiClient.delete<ApiResponse<boolean>>(
      `/product-types/${id}`,
    );
    return res;
  },
};