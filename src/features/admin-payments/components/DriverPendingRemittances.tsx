"use client";

import { useEffect, useState } from "react";
import { User, Clock, ChevronRight } from "lucide-react";
import { paymentService } from "@/src/features/admin-payments/services/payment.service";
import type { PendingRemittance } from "@/src/features/admin-payments/types/payment.types";

interface DriverPendingRemittancesProps {
  onViewDriver?: (driverId: string) => void;
}

export default function DriverPendingRemittances({
  onViewDriver,
}: DriverPendingRemittancesProps) {
  const [drivers, setDrivers] = useState<PendingRemittance[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchPendingRemittances = async () => {
      setIsLoading(true);
      try {
        const response = await paymentService.getPendingRemittances();
        if (response.data) {
          setDrivers(response.data.data || []);
        }
      } catch (error) {
        console.error("Failed to fetch pending remittances:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPendingRemittances();
  }, []);

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("vi-VN").format(value) + " đ";

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  const getDaysPending = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Tài xế chưa nộp tiền
        </h3>
        <div className="animate-pulse space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-20 bg-gray-200 rounded-lg"></div>
          ))}
        </div>
      </div>
    );
  }

  if (drivers.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Tài xế chưa nộp tiền
        </h3>
        <div className="text-center py-8 text-gray-500">
          <p>Tất cả tài xế đã nộp tiền</p>
        </div>
      </div>
    );
  }

  const totalPending = drivers.reduce(
    (sum, d) => sum + d.totalPendingAmount,
    0
  );

  return (
    <div className="bg-white rounded-xl border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">
          Tài xế chưa nộp tiền
        </h3>
        <div className="text-sm text-gray-600">
          Tổng cộng:{" "}
          <span className="font-semibold text-orange-600">
            {formatCurrency(totalPending)}
          </span>
        </div>
      </div>

      <div className="space-y-3">
        {drivers.map((driver) => {
          const daysPending = getDaysPending(driver.oldestPendingDate);
          const urgencyColor =
            daysPending > 7
              ? "border-red-200 bg-red-50"
              : daysPending > 3
              ? "border-orange-200 bg-orange-50"
              : "border-gray-200 bg-white";

          return (
            <div
              key={driver.driverId}
              className={`flex items-center justify-between p-4 rounded-lg border ${urgencyColor} cursor-pointer hover:shadow-md transition-shadow`}
              onClick={() => onViewDriver?.(driver.driverId)}
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gray-100 rounded-full">
                  <User className="w-5 h-5 text-gray-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">
                    {driver.driverName || `Tài xế ${driver.driverId.slice(0, 8)}`}
                  </p>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Clock className="w-4 h-4" />
                    <span>{driver.pendingCount} giao dịch</span>
                    <span>•</span>
                    <span>Từ {formatDate(driver.oldestPendingDate)}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="font-semibold text-orange-600">
                    {formatCurrency(driver.totalPendingAmount)}
                  </p>
                  {daysPending > 3 && (
                    <p className="text-xs text-red-600">
                      Quá hạn {daysPending} ngày
                    </p>
                  )}
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
