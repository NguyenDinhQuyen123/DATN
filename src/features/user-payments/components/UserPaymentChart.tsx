"use client";

import { useMemo, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";
import type { CustomerShipmentPayment } from "../types/payment.types";

type ViewMode = "shippingFees" | "cod" | "count";

interface UserPaymentChartProps {
  payments: CustomerShipmentPayment[];
  isLoading?: boolean;
}

export default function UserPaymentChart({
  payments,
  isLoading = false,
}: UserPaymentChartProps) {
  const [viewMode, setViewMode] = useState<ViewMode>("shippingFees");

  const chartData = useMemo(() => {
    const groupedByDate: Record<string, { date: string; shippingFees: number; cod: number; count: number; paid: number; unpaid: number }> = {};

    payments.forEach((payment) => {
      const dateKey = payment.payments[0]?.collectedAt?.split("T")[0] || "unknown";

      if (!groupedByDate[dateKey]) {
        groupedByDate[dateKey] = {
          date: dateKey,
          shippingFees: 0,
          cod: 0,
          count: 0,
          paid: 0,
          unpaid: 0,
        };
      }

      if (payment.paymentStatus === "PAID") {
        groupedByDate[dateKey].paid += 1;
      } else if (payment.paymentStatus === "UNPAID") {
        groupedByDate[dateKey].unpaid += 1;
      }

      groupedByDate[dateKey].shippingFees += payment.shippingFee;
      groupedByDate[dateKey].cod += payment.codAmount;
      groupedByDate[dateKey].count += 1;
    });

    return Object.values(groupedByDate)
      .sort((a, b) => {
        if (a.date === "unknown") return 1;
        if (b.date === "unknown") return -1;
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      })
      .slice(-30);
  }, [payments]);

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("vi-VN", { notation: "compact", compactDisplay: "short" }).format(value) + " đ";

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
          <div className="h-[300px] bg-gray-100 rounded"></div>
        </div>
      </div>
    );
  }

  if (payments.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm text-center text-gray-500">
        Chưa có dữ liệu thanh toán để hiển thị biểu đồ
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">
          Biểu đồ thanh toán
        </h3>

        <div className="flex gap-2">
          <button
            onClick={() => setViewMode("shippingFees")}
            className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${
              viewMode === "shippingFees"
                ? "bg-blue-500 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            Phí vận chuyển
          </button>
          <button
            onClick={() => setViewMode("cod")}
            className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${
              viewMode === "cod"
                ? "bg-purple-500 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            Thu hộ COD
          </button>
          <button
            onClick={() => setViewMode("count")}
            className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${
              viewMode === "count"
                ? "bg-green-500 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            Số đơn
          </button>
        </div>
      </div>

      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis
              dataKey="date"
              tickFormatter={(value) => {
                if (value === "unknown") return "Chưa xác định";
                const date = new Date(value);
                return `${date.getDate()}/${date.getMonth() + 1}`;
              }}
              fontSize={12}
            />
            <YAxis
              tickFormatter={formatCurrency}
              fontSize={12}
            />
            <Tooltip
              formatter={(value, name) => {
                const label = name === "shippingFees"
                  ? "Phí vận chuyển"
                  : name === "cod"
                  ? "Thu hộ COD"
                  : "Số đơn hàng";
                return [formatCurrency(Number(value)), label];
              }}
              labelFormatter={(label) => {
                if (label === "unknown") return "Chưa xác định";
                return new Date(label).toLocaleDateString("vi-VN");
              }}
            />
            <Legend />
            <Bar
              dataKey={viewMode === "count" ? "count" : viewMode}
              fill={viewMode === "shippingFees" ? "#3b82f6" : viewMode === "cod" ? "#a855f7" : "#22c55e"}
              radius={[4, 4, 0, 0]}
              name={viewMode === "shippingFees" ? "Phí vận chuyển" : viewMode === "cod" ? "Thu hộ COD" : "Số đơn hàng"}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
