import api from "@/src/shared/lib/api";
import {  LoginResponse, LoginWithFirebaseRequest, VerifyPhoneOtpRequest } from "../types/login.type";
import {  ApiResponse } from "../../auth-account/types/auth.type";

export const authLoginService = {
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
    api<ApiResponse<LoginResponse>>(
      "/v1/auth/login-by-customer-code",
      {
        method: "POST",
        body: JSON.stringify({ customerCode, password }),
      }
    ),
    loginWithFirebase: (data: LoginWithFirebaseRequest ) =>
    api<ApiResponse<LoginResponse>>("/v2/auth/login-firebase", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  verifyPhoneOtp: (data: VerifyPhoneOtpRequest) =>
    api<ApiResponse<LoginResponse>>("/v2/auth/verify-phone-otp", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};