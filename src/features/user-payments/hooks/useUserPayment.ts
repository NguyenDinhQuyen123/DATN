"use client";

import { useQuery } from "@tanstack/react-query";
import { userPaymentService } from "../services/payment.service";
import type {
  CustomerShipmentPayment,
  CustomerPaymentSummary,
  CustomerPaymentSearchParams,
} from "../types/payment.types";

export function useUserPaymentSummary(params?: {
  dateFrom?: string;
  dateTo?: string;
}) {
  return useQuery({
    queryKey: ["user-payment-summary", params],
    queryFn: async () => {
      const response = await userPaymentService.getPaymentSummary(params);
      return response.data as CustomerPaymentSummary | undefined;
    },
  });
}

export function useUserShipmentPayments(params?: CustomerPaymentSearchParams) {
  return useQuery({
    queryKey: ["user-shipment-payments", params],
    queryFn: async () => {
      const response = await userPaymentService.getMyShipmentPayments(params);
      return {
        data: response.data as CustomerShipmentPayment[] | undefined,
        totalCount: response.pagination?.totalCount || 0,
      };
    },
  });
}

export function useShipmentPaymentInfo(shipmentId?: string) {
  return useQuery({
    queryKey: ["shipment-payment-info", shipmentId],
    queryFn: async () => {
      const response = await userPaymentService.getShipmentPaymentInfo(
        shipmentId!
      );
      return response.data as CustomerShipmentPayment | undefined;
    },
    enabled: !!shipmentId,
  });
}
