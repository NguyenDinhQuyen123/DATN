// ============================================================================
// Client-side API Client — Axios Singleton
//
// Calls the backend directly. Token management via interceptors:
// - Request interceptor: attaches Bearer token from AuthTokenStore
// - Response interceptor: on 401, refreshes token and retries once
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

// ── Token Store (in-memory, shared across modules) ──────────────────────

interface TokenPair {
  accessToken: string;
  refreshToken: string;
}

/** In-memory token store — never persisted to localStorage/sessionStorage. */
export const AuthTokenStore = {
  _tokens: null as TokenPair | null,

  get accessToken(): string | null {
    return this._tokens?.accessToken ?? null;
  },

  get refreshToken(): string | null {
    return this._tokens?.refreshToken ?? null;
  },

  setTokens(tokens: TokenPair): void {
    this._tokens = tokens;
  },

  clear(): void {
    this._tokens = null;
  },

  get isAuthenticated(): boolean {
    return this._tokens?.accessToken != null;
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
      console.log('',AuthTokenStore)
      console.log('Attaching token to request:', token);
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => Promise.reject(error),
  );

  // ── Response Unwrap Interceptor ─────────────────────────────────────
  // Axios wraps response in { data, status, headers, ... }.
  // We only want the response body, so all services get plain data.

  client.interceptors.response.use(
    (response) => response.data,
    undefined, // error handled by the next interceptor
  );

  // ── Response Interceptor (auto refresh on 401) ──────────────────────

  let isRefreshing = false;
  let refreshSubscribers: ((token: string) => void)[] = [];

  function onRefreshed(token: string): void {
    refreshSubscribers.forEach((cb) => cb(token));
    refreshSubscribers = [];
  }

  function addRefreshSubscriber(cb: (token: string) => void): void {
    refreshSubscribers.push(cb);
  }

  client.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
      const originalRequest = error.config as InternalAxiosRequestConfig & {
        _retry?: boolean;
      };

      // Only retry on 401 and if we have a refresh token
      if (
        error.response?.status !== 401 ||
        originalRequest._retry ||
        !AuthTokenStore.refreshToken
      ) {
        return Promise.reject(toApiError(error));
      }

      if (isRefreshing) {
        // Another request is already refreshing — wait for it
        return new Promise((resolve) => {
          addRefreshSubscriber((newToken: string) => {
            if (originalRequest.headers) {
              originalRequest.headers.Authorization = `Bearer ${newToken}`;
            }
            resolve(client(originalRequest));
          });
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        // Call refresh endpoint directly (bypass interceptors)
        const res = await axios.post(
          `${env.API_BASE_URL}/auth/refresh-token`,
          { refreshToken: AuthTokenStore.refreshToken },
          { headers: { 'Content-Type': 'application/json' } },
        );

        const { accessToken, refreshToken } = res.data;
        AuthTokenStore.setTokens({ accessToken, refreshToken });

        // Notify all waiting requests
        onRefreshed(accessToken);

        // Retry original request
        if (originalRequest.headers) {
          originalRequest.headers.Authorization = `Bearer ${accessToken}`;
        }
        return client(originalRequest);
      } catch {
        // Refresh failed — clear tokens, redirect to login
        AuthTokenStore.clear();
        if (typeof window !== 'undefined') {
          window.location.href = '/login';
        }
        return Promise.reject(toApiError(error));
      } finally {
        isRefreshing = false;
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
