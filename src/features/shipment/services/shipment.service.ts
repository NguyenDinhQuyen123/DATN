import apiClient from '@/src/shared/lib/api-client';
import { buildQuery } from '@/src/shared/utils/build-query';

import type {
  AssignShipmentRequest,

  CreateCheckoutReview,
  CreateShipmentRequest,
  Shipment,
  ShipmentSearchRequest,
  TrackingLog,
  UpdateShipmentStatusRequest,
} from '../types/shipment.type';

import type {
  ApiResponse,
  PaginatedResponse,
} from '@/src/shared/types/api.types';
import {  CashFlow, CashFlowResarchRequest } from '../types/cashFlow.type';

export const shipmentService = {

  getAllShipments: (params?: ShipmentSearchRequest) => {
    const query = buildQuery(params as Record<string, unknown>);

    return apiClient.get<PaginatedResponse<Shipment>>(
      `/shipments${query ? `?${query}` : ''}`,
    );
  },
  createShipment: (data: CreateShipmentRequest) =>
    apiClient.post<ApiResponse<Shipment>>('/shipments', data),

  getShipmentById: (id: string) =>
    apiClient.get<ApiResponse<Shipment>>(`/shipments/${id}`),
  
  trackShipment: async (code: string): Promise<Shipment> => {
    const res = await apiClient.get<ApiResponse<Shipment>>(
      `/shipments/track/${code}`,
    );
    return res.data;
  },


  

  updateStatus: (id: string, data: UpdateShipmentStatusRequest) =>
    apiClient.post<ApiResponse<Shipment>>(
      `/shipments/${id}/status`,
      data,
    ),

  assignShipment: (id: string, data: AssignShipmentRequest) =>
    apiClient.post<ApiResponse<Shipment>>(
      `/shipments/${id}/assign`,
      data,
    ),

  unassignShipment: (id: string) =>
    apiClient.post<ApiResponse<Shipment>>(
      `/shipments/${id}/unassign`,
    ),

  getMyShipments: (params?: ShipmentSearchRequest) => {
    const query = buildQuery(params as Record<string, unknown>);

    return apiClient.get<PaginatedResponse<Shipment>>(
      `/shipments/my-shipments${query ? `?${query}` : ''}`,
    );
  },
// Dòng tiền 
getMyCashFlow: (params?: CashFlowResarchRequest) => {
  const query = buildQuery(params as unknown as Record<string, unknown>);

  return apiClient.get<ApiResponse<CashFlow>>(
    `/users/me/cash-flow${query ? `?${query}` : ""}`
  );
},

  getTrackingHistory: (shipmentId: string) =>
    apiClient.get<ApiResponse<TrackingLog[]>>(
      `/shipments/${shipmentId}/tracking`,
    ),
  checkoutReview: (data: CreateCheckoutReview) =>
    apiClient.post<ApiResponse<Shipment>>('/shipments/checkout-review', data)
};


