import api from "@/src/shared/lib/api";
import {
  ApiResponse,
  LogoutRequest,
  LogoutAllRequest,
  RevokeSessionRequest,
  Session,
} from "../types/auth.type";

export const authService = {

 

  getSessions: () =>
    api<ApiResponse<Session[]>>("/v1/auth/sessions", {
      method: "GET",
    }),

  revokeSession: (sessionId: string) =>
    api<ApiResponse<boolean>>("/v1/auth/revoke-session", {
      method: "POST",
      body: JSON.stringify({ sessionId } as RevokeSessionRequest),
    }),

  revokeAllSessions: () =>
    api<ApiResponse<boolean>>("/v1/auth/revoke-all-sessions", {
      method: "POST",
    }),

  logout: (data?: LogoutRequest) =>
    api<ApiResponse<boolean>>("/v1/auth/logout", {
      method: "POST",
      body: JSON.stringify(data ?? {}),
    }),

  logoutAll: (data?: LogoutAllRequest) =>
    api<ApiResponse<boolean>>("/v1/auth/logout-all", {
      method: "POST",
      body: JSON.stringify(data ?? {}),
    }),
};