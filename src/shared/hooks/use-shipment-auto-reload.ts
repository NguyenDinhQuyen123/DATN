'use client';

// ============================================================================
// useShipmentAutoReload — callback-only hook for shipment SignalR events
//
// All cache invalidation is now handled by use-shipment-events.ts hooks.
// This hook only invokes the optional onEvent callback when events fire.
//
// Use this hook on pages that need custom side-effects on events.
// Use ShipmentRealtimeUpdates for toast notifications.
// Use both together when you need toasts AND custom callbacks (they won't double-invalidate).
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
} from './use-shipment-events';

/**
 * Props for useShipmentAutoReload
 */
interface UseShipmentAutoReloadOptions {
  /** Callback when any event fires */
  onEvent?: (eventName: string, shipmentId: string) => void;
}

/**
 * Fires the optional onEvent callback whenever any shipment SignalR event arrives.
 * Cache invalidation is handled internally by the underlying use-shipment-events hooks.
 */
export function useShipmentAutoReload(options: UseShipmentAutoReloadOptions = {}) {
  const { onEvent } = options;

  useShipmentCreated((payload) => {
    onEvent?.('ShipmentCreated', payload.shipmentId);
  });

  useShipmentAssigned((payload) => {
    onEvent?.('ShipmentAssigned', payload.shipmentId);
  });

  useShipmentUnassigned((payload) => {
    onEvent?.('ShipmentUnassigned', payload.shipmentId);
  });

  useShipmentStatusUpdated((payload) => {
    onEvent?.('ShipmentStatusUpdated', payload.shipmentId);
  });

  useShipmentDelivered((payload) => {
    onEvent?.('ShipmentDelivered', payload.shipmentId);
  });

  useShipmentDeliveryFailed((payload) => {
    onEvent?.('ShipmentDeliveryFailed', payload.shipmentId);
  });

  useShipmentCancelled((payload) => {
    onEvent?.('ShipmentCancelled', payload.shipmentId);
  });

  useRouteArrived((payload) => {
    onEvent?.('RouteArrived', payload.shipmentId);
  });

  useRouteDeparted((payload) => {
    onEvent?.('RouteDeparted', payload.shipmentId);
  });

  useReturnInitiated((payload) => {
    onEvent?.('ReturnInitiated', payload.shipmentId);
  });
}
