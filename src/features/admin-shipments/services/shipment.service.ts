// ─── Shipment API service — calls real backend endpoints ─────────────────────────
// All responses use the BE ApiResponse<T> envelope: { data, success, message, error }
// Paged endpoints use PagedApiResponse<T>: { data, pagination, success, ... }

import apiClient from "@/src/shared/lib/api-client";
import {
  AssignShipmentRequest,
  CancelShipmentRequest,
  CreateShipmentDto,
  DispatchShipmentRequest,
  Driver,
  GetDriversParams,
  GetShipmentsParams,
  ReassignShipmentRequest,
  Shipment,
  UpdateShipmentDto,
  UpdateShipmentStatusRequest,
} from "../types/shipment.type";
import { buildQuery } from "@/src/shared/utils/build-query";

const BASE = "/shipments";

// ─── Response types (mirror BE ApiResponse<T> and PagedApiResponse<T>) ──────

interface PagedResponse<T> {
  data: T[];
  pagination: {
    currentPage: number;
    pageSize: number;
    totalCount: number;
    totalPages: number;
    hasNext: boolean;
    hasPrevious: boolean;
  };
}

interface SingleResponse<T> {
  data: T;
}

// ─── Service ─────────────────────────────────────────────────────────────────

export const shipmentService = {

  // ── List ──────────────────────────────────────────────────────────────────

  getAllShipments(params: GetShipmentsParams) {
    const query = buildQuery(params as Record<string, unknown>);
    return apiClient.get<PagedResponse<Shipment>>(
      `${BASE}${query ? `?${query}` : ""}`,
    );
  },

  // ── Single ───────────────────────────────────────────────────────────────

  getById(id: string) {
    return apiClient.get<SingleResponse<Shipment>>(`${BASE}/${id}`);
  },

  getByTrackingCode(code: string) {
    return apiClient.get<SingleResponse<Shipment>>(`${BASE}/track/${code}`);
  },

  // ── Tracking ─────────────────────────────────────────────────────────────

  getTrackingHistory(shipmentId: string) {
    return apiClient.get<SingleResponse<unknown[]>>(`${BASE}/${shipmentId}/tracking`);
  },

  getDeliveryAttempts(shipmentId: string) {
    return apiClient.get<SingleResponse<unknown[]>>(`${BASE}/${shipmentId}/delivery-attempts`);
  },

  getShipmentRoute(shipmentId: string) {
    return apiClient.get<SingleResponse<unknown[]>>(`${BASE}/${shipmentId}/route`);
  },

  getDriverLocation(shipmentId: string) {
    return apiClient.get<SingleResponse<unknown>>(`${BASE}/${shipmentId}/driver-location`);
  },

  // ── Create ───────────────────────────────────────────────────────────────

  createShipment(data: CreateShipmentDto) {
    return apiClient.post<SingleResponse<Shipment>>(`${BASE}`, data);
  },

  checkoutReview(data: unknown) {
    return apiClient.post<unknown>(`${BASE}/checkout-review`, data);
  },

  // ── Status ───────────────────────────────────────────────────────────────

  updateStatus(id: string, data: UpdateShipmentStatusRequest) {
    return apiClient.post<SingleResponse<Shipment>>(`${BASE}/${id}/status`, data);
  },

  // ── Assignment / Dispatch ───────────────────────────────────────────────

  assignShipment(id: string, data: AssignShipmentRequest) {
    return apiClient.post<SingleResponse<Shipment>>(`${BASE}/${id}/assign`, data);
  },

  unassignShipment(id: string) {
    return apiClient.post<SingleResponse<Shipment>>(`${BASE}/${id}/unassign`);
  },

  reassignShipment(id: string, data: ReassignShipmentRequest) {
    return apiClient.post<SingleResponse<Shipment>>(`${BASE}/${id}/reassign`, data);
  },

  /** Auto-dispatch: system picks the best driver. Pass preferredDriverId to bias the selection. */
  dispatchShipment(id: string, data?: DispatchShipmentRequest) {
    const qs = data?.preferredDriverId ? `?preferredDriverId=${data.preferredDriverId}` : "";
    return apiClient.post<SingleResponse<Shipment>>(`${BASE}/${id}/dispatch${qs}`);
  },

  // ── Cancel ──────────────────────────────────────────────────────────────

  cancelShipment(id: string, data?: CancelShipmentRequest) {
    return apiClient.post<SingleResponse<Shipment>>(`${BASE}/${id}/cancel`, data ?? {});
  },

  // ── Labels ───────────────────────────────────────────────────────────────

  generateLabel(id: string) {
    return apiClient.get<SingleResponse<{ labelUrl: string }>>(`${BASE}/${id}/label`);
  },

  batchGenerateLabels(shipmentIds: string[]) {
    return apiClient.post<SingleResponse<{ batchLabelUrl: string; totalLabels: number }>>(
      `${BASE}/labels/batch`,
      { shipmentIds },
    );
  },

  // ── Drivers (DriversController — GET /api/v1/drivers) ────────────────────

  getAvailableDrivers(params?: GetDriversParams) {
    const query = params ? buildQuery(params as Record<string, unknown>) : "";
    return apiClient.get<SingleResponse<Driver[]>>(`/drivers${query ? `?${query}` : ""}`);
  },

  // ── My shipments (Delivery staff view) ──────────────────────────────────

  getMyShipments(params: GetShipmentsParams) {
    const query = buildQuery(params as Record<string, unknown>);
    return apiClient.get<PagedResponse<Shipment>>(
      `${BASE}/my-shipments${query ? `?${query}` : ""}`,
    );
  },
};
