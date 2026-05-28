"use client";

import { Package, Truck, CreditCard, TrendingUp, Calendar } from "lucide-react";
import type { CustomerPaymentSummary } from "../types/payment.types";

interface UserPaymentStatsProps {
  summary?: CustomerPaymentSummary;
  isLoading?: boolean;
}

export default function UserPaymentStats({
  summary,
  isLoading = false,
}: UserPaymentStatsProps) {
  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("vi-VN").format(value) + " đ";

  const stats = [
    {
      label: "Tổng đơn hàng",
      value: summary?.totalShipments?.toString() || "0",
      icon: Package,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      label: "Phí vận chuyển",
      value: formatCurrency(summary?.totalShippingFees || 0),
      icon: Truck,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      label: "Thu hộ COD",
      value: formatCurrency(summary?.totalCodAmount || 0),
      icon: CreditCard,
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
    {
      label: "Tổng cộng",
      value: formatCurrency(summary?.totalAmount || 0),
      icon: TrendingUp,
      color: "text-orange-600",
      bg: "bg-orange-50",
    },
  ];

  const statusStats = [
    {
      label: "Đã thanh toán",
      value: summary?.paidCount || 0,
      color: "bg-green-500",
      textColor: "text-green-700",
    },
    {
      label: "Chưa thanh toán",
      value: summary?.unpaidCount || 0,
      color: "bg-red-500",
      textColor: "text-red-700",
    },
    {
      label: "Thanh toán một phần",
      value: summary?.partialCount || 0,
      color: "bg-yellow-500",
      textColor: "text-yellow-700",
    },
  ];

  const totalShipments = summary?.totalShipments || 0;

  if (isLoading) {
    return (
      <div className="space-y-6">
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
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Main Stats Cards */}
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

      {/* Status Breakdown */}
      <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="w-5 h-5 text-gray-600" />
          <h3 className="text-lg font-semibold text-gray-900">
            Tình trạng thanh toán
          </h3>
        </div>

        <div className="flex flex-wrap gap-4">
          {statusStats.map((stat, index) => (
            <div
              key={index}
              className="flex items-center gap-3 bg-gray-50 rounded-lg px-4 py-3"
            >
              <div className={`w-3 h-3 rounded-full ${stat.color}`}></div>
              <span className="text-sm text-gray-600">{stat.label}:</span>
              <span className={`font-bold ${stat.textColor}`}>{stat.value}</span>
            </div>
          ))}
        </div>

        {totalShipments > 0 && (
          <div className="mt-4">
            <div className="flex h-3 rounded-full overflow-hidden bg-gray-100">
              {summary?.paidCount && summary.paidCount > 0 && (
                <div
                  className="bg-green-500 transition-all duration-300"
                  style={{
                    width: `${(summary.paidCount / totalShipments) * 100}%`,
                  }}
                ></div>
              )}
              {summary?.unpaidCount && summary.unpaidCount > 0 && (
                <div
                  className="bg-red-500 transition-all duration-300"
                  style={{
                    width: `${(summary.unpaidCount / totalShipments) * 100}%`,
                  }}
                ></div>
              )}
              {summary?.partialCount && summary.partialCount > 0 && (
                <div
                  className="bg-yellow-500 transition-all duration-300"
                  style={{
                    width: `${(summary.partialCount / totalShipments) * 100}%`,
                  }}
                ></div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
