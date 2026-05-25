"use client";

import {
  Shipment,
  ShipmentStatus,
} from "../types/shipment.type";
import {
  STATUS_CONFIG,
  STATUS_ORDER,
} from "../constants/shipment.constant";
import {
  getCurrentStepIndex,
  isFailedShipment,
} from "../utils/trackingTimeline";
import {
  CheckCircle, Circle, XCircle, Clock, RotateCcw, Truck,
  Package, ArrowRight, MapPin, Phone,
} from "lucide-react";

interface Props {
  shipment: Shipment;
}

export default function ShipmentTimeline({ shipment }: Props) {
  const status = shipment.status as ShipmentStatus;
  const currentIndex = getCurrentStepIndex(status);
  const isFailed = isFailedShipment(status);
  const isDelivered = status === "DELIVERED";

  const getStepIcon = (step: ShipmentStatus, index: number) => {
    if (isFailed) {
      return <XCircle className="h-4 w-4 text-red-500" />;
    }
    if (isDelivered && index <= currentIndex) {
      return <CheckCircle className="h-4 w-4 text-emerald-500" />;
    }
    if (index === currentIndex) {
      return <Circle className="h-4 w-4 fill-blue-500 text-blue-500" />;
    }
    if (index < currentIndex) {
      return <CheckCircle className="h-4 w-4 text-blue-500" />;
    }
    return <Circle className="h-4 w-4 text-slate-300" />;
  };

  const getStepLabel = (step: ShipmentStatus): string => {
    return STATUS_CONFIG[step]?.label ?? step;
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="mb-5 text-sm font-semibold text-slate-700">Trạng thái vận đơn</h2>

      {/* Stepper */}
      <div className="mb-6">
        <div className="relative">
          {/* Track line */}
          <div className="absolute top-4 left-0 right-0 h-0.5 bg-slate-100" />
          {/* Progress line — fills up to current step */}
          <div
            className="absolute top-4 left-0 h-0.5 bg-blue-500 transition-all duration-500"
            style={{
              width: currentIndex === -1
                ? "0%"
                : `${(Math.max(0, currentIndex) / Math.max(1, STATUS_ORDER.length - 1)) * 100}%`,
            }}
          />

          {/* Steps */}
          <div className="relative flex justify-between">
            {STATUS_ORDER.map((step, index) => {
              const isActive = index === currentIndex;
              const isPast  = index < currentIndex;
              const isLast  = index === STATUS_ORDER.length - 1;
              const isFailedStep = isFailed;

              return (
                <div
                  key={step}
                  className={`flex flex-col items-center ${isLast ? "items-end" : "items-center"}`}
                  style={{ width: `${100 / STATUS_ORDER.length}%` }}
                >
                  {/* Icon */}
                  <div
                    className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                      isFailedStep
                        ? "border-red-200 bg-red-50"
                        : isActive
                          ? "border-blue-500 bg-blue-50"
                          : isPast
                            ? "border-blue-500 bg-blue-50"
                            : "border-slate-200 bg-white"
                    }`}
                  >
                    {getStepIcon(step, index)}
                  </div>

                  {/* Label */}
                  <span
                    className={`mt-2 text-center text-[11px] font-medium leading-tight ${
                      isFailedStep
                        ? "text-red-500"
                        : isActive
                          ? "text-blue-600"
                          : isPast
                            ? "text-slate-500"
                            : "text-slate-300"
                    }`}
                  >
                    {getStepLabel(step)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Status summary card */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          {
            label: "Trạng thái hiện tại",
            value: STATUS_CONFIG[status]?.label ?? status,
            icon: isDelivered
              ? <CheckCircle className="h-4 w-4 text-emerald-500" />
              : isFailed
                ? <XCircle className="h-4 w-4 text-red-500" />
                : <Clock className="h-4 w-4 text-blue-500" />,
            color: isDelivered ? "bg-emerald-50 border-emerald-100" : isFailed ? "bg-red-50 border-red-100" : "bg-blue-50 border-blue-100",
            textColor: isDelivered ? "text-emerald-700" : isFailed ? "text-red-700" : "text-blue-700",
          },
          {
            label: "Số kiện hàng",
            value: `${shipment.packageCount ?? 1} kiện`,
            icon: <Package className="h-4 w-4 text-slate-500" />,
            color: "bg-slate-50 border-slate-100",
            textColor: "text-slate-700",
          },
          {
            label: "Số lần giao thất bại",
            value: shipment.failedAttempts > 0 ? `${shipment.failedAttempts} lần` : "—",
            icon: shipment.failedAttempts > 0
              ? <XCircle className="h-4 w-4 text-red-500" />
              : <CheckCircle className="h-4 w-4 text-slate-300" />,
            color: shipment.failedAttempts > 0 ? "bg-red-50 border-red-100" : "bg-slate-50 border-slate-100",
            textColor: shipment.failedAttempts > 0 ? "text-red-700" : "text-slate-400",
          },
          ...(shipment.deliveryDeadline
            ? [{
                label: "Hạn giao hàng",
                value: new Date(shipment.deliveryDeadline).toLocaleDateString("vi-VN"),
                icon: <Clock className="h-4 w-4 text-amber-500" />,
                color: shipment.isOverdue ? "bg-red-50 border-red-100" : "bg-amber-50 border-amber-100",
                textColor: shipment.isOverdue ? "text-red-700" : "text-amber-700",
              }]
            : []),
        ].map((item) => (
          <div
            key={item.label}
            className={`flex items-center gap-3 rounded-xl border p-3 ${item.color}`}
          >
            {item.icon}
            <div className="min-w-0">
              <p className="text-xs text-slate-500">{item.label}</p>
              <p className={`truncate text-sm font-semibold ${item.textColor}`}>{item.value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
