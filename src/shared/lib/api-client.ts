// ============================================================================
// Axios API Client — Cookie-based auth (no AuthTokenStore)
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

// ─────────────────────────────────────────────────────────────────────────────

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

  // ─────────────────────────────────────────────────────────────────────────
  // REQUEST: attach access token from cookie
  // ─────────────────────────────────────────────────────────────────────────

  client.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
      const token = getCookie('access_token');

      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }

      return config;
    },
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
    AuthTokenStore.clear();

    // Clear cookies
    if (typeof document !== 'undefined') {
      document.cookie = 'access_token=; path=/; max-age=0';
      document.cookie = 'refresh_token=; path=/; max-age=0';
      document.cookie = 'is_authenticated=; path=/; max-age=0';
      document.cookie = 'ui_role=; path=/; max-age=0';
    }

    if (typeof window !== 'undefined' && window.location.pathname !== '/login') {
      window.location.href = '/login';
    }
  }

  client.interceptors.response.use(
    (response) => response.data,

    async (error: AxiosError) => {
      const originalRequest =
        error.config as InternalAxiosRequestConfig & {
          _retry?: boolean;
        };

     if (
  error.response?.status !== 401 ||
  originalRequest._retry
) {
  return Promise.reject(toApiError(error));
} {
        return Promise.reject(toApiError(error));
      }

      const refreshToken = getCookie('refresh_token');

      if (!refreshToken) {
        logoutClient();
        return Promise.reject(toApiError(error));
      }

      // nếu đang refresh thì queue lại request
      if (isRefreshing) {
        return subscribeToRefresh(originalRequest);
      }

      // Start the refresh process
      isRefreshing = true;

      let refreshSucceeded = false;

      try {
        const refreshToken = AuthTokenStore.refreshToken!;

        // Call refresh endpoint — backend validates refresh token
        const res = await axios.post<{ accessToken: string; refreshToken: string }>(
          `${env.API_BASE_URL}/auth/refresh-token`,
          { refreshToken },
        );

        const { accessToken, refreshToken: newRefreshToken } = res.data;
        AuthTokenStore.setTokens({ accessToken, refreshToken: newRefreshToken });

        // Update cookies so proxy middleware can see the new tokens
        if (typeof document !== 'undefined') {
          document.cookie = `access_token=${accessToken}; path=/; max-age=${7 * 24 * 60 * 60}; SameSite=Lax`;
          document.cookie = `refresh_token=${newRefreshToken}; path=/; max-age=${7 * 24 * 60 * 60}; SameSite=Lax`;
        }

        // Notify all queued requests
        refreshSucceeded = true;
        refreshSubscribers.forEach(({ resolve }) => resolve(accessToken));
        refreshSubscribers = [];

        if (originalRequest.headers) {
          originalRequest.headers.Authorization =
            `Bearer ${accessToken}`;
        }

        return client(originalRequest);
      } catch (refreshError) {
        // Refresh failed — notify queued subscribers and redirect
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

// ─────────────────────────────────────────────────────────────────────────────
// LOGOUT
// ─────────────────────────────────────────────────────────────────────────────

function logoutClient(): void {
  removeCookie('access_token');
  removeCookie('refresh_token');
  removeCookie('is_authenticated');
  removeCookie('user_role');

  localStorage.clear();
  sessionStorage.clear();

 
}

// ─────────────────────────────────────────────────────────────────────────────
// ERROR HANDLER (NO any)
// ─────────────────────────────────────────────────────────────────────────────

function toApiError(error: AxiosError): ApiError {
  if (error.response) {
    const data = error.response.data as
      | Record<string, unknown>
      | undefined;

    const message =
      (data?.message as string) ??
      (data?.error as string) ??
      `HTTP ${error.response.status}`;

    return new ApiError(
      message,
      error.response.status,
      data,
    );
  }

  if (error.code === 'ECONNABORTED') {
    return new ApiError('Request timeout', 408);
  }

  return new ApiError(
    'Unable to connect server',
    0,
  );
}

// ─────────────────────────────────────────────────────────────────────────────

const apiClient = createApiClient();

export default apiClient;