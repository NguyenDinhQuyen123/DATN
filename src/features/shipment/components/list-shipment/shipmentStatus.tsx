"use client";

import { useState } from "react";

import { ShipmentStatus } from "../../types/shipment.type";

type Props = {
  onChange?: (status: ShipmentStatus) => void;
  defaultValue?: ShipmentStatus;

  counts: {
    ALL: number;
    CREATED: number;
    RECEIVED: number;
    IN_TRANSIT: number;
    OUT_FOR_DELIVERY: number;
    DELIVERED: number;
    FAILED_DELIVERY: number;
    RETURNED: number;
  };
};

const TABS = [
  { label: "Tất cả", value: "", key: "ALL" },
  { label: "Đã tạo đơn", value: "CREATED", key: "CREATED" },
  { label: "Đã tiếp nhận", value: "RECEIVED", key: "RECEIVED" },
  {
    label: "Đang vận chuyển",
    value: "IN_TRANSIT",
    key: "IN_TRANSIT",
  },
  {
    label: "Đang giao hàng",
    value: "OUT_FOR_DELIVERY",
    key: "OUT_FOR_DELIVERY",
  },
  {
    label: "Giao thành công",
    value: "DELIVERED",
    key: "DELIVERED",
  },
  {
    label: "Giao thất bại",
    value: "FAILED_DELIVERY",
    key: "FAILED_DELIVERY",
  },
  {
    label: "Hoàn hàng",
    value: "RETURNED",
    key: "RETURNED",
  },
] as const;

export default function ShipmentStatusTabs({
  onChange,
  defaultValue = "",
  counts,
}: Props) {
  const [active, setActive] =
    useState<ShipmentStatus>(defaultValue);

  const handleClick = (value: ShipmentStatus) => {
    setActive(value);
    onChange?.(value);
  };

  return (
    <div className="flex items-center gap-2 overflow-x-auto border-b bg-gray-50 px-2 py-2">
      {TABS.map((tab) => {
        const isActive = active === tab.value;

        return (
          <button
            key={tab.value}
            onClick={() => handleClick(tab.value)}
            className={`
              whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition
              flex items-center gap-2
              ${
                isActive
                  ? "bg-red-500 text-white shadow"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }
            `}
          >
            <span>{tab.label}</span>

            <span
              className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                isActive
                  ? "bg-white text-red-500"
                  : "bg-white text-gray-700"
              }`}
            >
              {counts[tab.key]}
            </span>
          </button>
        );
      })}
    </div>
  );
}