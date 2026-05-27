"use client";

import DashboardCard from "./DashboardCard";
import { useMyCashFlow } from "@/src/features/shipment/hooks/useShipment";

type Props = {
  overview: {
    processing: number;
    shipping: number;
    success: number;
    failed: number;
  };
};

export default function DashboardStats({ overview }: Props) {
  const { data: allCashFlow, isLoading: loadingAll } = useMyCashFlow();

  const { data: deliveredCashFlow, isLoading: loadingDelivered } =
    useMyCashFlow({
      statuses: "DELIVERED",
    });

  const { data: pickedUpCashFlow, isLoading: loadingPickedUp } =
    useMyCashFlow({
      statuses: "COLLECTED", // ⚠️ sửa luôn nếu bạn đang dùng PICKED_UP sai enum
    });

  if (loadingAll || loadingDelivered || loadingPickedUp) {
    return (
      <div className="p-6 bg-gray-50 min-h-screen">Đang tải thống kê...</div>
    );
  }

  const stats = {
    totalOrders: allCashFlow?.shipmentCount ?? 0,
    deliveredOrders: deliveredCashFlow?.shipmentCount ?? 0,
    receivedOrders: pickedUpCashFlow?.shipmentCount ?? 0,
    totalShippingFee: allCashFlow?.totalShippingFees ?? 0,
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">Thống kê đơn hàng</h1>

   

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <DashboardCard
          title="ĐƠN HÀNG"
          value={stats.totalOrders}
          color="from-orange-400 to-yellow-500"
          icon="📈"
        />

        <DashboardCard
          title="THÀNH CÔNG"
          value={stats.deliveredOrders}
          color="from-blue-400 to-blue-600"
          icon="💙"
        />

        <DashboardCard
          title="ĐÃ LẤY"
          value={stats.receivedOrders}
          color="from-purple-400 to-indigo-600"
          icon="📦"
        />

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