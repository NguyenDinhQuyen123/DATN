// TypeScript constants for SignalR events - mirrors server-side SignalREventNames.cs
// Client-side enum equivalent for Socket.IO-style event handling

export const SIGNALR_EVENT_NAMES = {
  // Shipment Events (matching server SignalREventNames.cs)
  SHIPMENT_CREATED: 'ShipmentCreated',
  SHIPMENT_STATUS_UPDATED: 'ShipmentStatusUpdated',
  SHIPMENT_DELIVERED: 'ShipmentDelivered',
  SHIPMENT_DELIVERY_FAILED: 'ShipmentDeliveryFailed',
  SHIPMENT_ASSIGNED: 'ShipmentAssigned',
  SHIPMENT_UNASSIGNED: 'ShipmentUnassigned',

  // Hub Methods (matching server SignalRCustomHub.cs)
  JOIN_GROUP: 'JoinGroup',
  LEAVE_GROUP: 'LeaveGroup',

  // Connection Events (built-in SignalR events)
  UNAUTHORIZED: 'unauthorized',
} as const;

export type SignalREventName = typeof SIGNALR_EVENT_NAMES[keyof typeof SIGNALR_EVENT_NAMES];
export type ShipmentEventType =
  | typeof SIGNALR_EVENT_NAMES.SHIPMENT_CREATED
  | typeof SIGNALR_EVENT_NAMES.SHIPMENT_STATUS_UPDATED
  | typeof SIGNALR_EVENT_NAMES.SHIPMENT_DELIVERED
  | typeof SIGNALR_EVENT_NAMES.SHIPMENT_DELIVERY_FAILED
  | typeof SIGNALR_EVENT_NAMES.SHIPMENT_ASSIGNED
  | typeof SIGNALR_EVENT_NAMES.SHIPMENT_UNASSIGNED;

// SignalR group naming conventions - mirrors server-side SignalRGroups.cs
export const SIGNALR_GROUPS = {
  // Global WMS feed (auto-joined by server)
  WMS: 'wms',

  // Shipment-specific groups
  SHIPMENT_PREFIX: 'shipment',
  shipment: (shipmentId: string) => `shipment:${shipmentId}`,

  // Role-based groups
  ROLE_PREFIX: 'role',
  role: (roleName: string) => `role:${roleName}`,
  MANAGER: 'role:manager',

  // User-specific groups
  USER_PREFIX: 'user',
  user: (userId: string) => `user:${userId}`,
} as const;

// Event payload interfaces - matching server ShipmentSignalRPayloads.cs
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

export interface SignalREnvelope<T = unknown, TEventType extends string = string> {
  eventType: TEventType;
  data: T;
  sentAt: string;
  correlationId?: string;
}

export interface ShipmentEventPayloadMap {
  [SIGNALR_EVENT_NAMES.SHIPMENT_CREATED]: ShipmentCreatedPayload;
  [SIGNALR_EVENT_NAMES.SHIPMENT_STATUS_UPDATED]: ShipmentStatusUpdatedPayload;
  [SIGNALR_EVENT_NAMES.SHIPMENT_DELIVERED]: ShipmentDeliveredPayload;
  [SIGNALR_EVENT_NAMES.SHIPMENT_DELIVERY_FAILED]: ShipmentDeliveryFailedPayload;
  [SIGNALR_EVENT_NAMES.SHIPMENT_ASSIGNED]: ShipmentAssignedPayload;
  [SIGNALR_EVENT_NAMES.SHIPMENT_UNASSIGNED]: ShipmentUnassignedPayload;
}

export type ShipmentDispatchEnvelope = {
  [K in ShipmentEventType]: SignalREnvelope<ShipmentEventPayloadMap[K], K>;
}[ShipmentEventType];

// Event handler types
export type SignalREventHandler<T = any> = (payload: T) => void;

export interface SignalREventHandlers {
  // Unified server dispatch
  dispatch?: SignalREventHandler<SignalREnvelope | ShipmentDispatchEnvelope>;

  // Hub Methods (server responses)
  [SIGNALR_EVENT_NAMES.UNAUTHORIZED]?: SignalREventHandler;
}

// Hub method call types
export interface SignalRHubMethods {
  [SIGNALR_EVENT_NAMES.JOIN_GROUP]: (groupName: string) => Promise<void>;
  [SIGNALR_EVENT_NAMES.LEAVE_GROUP]: (groupName: string) => Promise<void>;
}
