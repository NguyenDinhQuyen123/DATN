import api from "@/src/lib/api";
import {
  CreateShipmentRequest,
  ShipmentSearchRequest,
  UpdateShipmentStatusRequest,
  AssignShipmentRequest,
} from "@/src/types/shipment";

const buildQuery = (params: Partial<ShipmentSearchRequest>) => {
  const searchParams = new URLSearchParams();
  if (params.keyword) searchParams.append("keyword", params.keyword);
  if (params.status) searchParams.append("status", params.status);
  if (params.page !== undefined) searchParams.append("page", String(params.page));
  if (params.pageSize !== undefined) searchParams.append("pageSize", String(params.pageSize));
  return searchParams.toString();
};

export const shipmentService = {
  createShipment: (data: CreateShipmentRequest) =>
    api("/shipments", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  trackShipment: (code: string) =>
    api(`/shipments/track/${code}`, { method: "GET" }),

  searchShipments: (params: ShipmentSearchRequest) => {
    const query = buildQuery(params);
    return api(`/shipments?${query}`, { method: "GET" });
  },

  updateStatus: (id: string, data: UpdateShipmentStatusRequest) =>
    api(`/shipments/${id}/status`, {
      method: "POST",
      body: JSON.stringify(data),
    }),

  assignShipment: (id: string, data: AssignShipmentRequest) =>
    api(`/shipments/${id}/assign`, {
      method: "POST",
      body: JSON.stringify(data),
    }),

  unassignShipment: (id: string) =>
    api(`/shipments/${id}/unassign`, { method: "POST" }), 

  getMyShipments: (params: ShipmentSearchRequest) => {
    const query = buildQuery(params);
    return api(`/shipments/my-shipments?${query}`, { method: "GET" }); 
  },

  getTrackingHistory: (shipmentId: string) =>
    api(`/shipments/${shipmentId}/tracking`, { method: "GET" }), 
};