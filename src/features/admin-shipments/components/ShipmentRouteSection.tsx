"use client";

import { ShipmentRoute, ShipmentStatus } from "../types/shipment.type";
import {
  MapPin, Truck, Phone, Clock, CheckCircle,
  Circle, Navigation,
} from "lucide-react";

const STATUSES_BEFORE_ARRIVED: ShipmentStatus[] = ["CREATED", "COLLECTED", "TRANSPORTING"];

interface Props {
  routes: ShipmentRoute[];
  dropoffMethod?: "HOME_PICKUP" | "POST_OFFICE_DROPOFF";
  currentShipmentStatus?: ShipmentStatus;
}

function RouteLegCard({ leg, index, isLast }: { leg: ShipmentRoute; index: number; isLast: boolean }) {
  const isActive = leg.isActive;

  return (
    <div className={`relative ${!isLast ? "pb-6" : ""}`}>
      {/* Connector line */}
      {!isLast && (
        <div className="absolute left-[17px] top-9 z-0 w-0.5 flex-1 bg-slate-100">
          <div
            className={`h-full ${isActive ? "bg-blue-400" : ""}`}
            style={{ height: "calc(100% + 1rem)" }}
          />
        </div>
      )}

      <div className="relative z-10 flex gap-4">
        {/* Icon */}
        <div
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 ${
            isActive
              ? "border-blue-500 bg-blue-50 text-blue-500"
              : leg.actualArrivalAt
                ? "border-emerald-400 bg-emerald-50 text-emerald-500"
                : "border-slate-200 bg-white text-slate-400"
          }`}
        >
          {leg.actualArrivalAt ? (
            <CheckCircle className="h-4 w-4" />
          ) : isActive ? (
            <Navigation className="h-4 w-4" />
          ) : (
            <Circle className="h-3.5 w-3.5" />
          )}
        </div>

        {/* Content */}
        <div className={`min-w-0 flex-1 rounded-xl border p-4 ${
          isActive
            ? "border-blue-200 bg-blue-50/40"
            : leg.actualArrivalAt
              ? "border-emerald-100 bg-emerald-50/20"
              : "border-slate-100 bg-white"
        }`}>
          {/* Route leg info */}
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-sm font-semibold text-slate-700">
                Chuyến {leg.legNumber}
              </p>
              {leg.vehicleType && (
                <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                  <Truck className="h-3 w-3" />
                  <span>{leg.vehicleTypeDisplayName ?? leg.vehicleType}</span>
                </div>
              )}
            </div>
            {isActive && (
              <span className="shrink-0 rounded-full bg-blue-100 px-2.5 py-0.5 text-[10px] font-semibold text-blue-700">
                Đang vận chuyển
              </span>
            )}
          </div>

          {/* Origin */}
          {leg.originPostOfficeName && (
            <div className="mt-2 flex items-start gap-1.5 text-sm text-slate-600">
              <MapPin className="mt-0.5 h-3 w-3 shrink-0 text-emerald-500" />
              <div>
                <span className="text-xs text-slate-400">Từ: </span>
                <span className="font-medium">{leg.originPostOfficeName}</span>
                {leg.originAddress && (
                  <span className="text-xs text-slate-400"> · {leg.originAddress}</span>
                )}
              </div>
            </div>
          )}

          {/* Destination */}
          {leg.destinationPostOfficeName && (
            <div className="mt-1 flex items-start gap-1.5 text-sm text-slate-600">
              <MapPin className="mt-0.5 h-3 w-3 shrink-0 text-red-400" />
              <div>
                <span className="text-xs text-slate-400">Đến: </span>
                <span className="font-medium">{leg.destinationPostOfficeName}</span>
                {leg.destinationAddress && (
                  <span className="text-xs text-slate-400"> · {leg.destinationAddress}</span>
                )}
              </div>
            </div>
          )}

          {/* Driver */}
          {leg.driverName && (
            <div className="mt-2 flex items-center gap-3 text-sm text-slate-600">
              <div className="flex items-center gap-1.5">
                <span className="h-5 w-5 rounded-full bg-blue-100 text-center text-[10px] font-bold leading-5 text-blue-600">
                  {leg.driverName.charAt(0).toUpperCase()}
                </span>
                <span className="font-medium">{leg.driverName}</span>
              </div>
              {leg.driverPhone && (
                <a
                  href={`tel:${leg.driverPhone}`}
                  className="flex items-center gap-0.5 text-xs text-blue-600 hover:underline"
                >
                  <Phone className="h-3 w-3" />
                  {leg.driverPhone}
                </a>
              )}
            </div>
          )}

          {/* Timestamps */}
          <div className="mt-2 flex flex-wrap gap-3">
            {leg.departedAt && (
              <div className="flex items-center gap-1 text-xs text-slate-400">
                <Clock className="h-3 w-3" />
                <span>Khởi hành: {new Date(leg.departedAt).toLocaleString("vi-VN", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })}</span>
              </div>
            )}
            {leg.estimatedArrivalAt && !leg.actualArrivalAt && (
              <div className="flex items-center gap-1 text-xs text-amber-500">
                <Clock className="h-3 w-3" />
                <span>Dự kiến: {new Date(leg.estimatedArrivalAt).toLocaleString("vi-VN", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })}</span>
              </div>
            )}
            {leg.actualArrivalAt && (
              <div className="flex items-center gap-1 text-xs text-emerald-600">
                <CheckCircle className="h-3 w-3" />
                <span>Đến: {new Date(leg.actualArrivalAt).toLocaleString("vi-VN", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })}</span>
              </div>
            )}
          </div>

          {/* Notes */}
          {leg.notes && (
            <p className="mt-2 text-xs italic text-slate-400">{leg.notes}</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ShipmentRouteSection({ routes, dropoffMethod, currentShipmentStatus }: Props) {
  const sorted = [...routes].sort((a, b) => a.legNumber - b.legNumber);
 console.log("dropoffMethod:", dropoffMethod);
  console.log("currentShipmentStatus:", currentShipmentStatus);
  const isHidden =
    dropoffMethod === "POST_OFFICE_DROPOFF" &&
    !!currentShipmentStatus &&
    STATUSES_BEFORE_ARRIVED.includes(currentShipmentStatus);
 console.log("isHidden:", isHidden);
  if (isHidden) return null;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-100 px-6 py-4">
        <h3 className="text-sm font-semibold text-slate-700">Tuyến đường</h3>
        <p className="mt-0.5 text-xs text-slate-400">
          {routes.length} chặng · {routes.filter(r => r.isActive).length > 0 ? "Đang vận chuyển" : routes.filter(r => r.actualArrivalAt).length === routes.length ? "Hoàn thành" : "Đã lên kế hoạch"}
        </p>
      </div>
      <div className="space-y-1 px-6 py-4">
        {sorted.map((leg, i) => (
          <RouteLegCard
            key={leg.id}
            leg={leg}
            index={i}
            isLast={i === sorted.length - 1}
          />
        ))}
      </div>
    </div>
  );
}