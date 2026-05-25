import apiClient from '@/src/shared/lib/api-client';
import { buildQuery } from '@/src/shared/utils/build-query';

import type {
  AssignShipmentRequest,
  CreateShipmentRequest,
  PaginationResponse,
  Shipment,
  ShipmentSearchRequest,
  TrackingLog,
  UpdateShipmentStatusRequest,
} from '../types/shipment.type';

export const shipmentService = {
  createShipment: (data: CreateShipmentRequest) =>
    apiClient.post<Shipment>('/shipments', data),

  trackShipment: async (code: string): Promise<Shipment> => {
    const response = await apiClient.get<{ data: Shipment }>(
      `/shipments/track/${code}`,
    );
    return response.data;
  },

  getAllShipments: (params?: ShipmentSearchRequest) => {
    const query = buildQuery(params as Record<string, unknown>);
    return apiClient.get<PaginationResponse<Shipment>>(
      `/shipments${query ? `?${query}` : ''}`,
    );
  },

  updateStatus: (id: string, data: UpdateShipmentStatusRequest) =>
    apiClient.post(`/shipments/${id}/status`, data),

  assignShipment: (id: string, data: AssignShipmentRequest) =>
    apiClient.post(`/shipments/${id}/assign`, data),

  unassignShipment: (id: string) =>
    apiClient.post(`/shipments/${id}/unassign`),

  getMyShipments: (params?: ShipmentSearchRequest) => {
    const query = buildQuery(params as Record<string, unknown>);
    return apiClient.get<PaginationResponse<Shipment>>(
      `/shipments/my-shipments${query ? `?${query}` : ''}`,
    );
  },

  getTrackingHistory: (shipmentId: string) =>
    apiClient.get<TrackingLog[]>(`/shipments/${shipmentId}/tracking`),
};