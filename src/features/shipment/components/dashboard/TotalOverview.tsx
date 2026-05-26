"use client";

import { useMyCashFlow } from "@/src/features/shipment/hooks/useShipment";

export default function OverviewCard() {
  const { data: created } = useMyCashFlow({ statuses: "CREATED" });
  const { data: assigned } = useMyCashFlow({ statuses: "ASSIGNED" });
  const { data: pickedUp } = useMyCashFlow({ statuses: "PICKED_UP" });
  const { data: received } = useMyCashFlow({ statuses: "RECEIVED" });
  const { data: inTransit } = useMyCashFlow({ statuses: "IN_TRANSIT" });

  const { data: arrived } = useMyCashFlow({ statuses: "ARRIVED" });
  const { data: outForDelivery } = useMyCashFlow({
    statuses: "OUT_FOR_DELIVERY",
  });
  const { data: delivered } = useMyCashFlow({ statuses: "DELIVERED" });
  const { data: failed } = useMyCashFlow({
    statuses: "FAILED_DELIVERY",
  });
  const { data: returned } = useMyCashFlow({ statuses: "RETURNED" });

  const leftColumn = [
    {
      label: " Đã tạo đơn",
      value: created?.shipmentCount ?? 0,
      color: "text-orange-500",
      icon: "📝",
    },
    {
      label: "Đã lấy hàng",
      value: pickedUp?.shipmentCount ?? 0,
      color: "text-purple-500",
      icon: "📦",
    },
    {
      label: "Đã nhận",
      value: received?.shipmentCount ?? 0,
      color: "text-indigo-500",
      icon: "📥",
    },
    {
      label: "Đã phân công",
      value: assigned?.shipmentCount ?? 0,
      color: "text-yellow-500",
      icon: "👤",
    },
    
    
    {
      label: "Đang vận chuyển",
      value: inTransit?.shipmentCount ?? 0,
      color: "text-blue-500",
      icon: "🚚",
    },
  ];

  const rightColumn = [
    {
      label: "Đã đến kho",
      value: arrived?.shipmentCount ?? 0,
      color: "text-sky-500",
      icon: "🏬",
    },
    {
      label: " Đang giao",
      value: outForDelivery?.shipmentCount ?? 0,
      color: "text-cyan-500",
      icon: "🚛",
    },
    {
      label: "Thành công",
      value: delivered?.shipmentCount ?? 0,
      color: "text-green-600",
      icon: "💙",
    },
    {
      label: "Thất bại",
      value: failed?.shipmentCount ?? 0,
      color: "text-red-500",
      icon: "❌",
    },
    {
      label: " Hoàn hàng",
      value: returned?.shipmentCount ?? 0,
      color: "text-pink-500",
      icon: "↩️",
    },
  ];

  const StatusItem = ({
    icon,
    label,
    value,
    color,
  }: {
    icon: string;
    label: string;
    value: number;
    color: string;
  }) => (
    <div className="flex justify-between items-center py-2">
      {/* ❌ BỎ BORDER */}
      <div className="flex items-center gap-2">
        <span>{icon}</span>
        <span className="text-gray-700 text-sm">{label}</span>
      </div>

      <span className={`font-bold ${color}`}>{value}</span>
    </div>
  );

  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm">
      <h3 className="text-lg font-semibold mb-4">
        Tổng quan trạng thái đơn hàng
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* LEFT FLOW */}
        <div className="space-y-2">
          {leftColumn.map((item, idx) => (
            <StatusItem key={idx} {...item} />
          ))}
        </div>

        {/* RIGHT FLOW */}
        <div className="space-y-2">
          {rightColumn.map((item, idx) => (
            <StatusItem key={idx} {...item} />
          ))}
        </div>
      </div>
    </div>
  );
}