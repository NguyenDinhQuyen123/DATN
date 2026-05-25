'use client';

// ============================================================================
// ShipmentRealtimeUpdates — example component showing SignalR integration
// ============================================================================

import { useEffect } from 'react';
import { toast } from 'sonner';
import {
  useShipmentAssigned,
  useShipmentStatusUpdated,
  useShipmentDelivered,
  useShipmentDeliveryFailed,
  useShipmentCancelled,
} from '@/src/shared/hooks/use-shipment-events';

/**
 * Example component that listens to shipment events and shows toast notifications.
 *
 * Usage:
 * ```tsx
 * <ShipmentRealtimeUpdates onShipmentUpdate={(shipmentId) => refetch()} />
 * ```
 */
interface ShipmentRealtimeUpdatesProps {
  /** Callback when any shipment event occurs */
  onShipmentUpdate?: (shipmentId: string) => void;
  /** Show toast notifications for events */
  showToasts?: boolean;
}

export function ShipmentRealtimeUpdates({
  onShipmentUpdate,
  showToasts = true,
}: ShipmentRealtimeUpdatesProps) {
  // Listen for ShipmentAssigned events
  useShipmentAssigned((payload) => {
    if (showToasts) {
      toast.success(`Đơn hàng ${payload.trackingCode} đã được giao cho tài xế`);
    }
    onShipmentUpdate?.(payload.shipmentId);
  });

  // Listen for ShipmentStatusUpdated events
  useShipmentStatusUpdated((payload) => {
    if (showToasts) {
      toast.info(`Đơn hàng ${payload.trackingCode} đã cập nhật trạng thái: ${payload.newStatusName}`);
    }
    onShipmentUpdate?.(payload.shipmentId);
  });

  // Listen for ShipmentDelivered events
  useShipmentDelivered((payload) => {
    if (showToasts) {
      toast.success(`Đơn hàng ${payload.trackingCode} đã được giao thành công!`);
    }
    onShipmentUpdate?.(payload.shipmentId);
  });

  // Listen for ShipmentDeliveryFailed events
  useShipmentDeliveryFailed((payload) => {
    if (showToasts) {
      toast.error(
        `Giao hàng thất bại: ${payload.trackingCode} (Lần thử: ${payload.failedAttempts})`,
      );
    }
    onShipmentUpdate?.(payload.shipmentId);
  });

  // Listen for ShipmentCancelled events
  useShipmentCancelled((payload) => {
    if (showToasts) {
      toast.warning(`Đơn hàng ${payload.trackingCode} đã bị hủy`);
    }
    onShipmentUpdate?.(payload.shipmentId);
  });

  return null;
}
