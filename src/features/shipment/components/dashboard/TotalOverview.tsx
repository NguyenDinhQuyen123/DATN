"use client";

import { useMyCashFlow } from "@/src/features/shipment/hooks/useShipment";

export default function OverviewCard() {
  const created = useMyCashFlow({ statuses: "CREATED" });
  const collected = useMyCashFlow({ statuses: "COLLECTED" });
  const transporting = useMyCashFlow({ statuses: "TRANSPORTING" });
  const received = useMyCashFlow({ statuses: "RECEIVED" });

  const inTransit = useMyCashFlow({ statuses: "IN_TRANSIT" });
  const arrived = useMyCashFlow({ statuses: "ARRIVED" });

  const outForDelivery = useMyCashFlow({ statuses: "OUT_FOR_DELIVERY" });
  const delivered = useMyCashFlow({ statuses: "DELIVERED" });
  const failed = useMyCashFlow({ statuses: "FAILED_DELIVERY" });
  const returning = useMyCashFlow({ statuses: "RETURNING" });
  const returned = useMyCashFlow({ statuses: "RETURNED" });

  const leftColumn = [
    {
      label: "Đã tạo đơn",
      value: created?.data?.shipmentCount ?? 0,
      color: "text-orange-500",
      icon: "📝",
    },
    {
      label: "Đã lấy hàng",
      value: collected?.data?.shipmentCount ?? 0,
      color: "text-purple-500",
      icon: "📦",
    },
    {
      label: "Đang vận chuyển",
      value: transporting?.data?.shipmentCount ?? 0,
      color: "text-blue-500",
      icon: "🚚",
    },
    {
      label: "Đã đến bưu cục",
      value: received?.data?.shipmentCount ?? 0,
      color: "text-indigo-500",
      icon: "📥",
    },
    {
      label: "Đã nhập kho",
      value: arrived?.data?.shipmentCount ?? 0,
      color: "text-sky-500",
      icon: "🏬",
    },
    {
      label: "Đang trung chuyển",
      value: inTransit?.data?.shipmentCount ?? 0,
      color: "text-cyan-500",
      icon: "🚛",
    },
  ];

  const rightColumn = [
    {
      label: "Đang giao",
      value: outForDelivery?.data?.shipmentCount ?? 0,
      color: "text-cyan-500",
      icon: "🚛",
    },
    {
      label: "Thành công",
      value: delivered?.data?.shipmentCount ?? 0,
      color: "text-green-600",
      icon: "💙",
    },
    {
      label: "Thất bại",
      value: failed?.data?.shipmentCount ?? 0,
      color: "text-red-500",
      icon: "❌",
    },
    {
      label: "Đang hoàn hàng",
      value: returning?.data?.shipmentCount ?? 0,
      color: "text-pink-500",
      icon: "↩️",
    },
    {
      label: "Hoàn hàng xong",
      value: returned?.data?.shipmentCount ?? 0,
      color: "text-pink-600",
      icon: "📦",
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
        <div className="space-y-2">
          {leftColumn.map((item, idx) => (
            <StatusItem key={idx} {...item} />
          ))}
        </div>

        <div className="space-y-2">
          {rightColumn.map((item, idx) => (
            <StatusItem key={idx} {...item} />
          ))}
        </div>
      </div>
    </div>
  );
}