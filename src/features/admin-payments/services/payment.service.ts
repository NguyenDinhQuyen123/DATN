import apiClient from "@/src/shared/lib/api-client";
import { buildQuery } from "@/src/shared/utils/build-query";

import type {
  PaymentRecord,
  PaymentSearchParams,
  PaymentSummary,
  PendingRemittance,
  CustomerShipmentPayment,
  RemitPaymentsResult,
} from "../types/payment.types";

import type { ApiResponse, PaginatedResponse } from "@/src/shared/types/api.types";

export const paymentService = {
  // Delivery Staff APIs
  collectPayment: (data: {
    shipmentId: string;
    paymentType: string;
    collectedAmount: number;
    note?: string;
  }) =>
    apiClient.post<ApiResponse<PaymentRecord>>(
      "/delivery-staff/payments/collect",
      data
    ),

  getDeliveryStaffPaymentSummary: (params?: {
    dateFrom?: string;
    dateTo?: string;
  }) => {
    const query = buildQuery(params || {});
    return apiClient.get<ApiResponse<PaymentSummary>>(
      `/delivery-staff/payments/summary${query ? `?${query}` : ""}`
    );
  },

  getDeliveryStaffPaymentRecords: (params?: PaymentSearchParams) => {
    const query = buildQuery(params as Record<string, unknown>);
    return apiClient.get<PaginatedResponse<PaymentRecord>>(
      `/delivery-staff/payments${query ? `?${query}` : ""}`
    );
  },

  remitPayments: (data: {
    paymentRecordIds?: string[];
    dateFrom?: string;
    dateTo?: string;
  }) =>
    apiClient.put<ApiResponse<RemitPaymentsResult>>(
      "/delivery-staff/payments/remit",
      data
    ),

  // Management APIs
  getAllPaymentRecords: (params?: PaymentSearchParams) => {
    const query = buildQuery(params as Record<string, unknown>);
    return apiClient.get<PaginatedResponse<PaymentRecord>>(
      `/management/payments${query ? `?${query}` : ""}`
    );
  },

  getManagementPaymentSummary: (params?: {
    deliveryStaffId?: string;
    dateFrom?: string;
    dateTo?: string;
  }) => {
    const query = buildQuery(params || {});
    return apiClient.get<ApiResponse<PaymentSummary>>(
      `/management/payments/summary${query ? `?${query}` : ""}`
    );
  },

  getPendingRemittances: () =>
    apiClient.get<ApiResponse<PendingRemittance[]>>(
      "/management/payments/pending-remittance"
    ),

  getDriverPayments: (
    driverId: string,
    params?: {
      dateFrom?: string;
      dateTo?: string;
      isRemitted?: boolean;
    }
  ) => {
    const query = buildQuery(params || {});
    return apiClient.get<PaginatedResponse<PaymentRecord>>(
      `/management/payments/driver/${driverId}${query ? `?${query}` : ""}`
    );
  },

  // Customer APIs
  getShipmentPaymentInfo: (shipmentId: string) =>
    apiClient.get<ApiResponse<PaymentRecord[]>>(
      `/customer/payments/shipments/${shipmentId}`
    ),

  getMyShipmentPayments: (params?: {
    dateFrom?: string;
    dateTo?: string;
    paymentStatus?: string;
    page?: number;
    pageSize?: number;
  }) => {
    const query = buildQuery(params || {});
    return apiClient.get<PaginatedResponse<CustomerShipmentPayment>>(
      `/customer/payments/my-shipments${query ? `?${query}` : ""}`
    );
  },

  getCustomerPaymentSummary: (params?: {
    dateFrom?: string;
    dateTo?: string;
  }) => {
    const query = buildQuery(params || {});
    return apiClient.get<ApiResponse<PaymentSummary>>(
      `/customer/payments/summary${query ? `?${query}` : ""}`
    );
  },
};
