// ============================================================================
// Axios API Client — Cookie-based auth (FIXED)
// ============================================================================

import type {
  AxiosError,
  AxiosInstance,
  AxiosRequestConfig,
  InternalAxiosRequestConfig,
} from 'axios';

import axios from 'axios';

import { env } from '@/src/shared/config/env';
import { ApiError } from '@/src/shared/lib/api-error';

// ─────────────────────────────────────────────────────────────
// Extend Axios
// ─────────────────────────────────────────────────────────────

interface ApiClient extends AxiosInstance {
  get<T = unknown, R = T>(url: string, config?: AxiosRequestConfig): Promise<R>;
  post<T = unknown, R = T>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig,
  ): Promise<R>;
  put<T = unknown, R = T>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig,
  ): Promise<R>;
  delete<T = unknown, R = T>(url: string, config?: AxiosRequestConfig): Promise<R>;
  patch<T = unknown, R = T>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig,
  ): Promise<R>;
}

// ─────────────────────────────────────────────────────────────
// Cookie helpers
// ─────────────────────────────────────────────────────────────

function getCookie(name: string): string | null {
  if (typeof document === 'undefined') return null;

  const match = document.cookie.match(new RegExp(`(^| )${name}=([^;]+)`));
  return match?.[2] ?? null;
}

function setCookie(name: string, value: string, days = 7): void {
  if (typeof document === 'undefined') return;

  document.cookie = `${name}=${value}; path=/; max-age=${
    days * 24 * 60 * 60
  }; SameSite=Lax`;
}

function removeCookie(name: string): void {
  if (typeof document === 'undefined') return;

  document.cookie = `${name}=; path=/; max-age=0`;
}

// ─────────────────────────────────────────────────────────────
// API CLIENT
// ─────────────────────────────────────────────────────────────

function createApiClient(): ApiClient {
  const client = axios.create({
    baseURL: env.API_BASE_URL,
    timeout: env.REQUEST_TIMEOUT_MS,
    headers: {
      'Content-Type': 'application/json',
    },
  }) as ApiClient;

  // ─────────────────────────────────────────────
  // REQUEST: attach token
  // ─────────────────────────────────────────────
  client.interceptors.request.use((config: InternalAxiosRequestConfig) => {
    const token = getCookie('access_token');

    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  });

  // ─────────────────────────────────────────────
  // REFRESH CONTROL
  // ─────────────────────────────────────────────
  let isRefreshing = false;

  let refreshSubscribers: Array<{
    resolve: (token: string) => void;
    reject: (error: unknown) => void;
  }> = [];

  function onRefreshed(token: string) {
    refreshSubscribers.forEach((cb) => cb.resolve(token));
    refreshSubscribers = [];
  }

  function addSubscriber(
    resolve: (token: string) => void,
    reject: (error: unknown) => void,
  ) {
    refreshSubscribers.push({ resolve, reject });
  }

  // ─────────────────────────────────────────────
  // RESPONSE INTERCEPTOR
  // ─────────────────────────────────────────────
  client.interceptors.response.use(
    // IMPORTANT: unwrap data ONCE only
    (response) => response.data,

    async (error: AxiosError) => {
      const originalRequest =
        error.config as InternalAxiosRequestConfig & { _retry?: boolean };

      if (error.response?.status !== 401 || originalRequest._retry) {
        return Promise.reject(toApiError(error));
      }

      originalRequest._retry = true;

      const refreshToken = getCookie('refresh_token');

      if (!refreshToken) {
        logoutClient();
        return Promise.reject(toApiError(error));
      }

      // If already refreshing → queue request
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          addSubscriber(
            (token: string) => {
              if (originalRequest.headers) {
                originalRequest.headers.Authorization = `Bearer ${token}`;
              }
              resolve(client(originalRequest));
            },
            reject,
          );
        });
      }

      isRefreshing = true;

      try {
        const res = await axios.post<{
          accessToken: string;
          refreshToken: string;
        }>(`${env.API_BASE_URL}/auth/refresh-token`, {
          refreshToken,
        });

        const { accessToken, refreshToken: newRefreshToken } = res.data;

        setCookie('access_token', accessToken);
        setCookie('refresh_token', newRefreshToken);

        onRefreshed(accessToken);

        if (originalRequest.headers) {
          originalRequest.headers.Authorization = `Bearer ${accessToken}`;
        }

        return client(originalRequest);
      } catch (refreshError) {
        refreshSubscribers.forEach((cb) =>
          cb.reject(toApiError(refreshError as AxiosError)),
        );

        refreshSubscribers = [];
        logoutClient();

        return Promise.reject(toApiError(refreshError as AxiosError));
      } finally {
        isRefreshing = false;
      }
    },
  );

  return client;
}

// ─────────────────────────────────────────────────────────────
// LOGOUT
// ─────────────────────────────────────────────────────────────

function logoutClient(): void {
  removeCookie('access_token');
  removeCookie('refresh_token');
  removeCookie('is_authenticated');
  removeCookie('user_role');

  localStorage.clear();
  sessionStorage.clear();
}

// ─────────────────────────────────────────────────────────────
// ERROR HANDLER
// ─────────────────────────────────────────────────────────────

function toApiError(error: AxiosError): ApiError {
  if (error.response) {
    const data = error.response.data as Record<string, unknown> | undefined;

    const message =
      (data?.message as string) ??
      (data?.error as string) ??
      `HTTP ${error.response.status}`;

    return new ApiError(message, error.response.status, data);
  }

  if (error.code === 'ECONNABORTED') {
    return new ApiError('Request timeout', 408);
  }

  return new ApiError('Unable to connect server', 0);
}

// ─────────────────────────────────────────────────────────────

const apiClient = createApiClient();

export default apiClient;