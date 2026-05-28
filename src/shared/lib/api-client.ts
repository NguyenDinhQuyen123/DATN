// ============================================================================
// Client-side API Client — Axios Singleton
//
// Token flow (cross-origin: localhost → api.astrov3.app):
//   - Login response body: { accessToken, refreshToken }
//   - accessToken + refreshToken: stored in localStorage (survives page refresh)
//   - Request interceptor: reads from localStorage, attaches Bearer token
//   - Response interceptor: on 401, calls /auth/refresh-token (retry once)
//     If refresh succeeds → retry original request
//     If refresh fails → redirect to /login
//   - React Query retry is disabled for auth errors (handled here)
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

interface ApiClient extends AxiosInstance {
  get<T = unknown, R = T>(
    url: string,
    config?: AxiosRequestConfig,
  ): Promise<R>;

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

  delete<T = unknown, R = T>(
    url: string,
    config?: AxiosRequestConfig,
  ): Promise<R>;

  patch<T = unknown, R = T>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig,
  ): Promise<R>;
}

// ── Token Storage (localStorage — survives page refresh) ──────────────────

const LS_KEYS = {
  ACCESS_TOKEN: 'wms_access_token',
  REFRESH_TOKEN: 'wms_refresh_token',
} as const;

export const AuthTokenStore = {
  get accessToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(LS_KEYS.ACCESS_TOKEN);
  },

  get refreshToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(LS_KEYS.REFRESH_TOKEN);
  },

  setTokens(tokens: { accessToken: string; refreshToken: string }): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(LS_KEYS.ACCESS_TOKEN, tokens.accessToken);
    localStorage.setItem(LS_KEYS.REFRESH_TOKEN, tokens.refreshToken);
  },

  clear(): void {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(LS_KEYS.ACCESS_TOKEN);
    localStorage.removeItem(LS_KEYS.REFRESH_TOKEN);
  },

  clearAll(): void {
    if (typeof window === 'undefined') return;

    // Clear localStorage
    this.clear();

    // Clear all auth cookies
    document.cookie = 'access_token=; path=/; max-age=0';
    document.cookie = 'refresh_token=; path=/; max-age=0';
    document.cookie = 'is_authenticated=; path=/; max-age=0';
    document.cookie = 'ui_role=; path=/; max-age=0';
  },

  get isAuthenticated(): boolean {
    return this.accessToken != null;
  },
};

// ── Axios Instance ──────────────────────────────────────────────────────

