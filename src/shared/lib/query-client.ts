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
          // Don't retry on auth or client errors
          if (ApiError.isApiError(error)) {
            if (error.isUnauthorized || error.isForbidden) return false;
            if (error.isClientError) return false;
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
