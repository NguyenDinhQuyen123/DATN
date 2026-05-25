"use client";

import { useState } from "react";
import type { ServiceType } from "@/src/features/shipment/types/shipment.type";


type Props = {
  onChange?: (data: {
    serviceType: ServiceType;
  }) => void;
};

type ServiceOption = {
  value: ServiceType;
  title: string;
  desc: string;
};


const SERVICE_OPTIONS: ServiceOption[] = [
  { value: "EXPRESS", title: "EXPRESS", desc: "Tiêu chuẩn" },
  { value: "FAST", title: "FAST", desc: "Nhanh" },
  { value: "SUPER", title: "SUPER", desc: "Hỏa tốc" },
];


export default function ServiceType({ onChange }: Props) {
  const [serviceType, setServiceType] = useState<ServiceType>("EXPRESS");

  
  const handleSelect = (value: ServiceType) => {
    setServiceType(value);

    if (onChange) {
      onChange({ serviceType: value });
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm space-y-4">
      <h1 className="font-bold text-lg text-red-500">
        2. Dịch vụ
      </h1>

      <div className="grid grid-cols-3 gap-3">
        {SERVICE_OPTIONS.map((item) => {
          const isActive = serviceType === item.value;

          return (
            <button
              key={item.value}
              type="button"
              onClick={() => handleSelect(item.value)}
              className={[
                "border rounded-lg p-4 text-left transition-all flex items-start gap-3",
                isActive
                  ? "border-red-500 bg-red-50"
                  : "border-gray-200 hover:border-red-300",
              ].join(" ")}
            >
              {/* RADIO UI */}
              <div
                className={[
                  "w-5 h-5 rounded-full border-2 mt-1 flex items-center justify-center",
                  isActive ? "border-red-500" : "border-gray-400",
                ].join(" ")}
              >
                {isActive && (
                  <div className="w-2.5 h-2.5 bg-red-500 rounded-full" />
                )}
              </div>

              {/* CONTENT */}
              <div>
                <p
                  className={[
                    "font-semibold",
                    isActive ? "text-red-500" : "text-black",
                  ].join(" ")}
                >
                  {item.title}
                </p>

                <p className="text-sm text-gray-500">
                  {item.desc}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}