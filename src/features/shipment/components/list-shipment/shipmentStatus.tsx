"use client";

import { useState } from "react";
import { ShipmentStatus } from "../../types/shipment.type";

type Props = {
  onChange?: (status: ShipmentStatus) => void;
  defaultValue?: ShipmentStatus;
  counts: Record<string, number>;
};
import { TABS } from "@/src/features/shipment/constants/shipment-tabs";


export default function ShipmentStatusTabs({
  onChange,
  defaultValue = "CREATED",
  counts,
}: Props) {
  const [active, setActive] =
  useState<ShipmentStatus>(defaultValue ?? "CREATED");

  const handleClick = (value: ShipmentStatus) => {
    setActive(value);
    onChange?.(value);
  };

  return (
    <div className="w-full bg-gray-50 p-2 rounded-xl border border-gray-200/60">
     
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:flex lg:flex-wrap items-center gap-2">
        {TABS.map((tab) => {
          const isActive = active === tab.value;

          return (
            <button
              key={tab.key}
              onClick={() => handleClick(tab.value)}
              className={`
                flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-xs font-semibold transition-all duration-200
                md:text-sm md:px-4 md:py-2 lg:w-auto w-full group
                ${
                  isActive
                    ? "bg-red-500 text-white shadow-sm ring-2 ring-red-500/20"
                    : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200/80 shadow-sm"
                }
              `}
            >
              {/* Tên nhãn trạng thái */}
              <span className="truncate pr-1">{tab.label}</span>

              {/* Số lượng đơn (Badge) */}
              <span
                className={`
                  shrink-0 min-w-[20px] h-5 rounded-full px-1.5 flex items-center justify-center text-[11px] font-bold transition-colors
                  ${
                    isActive
                      ? "bg-white text-red-500"
                      : "bg-gray-100 text-gray-500 group-hover:bg-gray-200"
                  }
                `}
              >
                {counts[tab.key] ?? 0}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}