import api from "@/src/shared/lib/api";
import {
  RegisterRequest,
  LoginResponse,
  ApiResponse,
} from "../types/auth.type";

export const authService = {
  loginByEmail: (email: string, password: string) =>
    api<ApiResponse<LoginResponse>>("/v1/auth/login-by-email", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),

  loginByPhone: (phone: string, password: string) =>
    api<ApiResponse<LoginResponse>>("/v1/auth/login-by-phone", {
      method: "POST",
      body: JSON.stringify({ phone, password }),
    }),

  loginByCustomerCode: (customerCode: string, password: string) =>
    api<ApiResponse<LoginResponse>>("/v1/auth/login-by-customer-code", {
      method: "POST",
      body: JSON.stringify({ customerCode, password }),
    }),

  register: (data: RegisterRequest) =>
    api<ApiResponse<LoginResponse>>("/v1/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    }),


  logout: (refreshToken: string) =>
    api<void>("/v1/auth/logout", {
      method: "POST",
      body: JSON.stringify({ refreshToken }),
    }),
};