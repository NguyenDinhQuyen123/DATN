"use client";

import React from "react";
import { ShipmentRoute } from "../../types/shipment.type";
import { MapPin, Truck, User, Clock, CheckCircle2, CircleDot } from "lucide-react";

interface Props {
  routes: ShipmentRoute[];
}

const formatDate = (d?: string) =>
  d ? new Date(d).toLocaleString("vi-VN", { dateStyle: "short", timeStyle: "short" }) : null;

const getVehicleIcon = (type: string) => {
  const t = type?.toUpperCase() || "";
  if (t.includes("MOTORCYCLE") || t.includes("BIKE")) return "🛵";
  if (t.includes("CAR") || t.includes("VAN")) return "🚗";
  if (t.includes("TRUCK")) return "🚚";
  if (t.includes("PLANE") || t.includes("AIR")) return "✈️";
  return "🚛";
};

const getVehicleName = (type: string, displayName?: string) => {
  if (displayName) return displayName;
  const t = type?.toUpperCase() || "";
  if (t.includes("MOTORCYCLE")) return "Xe máy";
  if (t.includes("CAR")) return "Ô tô";
  if (t.includes("VAN")) return "Xe tải nhỏ";
  if (t.includes("TRUCK")) return "Xe tải";
  if (t.includes("PLANE")) return "Máy bay";
  return type || "Không xác định";
};

export default function ShipmentRouteCard({ routes }: Props) {
  if (!routes || routes.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-50">
          <span className="text-gray-500">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
            </svg>
          </span>
          <h2 className="font-bold text-gray-800 text-base">Lộ trình vận chuyển</h2>
        </div>
        <div className="flex flex-col items-center justify-center py-8 text-gray-400">
          <MapPin className="w-8 h-8 mb-2 opacity-40" />
          <p className="text-sm">Chưa có lộ trình vận chuyển</p>
        </div>
      </div>
    );
  }

  const sorted = [...routes].sort((a, b) => a.legNumber - b.legNumber);
  const completedCount = sorted.filter((r) => r.actualArrivalAt).length;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
      <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-50">
        <span className="text-gray-500">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
          </svg>
        </span>
        <h2 className="font-bold text-gray-800 text-base">Lộ trình vận chuyển</h2>
        <div className="ml-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-600 border border-indigo-100">
            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
            {completedCount}/{sorted.length} chặng hoàn thành
          </span>
        </div>
      </div>

      <div className="space-y-0">
        {sorted.map((route, idx) => {
          const isCompleted = !!route.actualArrivalAt;
          const isInProgress = !!route.departedAt && !isCompleted;
          const isLast = idx === sorted.length - 1;

          return (
            <div key={route.id} className="relative">
              {/* Vertical connector line */}
              {!isLast && (
                <div
                  className={`absolute left-[15px] top-8 bottom-0 w-0.5 ${
                    isCompleted ? "bg-emerald-300" : "bg-gray-200"
                  }`}
                />
              )}

              <div className="flex gap-4 pb-6">
                {/* Timeline indicator */}
                <div className="flex flex-col items-center">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all ${
                      isCompleted
                        ? "bg-emerald-500 border-emerald-500 text-white shadow-sm"
                        : isInProgress
                        ? "bg-indigo-500 border-indigo-500 text-white shadow-sm animate-pulse"
                        : "bg-white border-gray-300 text-gray-400"
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : isInProgress ? (
                      <CircleDot className="w-4 h-4" />
                    ) : (
                      route.legNumber
                    )}
                  </div>
                </div>

                {/* Route card */}
                <div
                  className={`flex-1 rounded-xl border p-4 transition-all ${
                    isInProgress
                      ? "bg-indigo-50/50 border-indigo-200 shadow-sm"
                      : isCompleted
                      ? "bg-white border-gray-100"
                      : "bg-gray-50/50 border-gray-100"
                  }`}
                >
                  {/* Header */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700">
                        Chặng {route.legNumber}
                      </span>
                      <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">
                        {isCompleted ? "Hoàn thành" : isInProgress ? "Đang vận chuyển" : "Chờ khởi hành"}
                      </span>
                    </div>
                    <span className="text-sm">
                      {getVehicleIcon(route.vehicleType)} {getVehicleName(route.vehicleType, route.vehicleTypeDisplayName)}
                    </span>
                  </div>

                  {/* Origin -> Destination */}
                  <div className="space-y-2 mb-3">
                    <div className="flex items-start gap-2">
                      <span className="text-emerald-500 mt-0.5">
                        <CircleDot className="w-4 h-4" />
                      </span>
                      <div>
                        <div className="text-xs text-gray-400 font-medium">Xuất phát</div>
                        <div className={`text-sm font-semibold ${isCompleted ? "text-gray-600" : "text-gray-800"}`}>
                          {route.originPostOfficeName || route.originAddress || "Không xác định"}
                        </div>
                      </div>
                    </div>

                    {/* Arrow */}
                    <div className="flex items-center gap-2 ml-2">
                      <div className={`w-0.5 h-4 ${isCompleted ? "bg-emerald-300" : "bg-gray-200"}`} />
                      <svg className={`w-4 h-4 ${isCompleted ? "text-emerald-400" : "text-gray-300"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                      </svg>
                      <div className={`w-0.5 h-4 ${isCompleted ? "bg-emerald-300" : "bg-gray-200"}`} />
                    </div>

                    <div className="flex items-start gap-2">
                      <span className="text-red-500 mt-0.5">
                        <MapPin className="w-4 h-4" />
                      </span>
                      <div>
                        <div className="text-xs text-gray-400 font-medium">Điểm đến</div>
                        <div className={`text-sm font-semibold ${isInProgress ? "text-indigo-700" : "text-gray-800"}`}>
                          {route.destinationPostOfficeName || route.destinationAddress || "Không xác định"}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Driver & timing */}
                  <div className="flex flex-wrap gap-3 pt-2 border-t border-gray-100">
                    {route.driverName && (
                      <div className="flex items-center gap-1.5 text-xs text-gray-500">
                        <User className="w-3.5 h-3.5" />
                        <span className="font-medium">{route.driverName}</span>
                        {route.driverPhone && (
                          <span className="text-gray-400">({route.driverPhone})</span>
                        )}
                      </div>
                    )}
                    {route.departedAt && (
                      <div className="flex items-center gap-1.5 text-xs text-indigo-600 font-medium">
                        <Clock className="w-3.5 h-3.5" />
                        Khởi hành: {formatDate(route.departedAt)}
                      </div>
                    )}
                    {route.actualArrivalAt && (
                      <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Đến: {formatDate(route.actualArrivalAt)}
                      </div>
                    )}
                    {route.estimatedArrivalAt && !isCompleted && (
                      <div className="flex items-center gap-1.5 text-xs text-amber-600 font-medium">
                        <Clock className="w-3.5 h-3.5" />
                        Dự kiến đến: {formatDate(route.estimatedArrivalAt)}
                      </div>
                    )}
                  </div>

                  {/* Notes */}
                  {route.notes && (
                    <div className="mt-2 pt-2 border-t border-gray-100">
                      <p className="text-xs text-gray-400 italic">{route.notes}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
