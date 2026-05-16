
import api from "@/src/shared/lib/api";

import type {
  AssignShipmentRequest,
  CreateShipmentRequest,
  PaginationResponse,
  Shipment,
  ShipmentSearchRequest,
  TrackingLog,
  UpdateShipmentStatusRequest,
} from "../types/shipment.type";


// BUILD QUERY

const buildQuery = (
  params?: Partial<ShipmentSearchRequest>
): string => {
  if (!params) return "";

  const searchParams = new URLSearchParams();

  if (params.keyword) {
    searchParams.append("keyword", params.keyword);
  }

  if (params.status) {
    searchParams.append("status", params.status);
  }

  if (params.page !== undefined) {
    searchParams.append("page", String(params.page));
  }

  if (params.pageSize !== undefined) {
    searchParams.append("pageSize", String(params.pageSize));
  }

  if (params.assignedTo) {
    searchParams.append("assignedTo", params.assignedTo);
  }

  return searchParams.toString();
};


// SHIPMENT SERVICE

export const shipmentService = {
  // CREATE SHIPMENT

  createShipment: async (
    data: CreateShipmentRequest
  ) => {
    return api<Shipment>("/shipments", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },


  // TRACK SHIPMENT

trackShipment: async (
  code: string
): Promise<Shipment> => {
  const response = await api<{
    data: Shipment;
  }>(`/shipments/track/${code}`, {
    method: "GET",
  });

  return response.data;
},


  
  // GET ALL SHIPMENTS

  getAllShipments: async (
    params?: ShipmentSearchRequest
  ) => {
    const query = buildQuery(params);

    return api<PaginationResponse<Shipment>>(
      `/shipments${query ? `?${query}` : ""}`,
      {
        method: "GET",
      }
    );
  },


  // UPDATE STATUS

  updateStatus: async (
    id: string,
    data: UpdateShipmentStatusRequest
  ) => {
    return api(
      `/shipments/${id}/status`,
      {
        method: "POST",
        body: JSON.stringify(data),
      }
    );
  },


  // ASSIGN SHIPMENT

  assignShipment: async (
    id: string,
    data: AssignShipmentRequest
  ) => {
    return api(
      `/shipments/${id}/assign`,
      {
        method: "POST",
        body: JSON.stringify(data),
      }
    );
  },


  // UNASSIGN SHIPMENT

  unassignShipment: async (id: string) => {
    return api(
      `/shipments/${id}/unassign`,
      {
        method: "POST",
      }
    );
  },


  // MY SHIPMENTS

  getMyShipments: async (
    params?: ShipmentSearchRequest
  ) => {
    const query = buildQuery(params);

    return api<PaginationResponse<Shipment>>(
      `/shipments/my-shipments${
        query ? `?${query}` : ""
      }`,
      {
        method: "GET",
      }
    );
  },


  // TRACKING HISTORY

  getTrackingHistory: async (
    shipmentId: string
  ) => {
    return api<TrackingLog[]>(
      `/shipments/${shipmentId}/tracking`,
      {
        method: "GET",
      }
    );
  },
};