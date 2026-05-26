"use client";

import { useEffect, useState } from "react";
import { paymentService } from "@/src/features/admin-payments/services/payment.service";
import type { PaymentSummary } from "@/src/features/admin-payments/types/payment.types";

interface UsePaymentSummaryOptions {
  deliveryStaffId?: string;
  dateFrom?: string;
  dateTo?: string;
}

export function usePaymentSummary(options: UsePaymentSummaryOptions = {}) {
  const [summary, setSummary] = useState<PaymentSummary | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSummary = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await paymentService.getManagementPaymentSummary(options);
        if (response.data) {
          setSummary(response.data.data);
        }
      } catch (err) {
        setError("Không thể tải dữ liệu thanh toán");
        console.error("Failed to fetch payment summary:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSummary();
  }, [options.deliveryStaffId, options.dateFrom, options.dateTo]);

  return { summary, isLoading, error };
}
