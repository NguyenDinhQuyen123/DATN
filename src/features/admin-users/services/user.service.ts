import apiClient from '@/src/shared/lib/api-client';
import { buildQuery } from '@/src/shared/utils/build-query';

import type {
  CreateUserRequest,
  UpdateUserRequest,
  UpdateIndividualCustomerRequest,
  UpdateBusinessCustomerRequest,
  UpdateDeliveryStaffRequest,
  UpdateStaffRequest,
  GetUsersResponse,
  User,
} from '../types/user.type';

export const userService = {
  getUsers: (params?: {
    page?: number;
    pageSize?: number;
    search?: string;
    role?: string;
    customerType?: string;
  }) => {
    const query = buildQuery(params as Record<string, unknown>);
    return apiClient.get<GetUsersResponse>(`/users${query ? `?${query}` : ''}`);
  },

  createUser: (data: CreateUserRequest) =>
    apiClient.post<User>('/users', {
      ...data,
      role: String(data.role),
      customerType: String(data.customerType),
    }),

  updateUser: (id: string, data: UpdateUserRequest) =>
    apiClient.put<User>(`/users/${id}`, {
      ...data,
      ...(data.role !== undefined && { role: String(data.role) }),
    }),

  updateIndividualCustomer: (id: string, data: UpdateIndividualCustomerRequest) =>
    apiClient.put<User>(`/users/${id}/individual-customer`, data),

  updateBusinessCustomer: (id: string, data: UpdateBusinessCustomerRequest) =>
    apiClient.put<User>(`/users/${id}/business-customer`, data),

  updateDeliveryStaff: (id: string, data: UpdateDeliveryStaffRequest) =>
    apiClient.put<User>(`/users/${id}/delivery-staff`, data),

  updateStaff: (id: string, data: UpdateStaffRequest) =>
    apiClient.put<User>(`/users/${id}/staff`, data),

  deleteUser: (id: string) =>
    apiClient.delete<void>(`/users/${id}`),
};