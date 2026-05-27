'use client';

// ============================================================================
// useShipmentListRealtime — hook for real-time shipment list updates
// ============================================================================

import { useQueryClient } from '@tanstack/react-query';
import {
  useShipmentCreated,
  useShipmentAssigned,
  useShipmentUnassigned,
  useShipmentStatusUpdated,
  useShipmentDelivered,
  useShipmentDeliveryFailed,
  useShipmentCancelled,
  useRouteArrived,
  useRouteDeparted,
  useReturnInitiated,
} from '@/src/shared/hooks/use-shipment-events';

/**
 * Hook that automatically updates shipment list queries when SignalR events arrive.
 * Listens to ALL shipment events and invalidates the specified query key.
 *
 * @example
 * ```tsx
 * function ShipmentListPage() {
 *   const { data: shipments } = useQuery({
 *     queryKey: ['shipments', filters],
 *     queryFn: () => fetchShipments(filters),
 *   });
 *
 *   // Automatically refetch when shipments change
 *   useShipmentListRealtime(['shipments', filters]);
 *
 *   return <ShipmentTable data={shipments} />;
 * }
 * ```
 */
export function useShipmentListRealtime(queryKey: unknown[]) {
  const queryClient = useQueryClient();

  const invalidateQueries = () => {
    queryClient.invalidateQueries({ queryKey });
  };

  useShipmentCreated(() => {
    invalidateQueries();
  });

  useShipmentAssigned(() => {
    invalidateQueries();
  });

  useShipmentUnassigned(() => {
    invalidateQueries();
  });

  useShipmentStatusUpdated(() => {
    invalidateQueries();
  });

  useShipmentDelivered(() => {
    invalidateQueries();
  });

  useShipmentDeliveryFailed(() => {
    invalidateQueries();
  });

  useShipmentCancelled(() => {
    invalidateQueries();
  });

  useRouteArrived(() => {
    invalidateQueries();
  });

  useRouteDeparted(() => {
    invalidateQueries();
  });

  useReturnInitiated(() => {
    invalidateQueries();
  });
}
