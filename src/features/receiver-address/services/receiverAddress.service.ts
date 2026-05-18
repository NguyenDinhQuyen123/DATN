import apiClient from '@/src/shared/lib/api-client';
import { buildQuery } from '@/src/shared/utils/build-query';

import type {
  ApiResponse,
  ReceiverAddress,
  ReceiverAddressListResponse,
  GetReceiverAddressesParams,
  CreateReceiverAddressRequest,
  UpdateReceiverAddressRequest,
} from '../types/receiverAddress.type';

export const receiverAddressService = {
  getAll: (params?: GetReceiverAddressesParams) => {
    const query = buildQuery(params as Record<string, unknown>);
    return apiClient.get<ReceiverAddressListResponse>(
      `/receiver-addresses${query ? `?${query}` : ''}`,
    );
  },

  getById: (id: string) =>
    apiClient.get<ApiResponse<ReceiverAddress>>(`/receiver-addresses/${id}`),

  create: (data: CreateReceiverAddressRequest) =>
    apiClient.post<ApiResponse<ReceiverAddress>>('/receiver-addresses', data),

  update: (id: string, data: UpdateReceiverAddressRequest) =>
    apiClient.put<ApiResponse<ReceiverAddress>>(`/receiver-addresses/${id}`, data),

  delete: (id: string) =>
    apiClient.delete<ApiResponse<boolean>>(`/receiver-addresses/${id}`),
};