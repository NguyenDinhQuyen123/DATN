'use client';

// ============================================================================
// useShipmentEvents — typed hooks for shipment SignalR events via dispatch
// ============================================================================

import { useCallback } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useDispatchHubEvent } from './use-signalr';
import {
  SignalREvents,
  type ShipmentCreatedPayload,
  type ShipmentAssignedPayload,
  type ShipmentUnassignedPayload,
  type ShipmentStatusUpdatedPayload,
  type ShipmentDeliveredPayload,
  type ShipmentDeliveryFailedPayload,
  type ShipmentCancelledPayload,
  type RouteArrivedPayload,
  type RouteDepartedPayload,
  type ReturnInitiatedPayload,
  type DriverLocationUpdatedPayload,
} from '@/src/shared/types/signalr.types';

interface ShipmentEventOptions {
  /**
   * When true (default), automatically invalidates React Query cache for:
   * - `['shipments']` — all shipment list queries
   * - `['shipment', shipmentId]` — specific shipment detail queries
   *
   * Set to false when you only need the raw payload (e.g., for toast notifications)
   * and cache invalidation is handled elsewhere.
   */
  invalidateCache?: boolean;
}

/**
 * Listen for ShipmentCreated events.
 * Fired when a new shipment is created in the system.
 */
export function useShipmentCreated(
  handler: (payload: ShipmentCreatedPayload) => void,
  options: ShipmentEventOptions = {},
) {
  const { invalidateCache = true } = options;
  const queryClient = useQueryClient();

  const wrappedHandler = useCallback(
    (data: unknown) => {
      if (invalidateCache) {
        queryClient.invalidateQueries({ queryKey: ['shipments'] });
      }
      handler(data as ShipmentCreatedPayload);
    },
    [handler, queryClient, invalidateCache],
  );

  useDispatchHubEvent(SignalREvents.ShipmentCreated, wrappedHandler);
}

/**
 * Listen for ShipmentAssigned events.
 * Fired when a shipment is assigned to a delivery driver.
 */
export function useShipmentAssigned(
  handler: (payload: ShipmentAssignedPayload) => void,
  options: ShipmentEventOptions = {},
) {
  const { invalidateCache = true } = options;
  const queryClient = useQueryClient();

  const wrappedHandler = useCallback(
    (data: unknown) => {
      const payload = data as ShipmentAssignedPayload;
      if (invalidateCache) {
        queryClient.invalidateQueries({ queryKey: ['shipments'] });
        queryClient.invalidateQueries({ queryKey: ['shipment', payload.shipmentId] });
      }
      handler(payload);
    },
    [handler, queryClient, invalidateCache],
  );

  useDispatchHubEvent(SignalREvents.ShipmentAssigned, wrappedHandler);
}

/**
 * Listen for ShipmentUnassigned events.
 * Fired when a shipment is unassigned from a driver.
 */
export function useShipmentUnassigned(
  handler: (payload: ShipmentUnassignedPayload) => void,
  options: ShipmentEventOptions = {},
) {
  const { invalidateCache = true } = options;
  const queryClient = useQueryClient();

  const wrappedHandler = useCallback(
    (data: unknown) => {
      const payload = data as ShipmentUnassignedPayload;
      if (invalidateCache) {
        queryClient.invalidateQueries({ queryKey: ['shipments'] });
        queryClient.invalidateQueries({ queryKey: ['shipment', payload.shipmentId] });
      }
      handler(payload);
    },
    [handler, queryClient, invalidateCache],
  );

  useDispatchHubEvent(SignalREvents.ShipmentUnassigned, wrappedHandler);
}

/**
 * Listen for ShipmentStatusUpdated events.
 * Fired when a shipment's status changes.
 */
export function useShipmentStatusUpdated(
  handler: (payload: ShipmentStatusUpdatedPayload) => void,
  options: ShipmentEventOptions = {},
) {
  const { invalidateCache = true } = options;
  const queryClient = useQueryClient();

  const wrappedHandler = useCallback(
    (data: unknown) => {
      const payload = data as ShipmentStatusUpdatedPayload;
      if (invalidateCache) {
        queryClient.invalidateQueries({ queryKey: ['shipment', payload.shipmentId] });
        queryClient.invalidateQueries({ queryKey: ['shipments'] });
      }
      handler(payload);
    },
    [handler, queryClient, invalidateCache],
  );

  useDispatchHubEvent(SignalREvents.ShipmentStatusUpdated, wrappedHandler);
}

/**
 * Listen for ShipmentDelivered events.
 * Fired when a shipment is successfully delivered.
 */
export function useShipmentDelivered(
  handler: (payload: ShipmentDeliveredPayload) => void,
  options: ShipmentEventOptions = {},
) {
  const { invalidateCache = true } = options;
  const queryClient = useQueryClient();

  const wrappedHandler = useCallback(
    (data: unknown) => {
      const payload = data as ShipmentDeliveredPayload;
      if (invalidateCache) {
        queryClient.invalidateQueries({ queryKey: ['shipment', payload.shipmentId] });
        queryClient.invalidateQueries({ queryKey: ['shipments'] });
      }
      handler(payload);
    },
    [handler, queryClient, invalidateCache],
  );

  useDispatchHubEvent(SignalREvents.ShipmentDelivered, wrappedHandler);
}

