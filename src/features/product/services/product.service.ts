import apiClient from '@/src/shared/lib/api-client';
import { buildQuery } from '@/src/shared/utils/build-query';

import type {
  Product,
  GetProductsParams,
  CreateProductRequest,
  UpdateProductRequest,
} from '../types/product.type';
import { ApiResponse } from '@/src/shared/types/api.types';
import { PaginatedResponse } from '../../receiver-address/types/receiverAddress.type';

export const productService = {
  getAll: async (
    params?: GetProductsParams
  ): Promise<
    PaginatedResponse<Product>
  > => {
    const query = buildQuery(
      params as Record<string, unknown>
    );

    const res =
      await apiClient.get<
        PaginatedResponse<Product>
      >(
        `/products${
          query ? `?${query}` : ''
        }`
      );

    return res;
  },
  
  getById: (id: string) =>
    apiClient.get<ApiResponse<Product>>(`/products/${id}`),

  create: (data: CreateProductRequest) =>
    apiClient.post<ApiResponse<Product>>('/products', data),

  update: (id: string, data: UpdateProductRequest) =>
    apiClient.put<ApiResponse<Product>>(`/products/${id}`, data),

  delete: (id: string) =>
    apiClient.delete<ApiResponse<boolean>>(`/products/${id}`),
};
