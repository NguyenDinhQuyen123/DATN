import apiClient from '@/src/shared/lib/api-client';
import { buildQuery } from '@/src/shared/utils/build-query';

import type {
  ApiResponse,
  Product,
  ProductListData,
  GetProductsParams,
  CreateProductRequest,
  UpdateProductRequest,
} from '../types/product.type';

export const productService = {
  getAll: (params?: GetProductsParams) => {
    const query = buildQuery(params as Record<string, unknown>);
    return apiClient.get<ProductListData>(
      `/products${query ? `?${query}` : ''}`,
    );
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