import api from "@/src/shared/lib/api";
import {
  CreateUserRequest,
  UpdateUserRequest,
  UpdateIndividualCustomerRequest,
  UpdateBusinessCustomerRequest,
  UpdateDeliveryStaffRequest,
  UpdateStaffRequest,
  GetUsersResponse,
  User,
} from "../types/user.type";

export const userService = {
  // GET USERS
  getUsers: async (params?: {
    page?: number;
    pageSize?: number;
    search?: string;
    role?: string;
    customerType?: string;
  }): Promise<GetUsersResponse> => {
    const cleanParams = Object.fromEntries(
      Object.entries(params || {}).filter(
        ([_, value]) => value !== undefined && value !== ""
      )
    );

    const query = new URLSearchParams(
      Object.entries(cleanParams).map(([key, value]) => [
        key,
        String(value),
      ])
    ).toString();

    return api<GetUsersResponse>(`/users?${query}`);
  },

  // CREATE USER
  createUser: (data: CreateUserRequest) =>
    api<User>("/users", {
      method: "POST",
      body: JSON.stringify({
        ...data,
        role: String(data.role),
        customerType: String(data.customerType),
      }),
    }),

  // UPDATE USER BASIC
 updateUser: (id: string, data: UpdateUserRequest) =>
  api<User>(`/users/${id}`, {
    method: "PUT",
    body: JSON.stringify({
      ...data,
      ...(data.role !== undefined && { role: String(data.role) }),
    }),
  }),

  // INDIVIDUAL CUSTOMER
  updateIndividualCustomer: (
    id: string,
    data: UpdateIndividualCustomerRequest
  ) =>
    api<User>(`/users/${id}/individual-customer`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  // BUSINESS CUSTOMER
  updateBusinessCustomer: (
    id: string,
    data: UpdateBusinessCustomerRequest
  ) =>
    api<User>(`/users/${id}/business-customer`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  // DELIVERY STAFF
  updateDeliveryStaff: (
    id: string,
    data: UpdateDeliveryStaffRequest
  ) =>
    api<User>(`/users/${id}/delivery-staff`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  // STAFF
  updateStaff: (id: string, data: UpdateStaffRequest) =>
    api<User>(`/users/${id}/staff`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  // DELETE USER
  deleteUser: (id: string) =>
    api<void>(`/users/${id}`, {
      method: "DELETE",
    }),
};