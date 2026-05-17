import api from "@/src/shared/lib/api";
import {RegisterRequest} from "../types/register.type";
import { LoginResponse } from "../../auth_login/types/login.type";
import { ApiResponse } from "../../auth-account/types/auth.type";

export const authRegisterService = {
  register: (data: RegisterRequest) =>
    api<ApiResponse<LoginResponse>>("/v1/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  
};