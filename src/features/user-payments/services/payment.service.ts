import apiClient from "@/src/shared/lib/api-client";
import { buildQuery } from "@/src/shared/utils/build-query";

import type {
  CustomerShipmentPayment,
  CustomerPaymentSummary,
  CustomerPaymentSearchParams,
} from "../types/payment.types";

import type { ApiResponse, PaginatedResponse } from "@/src/shared/types/api.types";

export const userPaymentService = {
  // Get payment summary for current user
  getPaymentSummary: (params?: {
    dateFrom?: string;
    dateTo?: string;
  }) => {
    const query = buildQuery(params || {});
    return apiClient.get<ApiResponse<CustomerPaymentSummary>>(
      `/customer/payments/summary${query ? `?${query}` : ""}`
    );
  },

  // Get all shipments with payment info for current user
  getMyShipmentPayments: (params?: CustomerPaymentSearchParams) => {
    const query = buildQuery(params as Record<string, unknown>);
    return apiClient.get<PaginatedResponse<CustomerShipmentPayment>>(
      `/customer/payments/my-shipments${query ? `?${query}` : ""}`
    );
  },

  // Get payment info for a specific shipment
  getShipmentPaymentInfo: (shipmentId: string) => {
    return apiClient.get<ApiResponse<CustomerShipmentPayment>>(
      `/customer/payments/shipments/${shipmentId}`
    );
  },
};