/**
 * Listen for ShipmentDeliveryFailed events.
 * Fired when a delivery attempt fails.
 */
export function useShipmentDeliveryFailed(
  handler: (payload: ShipmentDeliveryFailedPayload) => void,
  options: ShipmentEventOptions = {},
) {
  const { invalidateCache = true } = options;
  const queryClient = useQueryClient();

  const wrappedHandler = useCallback(
    (data: unknown) => {
      const payload = data as ShipmentDeliveryFailedPayload;
      if (invalidateCache) {
        queryClient.invalidateQueries({ queryKey: ['shipment', payload.shipmentId] });
        queryClient.invalidateQueries({ queryKey: ['shipments'] });
      }
      handler(payload);
    },
    [handler, queryClient, invalidateCache],
  );

  useDispatchHubEvent(SignalREvents.ShipmentDeliveryFailed, wrappedHandler);
}

/**
 * Listen for ShipmentCancelled events.
 * Fired when a shipment is cancelled.
 */
export function useShipmentCancelled(
  handler: (payload: ShipmentCancelledPayload) => void,
  options: ShipmentEventOptions = {},
) {
  const { invalidateCache = true } = options;
  const queryClient = useQueryClient();

  const wrappedHandler = useCallback(
    (data: unknown) => {
      const payload = data as ShipmentCancelledPayload;
      if (invalidateCache) {
        queryClient.invalidateQueries({ queryKey: ['shipment', payload.shipmentId] });
        queryClient.invalidateQueries({ queryKey: ['shipments'] });
      }
      handler(payload);
    },
    [handler, queryClient, invalidateCache],
  );

  useDispatchHubEvent(SignalREvents.ShipmentCancelled, wrappedHandler);
}

/**
 * Listen for RouteArrived events.
 * Fired when a shipment arrives at a post office.
 */
export function useRouteArrived(
  handler: (payload: RouteArrivedPayload) => void,
  options: ShipmentEventOptions = {},
) {
  const { invalidateCache = true } = options;
  const queryClient = useQueryClient();

  const wrappedHandler = useCallback(
    (data: unknown) => {
      const payload = data as RouteArrivedPayload;
      if (invalidateCache) {
        queryClient.invalidateQueries({ queryKey: ['shipment', payload.shipmentId] });
        queryClient.invalidateQueries({ queryKey: ['shipments'] });
      }
      handler(payload);
    },
    [handler, queryClient, invalidateCache],
  );

  useDispatchHubEvent(SignalREvents.RouteArrived, wrappedHandler);
}

/**
 * Listen for RouteDeparted events.
 * Fired when a shipment departs from a post office.
 */
export function useRouteDeparted(
  handler: (payload: RouteDepartedPayload) => void,
  options: ShipmentEventOptions = {},
) {
  const { invalidateCache = true } = options;
  const queryClient = useQueryClient();

  const wrappedHandler = useCallback(
    (data: unknown) => {
      const payload = data as RouteDepartedPayload;
      if (invalidateCache) {
        queryClient.invalidateQueries({ queryKey: ['shipment', payload.shipmentId] });
        queryClient.invalidateQueries({ queryKey: ['shipments'] });
      }
      handler(payload);
    },
    [handler, queryClient, invalidateCache],
  );

  useDispatchHubEvent(SignalREvents.RouteDeparted, wrappedHandler);
}

/**
 * Listen for ReturnInitiated events.
 * Fired when a shipment return is initiated.
 */
export function useReturnInitiated(
  handler: (payload: ReturnInitiatedPayload) => void,
  options: ShipmentEventOptions = {},
) {
  const { invalidateCache = true } = options;
  const queryClient = useQueryClient();

  const wrappedHandler = useCallback(
    (data: unknown) => {
      const payload = data as ReturnInitiatedPayload;
      if (invalidateCache) {
        queryClient.invalidateQueries({ queryKey: ['shipment', payload.shipmentId] });
        queryClient.invalidateQueries({ queryKey: ['shipments'] });
      }
      handler(payload);
    },
    [handler, queryClient, invalidateCache],
  );

  useDispatchHubEvent(SignalREvents.ReturnInitiated, wrappedHandler);
}

/**
 * Listen for DriverLocationUpdated events.
 * Fired when a driver's GPS location is updated.
 */
export function useDriverLocationUpdated(
  handler: (payload: DriverLocationUpdatedPayload) => void,
  options: ShipmentEventOptions = {},
) {
  const { invalidateCache = false } = options;

  const wrappedHandler = useCallback(
    (data: unknown) => {
      handler(data as DriverLocationUpdatedPayload);
    },
    [handler],
  );

  useDispatchHubEvent(SignalREvents.DriverLocationUpdated, wrappedHandler);
}
