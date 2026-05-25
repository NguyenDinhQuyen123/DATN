// ============================================================================
// SignalR Event Types — payload definitions for WMS hub events
// ============================================================================

/**
 * Event names emitted by the SignalR WMS hub.
 * Must match backend SignalREventNames.cs
 */
export const SignalREvents = {
  ShipmentCreated: 'ShipmentCreated',
  ShipmentAssigned: 'ShipmentAssigned',
  ShipmentUnassigned: 'ShipmentUnassigned',
  ShipmentStatusUpdated: 'ShipmentStatusUpdated',
  ShipmentDelivered: 'ShipmentDelivered',
  ShipmentDeliveryFailed: 'ShipmentDeliveryFailed',
  ShipmentCancelled: 'ShipmentCancelled',
  RouteArrived: 'RouteArrived',
  RouteDeparted: 'RouteDeparted',
  ReturnInitiated: 'ReturnInitiated',
  DriverLocationUpdated: 'DriverLocationUpdated',
} as const;

export type SignalREventName = typeof SignalREvents[keyof typeof SignalREvents];

// ── Payload Types ───────────────────────────────────────────────────────

export interface ShipmentCreatedPayload {
  shipmentId: string;
  trackingCode: string;
  receiverName: string;
  receiverPhone: string;
  createdAt: string;
}

export interface ShipmentAssignedPayload {
  shipmentId: string;
  trackingCode: string;
  deliveryStaffId: string;
  assignedBy: string;
  assignedAt: string;
}

export interface ShipmentUnassignedPayload {
  shipmentId: string;
  trackingCode: string;
  unassignedBy: string;
  unassignedAt: string;
}

export interface ShipmentStatusUpdatedPayload {
  shipmentId: string;
  trackingCode: string;
  newStatusCode: string;
  newStatusName: string;
  updatedBy: string;
  note?: string;
  location?: string;
  timestamp: string;
}

export interface ShipmentDeliveredPayload {
  shipmentId: string;
  trackingCode: string;
  deliveredAt: string;
  deliveredBy: string;
}

export interface ShipmentDeliveryFailedPayload {
  shipmentId: string;
  trackingCode: string;
  failedAttempts: number;
  reason?: string;
  failedAt: string;
}

export interface ShipmentCancelledPayload {
  shipmentId: string;
  trackingCode: string;
  cancelledBy: string;
  reason?: string;
  cancelledAt: string;
}

export interface RouteArrivedPayload {
  shipmentId: string;
  trackingCode: string;
  postOfficeId: string;
  arrivedAt: string;
}

export interface RouteDepartedPayload {
  shipmentId: string;
  trackingCode: string;
  originPostOfficeId: string;
  destinationPostOfficeId: string;
  estimatedArrival: string;
  departedAt: string;
}

export interface ReturnInitiatedPayload {
  shipmentId: string;
  trackingCode: string;
  returnReason: string;
  initiatedBy: string;
  initiatedAt: string;
}

export interface DriverLocationUpdatedPayload {
  driverId: string;
  driverName: string;
  latitude: number;
  longitude: number;
  vehicleType?: string;
  updatedAt: string;
}

// ── Event Payload Map ───────────────────────────────────────────────────

export type SignalREventPayloadMap = {
  [SignalREvents.ShipmentCreated]: ShipmentCreatedPayload;
  [SignalREvents.ShipmentAssigned]: ShipmentAssignedPayload;
  [SignalREvents.ShipmentUnassigned]: ShipmentUnassignedPayload;
  [SignalREvents.ShipmentStatusUpdated]: ShipmentStatusUpdatedPayload;
  [SignalREvents.ShipmentDelivered]: ShipmentDeliveredPayload;
  [SignalREvents.ShipmentDeliveryFailed]: ShipmentDeliveryFailedPayload;
  [SignalREvents.ShipmentCancelled]: ShipmentCancelledPayload;
  [SignalREvents.RouteArrived]: RouteArrivedPayload;
  [SignalREvents.RouteDeparted]: RouteDepartedPayload;
  [SignalREvents.ReturnInitiated]: ReturnInitiatedPayload;
  [SignalREvents.DriverLocationUpdated]: DriverLocationUpdatedPayload;
};
