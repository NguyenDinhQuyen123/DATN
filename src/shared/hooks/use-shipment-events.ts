'use client';

// ============================================================================
// useShipmentEvents — typed hooks for shipment SignalR events
// ============================================================================

import { useCallback } from 'react';
import { useSignalREvent } from './use-signalr';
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

/**
 * Listen for ShipmentCreated events.
 * Fired when a new shipment is created in the system.
 */
export function useShipmentCreated(
  handler: (payload: ShipmentCreatedPayload) => void,
) {
  const wrappedHandler = useCallback(
    (data: unknown) => {
      handler(data as ShipmentCreatedPayload);
    },
    [handler],
  );

  useSignalREvent(SignalREvents.ShipmentCreated, wrappedHandler);
}

/**
 * Listen for ShipmentAssigned events.
 * Fired when a shipment is assigned to a delivery driver.
 */
export function useShipmentAssigned(
  handler: (payload: ShipmentAssignedPayload) => void,
) {
  const wrappedHandler = useCallback(
    (data: unknown) => {
      handler(data as ShipmentAssignedPayload);
    },
    [handler],
  );

  useSignalREvent(SignalREvents.ShipmentAssigned, wrappedHandler);
}

/**
 * Listen for ShipmentUnassigned events.
 * Fired when a shipment is unassigned from a driver.
 */
export function useShipmentUnassigned(
  handler: (payload: ShipmentUnassignedPayload) => void,
) {
  const wrappedHandler = useCallback(
    (data: unknown) => {
      handler(data as ShipmentUnassignedPayload);
    },
    [handler],
  );

  useSignalREvent(SignalREvents.ShipmentUnassigned, wrappedHandler);
}

/**
 * Listen for ShipmentStatusUpdated events.
 * Fired when a shipment's status changes.
 */
export function useShipmentStatusUpdated(
  handler: (payload: ShipmentStatusUpdatedPayload) => void,
) {
  const wrappedHandler = useCallback(
    (data: unknown) => {
      handler(data as ShipmentStatusUpdatedPayload);
    },
    [handler],
  );

  useSignalREvent(SignalREvents.ShipmentStatusUpdated, wrappedHandler);
}

/**
 * Listen for ShipmentDelivered events.
 * Fired when a shipment is successfully delivered.
 */
export function useShipmentDelivered(
  handler: (payload: ShipmentDeliveredPayload) => void,
) {
  const wrappedHandler = useCallback(
    (data: unknown) => {
      handler(data as ShipmentDeliveredPayload);
    },
    [handler],
  );

  useSignalREvent(SignalREvents.ShipmentDelivered, wrappedHandler);
}

/**
 * Listen for ShipmentDeliveryFailed events.
 * Fired when a delivery attempt fails.
 */
export function useShipmentDeliveryFailed(
  handler: (payload: ShipmentDeliveryFailedPayload) => void,
) {
  const wrappedHandler = useCallback(
    (data: unknown) => {
      handler(data as ShipmentDeliveryFailedPayload);
    },
    [handler],
  );

  useSignalREvent(SignalREvents.ShipmentDeliveryFailed, wrappedHandler);
}

/**
 * Listen for ShipmentCancelled events.
 * Fired when a shipment is cancelled.
 */
export function useShipmentCancelled(
  handler: (payload: ShipmentCancelledPayload) => void,
) {
  const wrappedHandler = useCallback(
    (data: unknown) => {
      handler(data as ShipmentCancelledPayload);
    },
    [handler],
  );

  useSignalREvent(SignalREvents.ShipmentCancelled, wrappedHandler);
}

/**
 * Listen for RouteArrived events.
 * Fired when a shipment arrives at a post office.
 */
export function useRouteArrived(
  handler: (payload: RouteArrivedPayload) => void,
) {
  const wrappedHandler = useCallback(
    (data: unknown) => {
      handler(data as RouteArrivedPayload);
    },
    [handler],
  );

  useSignalREvent(SignalREvents.RouteArrived, wrappedHandler);
}

/**
 * Listen for RouteDeparted events.
 * Fired when a shipment departs from a post office.
 */
export function useRouteDeparted(
  handler: (payload: RouteDepartedPayload) => void,
) {
  const wrappedHandler = useCallback(
    (data: unknown) => {
      handler(data as RouteDepartedPayload);
    },
    [handler],
  );

  useSignalREvent(SignalREvents.RouteDeparted, wrappedHandler);
}

/**
 * Listen for ReturnInitiated events.
 * Fired when a shipment return is initiated.
 */
export function useReturnInitiated(
  handler: (payload: ReturnInitiatedPayload) => void,
) {
  const wrappedHandler = useCallback(
    (data: unknown) => {
      handler(data as ReturnInitiatedPayload);
    },
    [handler],
  );

  useSignalREvent(SignalREvents.ReturnInitiated, wrappedHandler);
}

/**
 * Listen for DriverLocationUpdated events.
 * Fired when a driver's GPS location is updated.
 */
export function useDriverLocationUpdated(
  handler: (payload: DriverLocationUpdatedPayload) => void,
) {
  const wrappedHandler = useCallback(
    (data: unknown) => {
      handler(data as DriverLocationUpdatedPayload);
    },
    [handler],
  );

  useSignalREvent(SignalREvents.DriverLocationUpdated, wrappedHandler);
}
