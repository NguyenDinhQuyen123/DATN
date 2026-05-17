'use client';

// ============================================================================
// QueryProvider — wraps children with React Query's QueryClientProvider.
// ============================================================================

import { useState } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';

import { createQueryClient } from '@/src/shared/lib/query-client';

export function QueryProvider({ children }: { children: React.ReactNode }) {
  // useState ensures the client is created once per component lifecycle
  // and survives re-renders without creating a new instance.
  const [queryClient] = useState(createQueryClient);

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}
