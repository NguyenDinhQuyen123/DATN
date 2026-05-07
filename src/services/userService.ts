import api from "@/src/lib/api";
import {
  CreateUserRequest,
  UpdateUserRequest,
  UpdateIndividualCustomerRequest,
  UpdateBusinessCustomerRequest,
  UpdateDeliveryStaffRequest,
  GetUsersResponse,
  User,
} from "@/src/types/user";

export const getUsers = async (params?: {
  page?: number;
  pageSize?: number;
  search?: string;
  role?: string;
  customerType?: string;
}): Promise<GetUsersResponse> => {
  const cleanParams = Object.fromEntries(
    Object.entries(params || {}).filter(
      ([_, v]) => v !== undefined && v !== ""
    )
  );

  const query = new URLSearchParams(
    Object.entries(cleanParams).map(([k, v]) => [k, String(v)])
  ).toString();

  return api<GetUsersResponse>(`/users?${query}`);
};

export const createUser = async (data: CreateUserRequest): Promise<User> =>
  api<User>("/users", {
    method: "POST",
    body: JSON.stringify(data),
  });

export const updateUser = async (id: string, data: UpdateUserRequest): Promise<User> =>
  api<User>(`/users/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });

export const updateIndividualCustomer = async (
  id: string,
  data: UpdateIndividualCustomerRequest
): Promise<User> =>
  api<User>(`/users/${id}/individual-customer`, {
    method: "PUT",
    body: JSON.stringify(data),
  });

export const updateBusinessCustomer = async (
  id: string,
  data: UpdateBusinessCustomerRequest
): Promise<User> =>
  api<User>(`/users/${id}/business-customer`, {
    method: "PUT",
    body: JSON.stringify(data),
  });

export const updateStaff = async (id: string, data: UpdateUserRequest): Promise<User> =>
  api<User>(`/users/${id}/staff`, {
    method: "PUT",
    body: JSON.stringify(data),
  });

export const updateDeliveryStaff = async (
  id: string,
  data: UpdateDeliveryStaffRequest
): Promise<User> =>
  api<User>(`/users/${id}/delivery-staff`, {
    method: "PUT",
    body: JSON.stringify(data),
  });

export const deleteUser = async (id: string): Promise<void> =>
  api<void>(`/users/${id}`, {
    method: "DELETE",
  });