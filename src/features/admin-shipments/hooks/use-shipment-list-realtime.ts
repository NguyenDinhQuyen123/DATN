'use client';

// ============================================================================
// useShipmentListRealtime — hook for real-time shipment list updates
//
// Cache invalidation is handled by use-shipment-events.ts.
// This hook only calls the user's onEvent callback.
// ============================================================================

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
 * Hook that fires the onEvent callback whenever any shipment SignalR event arrives.
 * Cache invalidation is handled internally by the underlying use-shipment-events hooks.
 */
export function useShipmentListRealtime(onEvent: () => void) {
  useShipmentCreated(() => {
    onEvent();
  });

  useShipmentAssigned(() => {
    onEvent();
  });

  useShipmentUnassigned(() => {
    onEvent();
  });

  useShipmentStatusUpdated(() => {
    onEvent();
  });

  useShipmentDelivered(() => {
    onEvent();
  });

  useShipmentDeliveryFailed(() => {
    onEvent();
  });

  useShipmentCancelled(() => {
    onEvent();
  });

  useRouteArrived(() => {
    onEvent();
  });

  useRouteDeparted(() => {
    onEvent();
  });

  useReturnInitiated(() => {
    onEvent();
  });
}
