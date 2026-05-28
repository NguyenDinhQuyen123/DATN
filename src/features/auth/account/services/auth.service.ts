import apiClient from '@/src/shared/lib/api-client';
import type {
  LogoutRequest,
  LogoutAllRequest,
  RevokeSessionRequest,
  Session,
} from '../types/auth.type';
import { ApiResponse } from '@/src/shared/types';

export const authService = {
  getSessions: () =>
    apiClient.get<ApiResponse<Session[]>>('/auth/sessions'),

  revokeSession: (sessionId: string) =>
    apiClient.post<ApiResponse<boolean>>('/auth/revoke-session', {
      sessionId,
    } as RevokeSessionRequest),

  revokeAllSessions: () =>
    apiClient.post<ApiResponse<boolean>>('/auth/revoke-all-sessions'),

  logout: (data?: LogoutRequest) =>
    apiClient.post<ApiResponse<boolean>>('/auth/logout', data ?? {}),

  logoutAll: (data?: LogoutAllRequest) =>
    apiClient.post<ApiResponse<boolean>>('/auth/logout-all', data ?? {}),
};