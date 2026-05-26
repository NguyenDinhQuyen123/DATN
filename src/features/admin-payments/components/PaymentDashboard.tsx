"use client";

import { useEffect, useState } from "react";
import { DollarSign, TrendingUp, Clock, CheckCircle } from "lucide-react";
import { paymentService } from "@/src/features/admin-payments/services/payment.service";
import type { PaymentSummary } from "@/src/features/admin-payments/types/payment.types";

interface PaymentDashboardProps {
  deliveryStaffId?: string;
}

export default function PaymentDashboard({
  deliveryStaffId,
}: PaymentDashboardProps) {
  const [summary, setSummary] = useState<PaymentSummary | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchSummary = async () => {
      setIsLoading(true);
      try {
        if (deliveryStaffId) {
          const response = await paymentService.getDriverPayments(deliveryStaffId);
          // Driver payments return paginated response - this component doesn't display them directly
        } else {
          const response = await paymentService.getManagementPaymentSummary();
          if (response.data) {
            setSummary(response.data);
          }
        }
      } catch (error) {
        console.error("Failed to fetch payment summary:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSummary();
  }, [deliveryStaffId]);

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("vi-VN").format(value) + " đ";

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="bg-white rounded-xl border border-gray-100 p-6 animate-pulse"
          >
            <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
            <div className="h-8 bg-gray-200 rounded w-3/4"></div>
          </div>
        ))}
      </div>
    );
  }

  if (!summary) {
    return (
      <div className="bg-white rounded-xl border border-gray-100 p-6 text-center text-gray-500">
        Không có dữ liệu thanh toán
      </div>
    );
  }

  const stats = [
    {
      label: "Tổng thu",
      value: formatCurrency(summary.totalCollected),
      icon: DollarSign,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      label: "Đã nộp",
      value: formatCurrency(summary.totalRemitted),
      icon: CheckCircle,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      label: "Chưa nộp",
      value: formatCurrency(summary.pendingRemittance),
      icon: Clock,
      color: "text-orange-600",
      bg: "bg-orange-50",
    },
    {
      label: "Số giao dịch",
      value: summary.collectedCount.toString(),
      icon: TrendingUp,
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className={`p-2 rounded-lg ${stat.bg}`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <span className="text-sm text-gray-600">{stat.label}</span>
            </div>
            <p className="text-xl font-bold text-gray-900">{stat.value}</p>
          </div>
        ))}
      </div>

      {summary.dailyBreakdown && summary.dailyBreakdown.length > 0 && (
        <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Biến động theo ngày
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                    Ngày
                  </th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-gray-600">
                    Đã thu
                  </th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-gray-600">
                    Đã nộp
                  </th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-gray-600">
                    Chưa nộp
                  </th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-gray-600">
                    Số giao dịch
                  </th>
                </tr>
              </thead>
              <tbody>
                {summary.dailyBreakdown.slice(0, 7).map((day, index) => (
                  <tr
                    key={index}
                    className="border-b border-gray-50 last:border-0"
                  >
                    <td className="py-3 px-4 text-sm text-gray-900">
                      {new Date(day.date).toLocaleDateString("vi-VN")}
                    </td>
                    <td className="py-3 px-4 text-sm text-right font-medium text-blue-600">
                      {formatCurrency(day.collected)}
                    </td>
                    <td className="py-3 px-4 text-sm text-right font-medium text-green-600">
                      {formatCurrency(day.remitted)}
                    </td>
                    <td className="py-3 px-4 text-sm text-right font-medium text-orange-600">
                      {formatCurrency(day.pending)}
                    </td>
                    <td className="py-3 px-4 text-sm text-right text-gray-600">
                      {day.count}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
