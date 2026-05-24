// ============================================================================
// React Query — centralized QueryClient configuration.
// ============================================================================

import { QueryClient } from '@tanstack/react-query';

import { ApiError } from '@/src/shared/lib/api-error';

/**
 * Create a configured QueryClient instance.
 *
 * Called inside a `useState` initializer to ensure one client per React tree
 * (prevents SSR/hydration mismatches).
 */
export function createQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000,           // 1 minute
        gcTime: 5 * 60 * 1000,          // 5 minutes (garbage collection)
        retry: (failureCount, error) => {
          // Auth errors (401/403) are handled by the apiClient interceptor
          // (token refresh). Don't let React Query retry them.
          if (error instanceof ApiError) {
            if (error.status === 401 || error.status === 403) return false;
            if (error.status >= 400 && error.status < 500) return false;
          }
          return failureCount < 2;
        },
        refetchOnWindowFocus: false,
      },
      mutations: {
        retry: 0,
      },
    },
  });
}
