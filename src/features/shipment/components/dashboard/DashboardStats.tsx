"use client";

import { useMemo } from "react";
import DashboardCard from "./DashboardCard";
import {
  useMyCashFlow,
  useShipments,
} from "@/src/features/shipment/hooks/useShipment";

export default function DashboardStats() {
  const { data: cashFlow, isLoading: loadingCashFlow } = useMyCashFlow();
  const { data: shipmentRes, isLoading: loadingShipments } = useShipments();

  const shipments = shipmentRes?.data ?? [];

  const stats = useMemo(() => {
    return {
      totalOrders: cashFlow?.shipmentCount ?? 0,
      deliveredOrders: cashFlow?.deliveredCount ?? 0,
      totalShippingFee: cashFlow?.totalShippingFees ?? 0,

      // ĐÃ LẤY = RECEIVED
      receivedOrders: shipments.filter(
        (s) => s.status === "RECEIVED" || s.status === "IN_TRANSIT" || s.status === "OUT_FOR_DELIVERY"
      ).length,
    };
  }, [cashFlow, shipments]);

  if (loadingCashFlow || loadingShipments) {
    return (
      <div className="p-6 bg-gray-50 min-h-screen">
        Đang tải thống kê...
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">Thống kê đơn hàng</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

        {/* TOTAL ORDERS */}
        <DashboardCard
          title="ĐƠN HÀNG"
          value={stats.totalOrders}
          color="from-orange-400 to-yellow-500"
          icon="📈"
        />

        {/* DELIVERED */}
        <DashboardCard
          title="THÀNH CÔNG"
          value={stats.deliveredOrders}
          color="from-blue-400 to-blue-600"
          icon="💙"
        />

        {/* RECEIVED */}
        <DashboardCard
          title="ĐÃ LẤY"
          value={stats.receivedOrders}
          color="from-purple-400 to-indigo-600"
          icon="📦"
        />

        {/* SHIPPING FEE */}
        <DashboardCard
          title="PHÍ VẬN CHUYỂN"
          value={`${stats.totalShippingFee.toLocaleString()} ₫`}
          color="from-lime-400 to-green-600"
          icon="🚚"
        />
      </div>
    </div>
  );
}