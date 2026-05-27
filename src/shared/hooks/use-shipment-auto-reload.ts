'use client';

// ============================================================================
// useShipmentAutoReload — automatically reload all shipment queries on any event
// ============================================================================

import { useCallback } from 'react';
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
} from './use-shipment-events';

/**
 * Props for useShipmentAutoReload
 */
interface UseShipmentAutoReloadOptions {
  /** Shipment ID to watch for detail page reload (optional) */
  targetShipmentId?: string;
  /** Callback when any event fires */
  onEvent?: (eventName: string, shipmentId: string) => void;
}

/**
 * Automatically reloads all shipment queries when any SignalR event occurs.
 * 
 * This hook invalidates React Query cache for:
 * - `['shipments']` - all shipment list queries
 * - `['shipment', shipmentId]` - specific shipment detail queries
 * 
 * Use this hook on list pages and detail pages to ensure real-time updates.
 * 
 * @example
 * // Auto-reload all shipment queries
 * useShipmentAutoReload();
 * 
 * @example
 * // Auto-reload and also call a custom callback
 * useShipmentAutoReload({
 *   onEvent: (eventName, shipmentId) => {
 *     console.log(`${eventName} for ${shipmentId}`);
 *   }
 * });
 */
export function useShipmentAutoReload(options: UseShipmentAutoReloadOptions = {}) {
  const { targetShipmentId, onEvent } = options;
  const queryClient = useQueryClient();

  const invalidateShipments = useCallback(() => {
    queryClient.invalidateQueries({ queryKey: ['shipments'] });
  }, [queryClient]);

  const invalidateTargetShipment = useCallback(() => {
    if (targetShipmentId) {
      queryClient.invalidateQueries({ queryKey: ['shipment', targetShipmentId] });
    }
  }, [queryClient, targetShipmentId]);

  // Listen for ShipmentCreated
  useShipmentCreated((payload) => {
    invalidateShipments();
    onEvent?.('ShipmentCreated', payload.shipmentId);
  });

  // Listen for ShipmentAssigned
  useShipmentAssigned((payload) => {
    invalidateShipments();
    invalidateTargetShipment();
    onEvent?.('ShipmentAssigned', payload.shipmentId);
  });

  // Listen for ShipmentUnassigned
  useShipmentUnassigned((payload) => {
    invalidateShipments();
    invalidateTargetShipment();
    onEvent?.('ShipmentUnassigned', payload.shipmentId);
  });

  // Listen for ShipmentStatusUpdated
  useShipmentStatusUpdated((payload) => {
    invalidateShipments();
    invalidateTargetShipment();
    onEvent?.('ShipmentStatusUpdated', payload.shipmentId);
  });

  // Listen for ShipmentDelivered
  useShipmentDelivered((payload) => {
    invalidateShipments();
    invalidateTargetShipment();
    onEvent?.('ShipmentDelivered', payload.shipmentId);
  });

  // Listen for ShipmentDeliveryFailed
  useShipmentDeliveryFailed((payload) => {
    invalidateShipments();
    invalidateTargetShipment();
    onEvent?.('ShipmentDeliveryFailed', payload.shipmentId);
  });

  // Listen for ShipmentCancelled
  useShipmentCancelled((payload) => {
    invalidateShipments();
    invalidateTargetShipment();
    onEvent?.('ShipmentCancelled', payload.shipmentId);
  });

  // Listen for RouteArrived
  useRouteArrived((payload) => {
    invalidateShipments();
    invalidateTargetShipment();
    onEvent?.('RouteArrived', payload.shipmentId);
  });

  // Listen for RouteDeparted
  useRouteDeparted((payload) => {
    invalidateShipments();
    invalidateTargetShipment();
    onEvent?.('RouteDeparted', payload.shipmentId);
  });

  // Listen for ReturnInitiated
  useReturnInitiated((payload) => {
    invalidateShipments();
    invalidateTargetShipment();
    onEvent?.('ReturnInitiated', payload.shipmentId);
  });
}
