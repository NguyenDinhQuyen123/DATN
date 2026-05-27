'use client';

// ============================================================================
// ShipmentRealtimeUpdates — SignalR integration for real-time shipment updates
// ============================================================================

import { useCallback } from 'react';
import { toast } from 'sonner';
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
 * Props for ShipmentRealtimeUpdates component
 */
interface ShipmentRealtimeUpdatesProps {
  /** Callback when any shipment event occurs */
  onShipmentUpdate?: (shipmentId: string, eventName: string) => void;
  /** Show toast notifications for events */
  showToasts?: boolean;
}

/**
 * Component that listens to all shipment SignalR events.
 * Automatically invalidates React Query cache and shows optional toast notifications.
 *
 * This component should be placed inside pages that need real-time updates.
 * It renders nothing (returns null) and only handles side effects.
 *
 * Note: cache invalidation is delegated to useShipmentAutoReload to avoid double-
 * invalidation. Pass `invalidateCache: false` (default) here.
 *
 * @example
 * ```tsx
 * <ShipmentRealtimeUpdates onShipmentUpdate={(id, event) => refetch()} />
 * ```
 */
export function ShipmentRealtimeUpdates({
  onShipmentUpdate,
  showToasts = true,
}: ShipmentRealtimeUpdatesProps) {
  // Listen for ShipmentCreated events
  useShipmentCreated((payload) => {
    if (showToasts) {
      toast.info(`Đơn hàng mới: ${payload.trackingCode}`, {
        description: `Người nhận: ${payload.receiverName}`,
      });
    }
    onShipmentUpdate?.(payload.shipmentId, 'ShipmentCreated');
  }, { invalidateCache: false });

  // Listen for ShipmentAssigned events
  useShipmentAssigned((payload) => {
    if (showToasts) {
      toast.success(`Đơn hàng ${payload.trackingCode} đã được giao cho tài xế`);
    }
    onShipmentUpdate?.(payload.shipmentId, 'ShipmentAssigned');
  }, { invalidateCache: false });

  // Listen for ShipmentUnassigned events
  useShipmentUnassigned((payload) => {
    if (showToasts) {
      toast.warning(`Đơn hàng ${payload.trackingCode} đã bị bỏ giao`);
    }
    onShipmentUpdate?.(payload.shipmentId, 'ShipmentUnassigned');
  }, { invalidateCache: false });

  // Listen for ShipmentStatusUpdated events
  useShipmentStatusUpdated((payload) => {
    if (showToasts) {
      toast.info(`Đơn hàng ${payload.trackingCode} đã cập nhật trạng thái: ${payload.newStatusName}`);
    }
    onShipmentUpdate?.(payload.shipmentId, 'ShipmentStatusUpdated');
  }, { invalidateCache: false });

  // Listen for ShipmentDelivered events
  useShipmentDelivered((payload) => {
    if (showToasts) {
      toast.success(`Đơn hàng ${payload.trackingCode} đã được giao thành công!`);
    }
    onShipmentUpdate?.(payload.shipmentId, 'ShipmentDelivered');
  }, { invalidateCache: false });

  // Listen for ShipmentDeliveryFailed events
  useShipmentDeliveryFailed((payload) => {
    if (showToasts) {
      toast.error(
        `Giao hàng thất bại: ${payload.trackingCode} (Lần thử: ${payload.failedAttempts})`,
      );
    }
    onShipmentUpdate?.(payload.shipmentId, 'ShipmentDeliveryFailed');
  }, { invalidateCache: false });

  // Listen for ShipmentCancelled events
  useShipmentCancelled((payload) => {
    if (showToasts) {
      toast.warning(`Đơn hàng ${payload.trackingCode} đã bị hủy`);
    }
    onShipmentUpdate?.(payload.shipmentId, 'ShipmentCancelled');
  }, { invalidateCache: false });

  // Listen for RouteArrived events
  useRouteArrived((payload) => {
    if (showToasts) {
      toast.info(`Đơn hàng ${payload.trackingCode} đã đến bưu cục`);
    }
    onShipmentUpdate?.(payload.shipmentId, 'RouteArrived');
  }, { invalidateCache: false });

  // Listen for RouteDeparted events
  useRouteDeparted((payload) => {
    if (showToasts) {
      toast.info(`Đơn hàng ${payload.trackingCode} đang vận chuyển`);
    }
    onShipmentUpdate?.(payload.shipmentId, 'RouteDeparted');
  }, { invalidateCache: false });

  // Listen for ReturnInitiated events
  useReturnInitiated((payload) => {
    if (showToasts) {
      toast.warning(`Đơn hàng ${payload.trackingCode} đang được hoàn trả: ${payload.returnReason}`);
    }
    onShipmentUpdate?.(payload.shipmentId, 'ReturnInitiated');
  }, { invalidateCache: false });

  return null;
}