function createApiClient(): ApiClient {
  const client = axios.create({
    baseURL: env.API_BASE_URL,
    timeout: env.REQUEST_TIMEOUT_MS,
    headers: {
      'Content-Type': 'application/json',
    },
  }) as ApiClient;

  // ── Request Interceptor ─────────────────────────────────────────────

  client.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
      const token = AuthTokenStore.accessToken;
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => Promise.reject(error),
  );

  // ── Response Unwrap Interceptor ─────────────────────────────────────

  client.interceptors.response.use(
    (response) => response.data,
    undefined,
  );

  // ── Response Interceptor (auto refresh on 401) ──────────────────────
  //
  // Flow:
  //   1. Request fails with 401
  //   2. If already retried → reject (let caller handle)
  //   3. If refresh token missing → redirect to /login (no recovery)
  //   4. If another refresh is in-flight → queue this request
  //   5. Refresh token → get new tokens → update localStorage
  //   6. Retry original request with new token
  //   7. If refresh fails → clear tokens → redirect to /login

  let isRefreshing = false;
  let refreshSubscribers: Array<{
    resolve: (token: string) => void;
    reject: (error: unknown) => void;
    config: InternalAxiosRequestConfig;
  }> = [];

  function subscribeToRefresh(
    config: InternalAxiosRequestConfig,
  ): Promise<unknown> {
    return new Promise((resolve, reject) => {
      refreshSubscribers.push({
        resolve: (token: string) => {
          if (config.headers) {
            config.headers.Authorization = `Bearer ${token}`;
          }
          resolve(client(config));
        },
        reject: (error: unknown) => {
          reject(error);
        },
        config,
      });
    });
  }

  function redirectToLogin(): void {
    AuthTokenStore.clearAll();

    if (typeof window !== 'undefined' && window.location.pathname !== '/login') {
      window.location.href = '/login';
    }
  }

  client.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
      const originalRequest = error.config as InternalAxiosRequestConfig & {
        _retry?: boolean;
      };

      // Only handle 401 errors with a valid config
      if (
        !originalRequest ||
        error.response?.status !== 401 ||
        originalRequest._retry
      ) {
        return Promise.reject(toApiError(error));
      }

      // Mark as retried so we don't re-enter this handler
      originalRequest._retry = true;

      // If we have no refresh token, there's nothing to recover with
      if (!AuthTokenStore.refreshToken) {
        redirectToLogin();
        return Promise.reject(toApiError(error));
      }

      // If a refresh is already in flight, queue this request
      if (isRefreshing) {
        return subscribeToRefresh(originalRequest);
      }

      // Start the refresh process
      isRefreshing = true;

      let refreshSucceeded = false;

      try {
        const refreshToken = AuthTokenStore.refreshToken!;

        // Use a fresh axios instance (bypass interceptors) to avoid
        // triggering the 401 handler recursively on refresh-token 401.
        const res = await axios.post<{ data: { accessToken: string; refreshToken: string } }>(
          `${env.API_BASE_URL}/auth/refresh-token`,
          { refreshToken },
          { headers: { 'Content-Type': 'application/json' } },
        );

        // Backend wraps response in ApiResponse<T>: res.data = ApiResponse<TokenDto>
        // → actual tokens live at res.data.data
        const { accessToken, refreshToken: newRefreshToken } = res.data.data;

        // 1. Persist new tokens to localStorage (client-side state)
        AuthTokenStore.setTokens({ accessToken, refreshToken: newRefreshToken });

        // 2. Sync cookies so proxy.ts route guard can read them on next SSR navigation
        if (typeof document !== 'undefined') {
          document.cookie = `access_token=${accessToken}; path=/; max-age=${7 * 24 * 60 * 60}; SameSite=Lax`;
          document.cookie = `refresh_token=${newRefreshToken}; path=/; max-age=${7 * 24 * 60 * 60}; SameSite=Lax`;
          document.cookie = 'is_authenticated=true; path=/; max-age=604800; SameSite=Lax';
        }

        // 3. Mark success and notify queued requests
        refreshSucceeded = true;
        refreshSubscribers.forEach(({ resolve }) => resolve(accessToken));
        refreshSubscribers = [];

        // 4. Retry original request with new token
        if (originalRequest.headers) {
          originalRequest.headers.Authorization = `Bearer ${accessToken}`;
        }
        return client(originalRequest);
      } catch (refreshError) {
        refreshSubscribers.forEach(({ reject }) => reject(toApiError(refreshError as AxiosError)));
        refreshSubscribers = [];
        redirectToLogin();
        return Promise.reject(toApiError(refreshError as AxiosError));
      } finally {
        isRefreshing = false;
        if (refreshSucceeded) {
          originalRequest._retry = false;
        }
      }
    },
  );

  return client;
}

// ── Error Helper ────────────────────────────────────────────────────────

function toApiError(error: AxiosError): ApiError {
  if (error.response) {
    const data = error.response.data as Record<string, unknown> | null;
    const message =
      (data?.message as string) ??
      (data?.error as string) ??
      `HTTP ${error.response.status}`;
    return new ApiError(message, error.response.status, data);
  }

  if (error.code === 'ECONNABORTED') {
    return new ApiError('Request timeout, please try again', 408);
  }

  return new ApiError('Unable to connect to server', 0);
}

// ── Singleton Export ────────────────────────────────────────────────────

const apiClient = createApiClient();
export default apiClient;
