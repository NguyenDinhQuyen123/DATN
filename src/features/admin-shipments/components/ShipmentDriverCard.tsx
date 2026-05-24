"use client";

import { Shipment } from "../types/shipment.type";
import {
  Truck, Phone, MapPin, Star, Package, ShieldCheck, Hash,
} from "lucide-react";

interface Props {
  shipment: Shipment;
}

export default function ShipmentDriverCard({ shipment }: Props) {
  const hasDriver = !!shipment.assignedTo;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-4">
        <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${hasDriver ? "bg-blue-50" : "bg-slate-100"}`}>
          <Truck className={`h-4 w-4 ${hasDriver ? "text-blue-500" : "text-slate-400"}`} />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-slate-700">Tài xế</h3>
          <p className="text-xs text-slate-400">
            {hasDriver ? shipment.assignedDriverName : "Chưa phân công"}
          </p>
        </div>
      </div>

      <div className="divide-y divide-slate-50 px-5 py-4">
        {!hasDriver ? (
          <div className="flex flex-col items-center gap-3 py-6 text-center text-slate-400">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100">
              <Truck className="h-6 w-6 text-slate-300" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">Chưa có tài xế</p>
              <p className="mt-1 text-xs">Vận đơn chưa được phân công giao hàng</p>
            </div>
          </div>
        ) : (
          <>
            {/* Driver info */}
            <div className="flex items-start gap-3 py-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-blue-600 text-lg font-bold text-white shadow-sm">
                {(shipment.assignedDriverName ?? "?").charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-slate-800">{shipment.assignedDriverName}</p>
                {shipment.assignedDriverPhone && (
                  <a
                    href={`tel:${shipment.assignedDriverPhone}`}
                    className="mt-1 flex items-center gap-1 text-xs text-blue-600 hover:underline"
                  >
                    <Phone className="h-3 w-3" />
                    {shipment.assignedDriverPhone}
                  </a>
                )}
              </div>
            </div>

            {/* Vehicle info */}
            {(shipment.assignedDriverVehicleType || shipment.assignedDriverVehiclePlate) && (
              <div className="flex flex-wrap gap-3 py-3">
                {shipment.assignedDriverVehicleType && (
                  <div className="flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs text-slate-600">
                    <Truck className="h-3 w-3" />
                    {shipment.assignedDriverVehicleType}
                  </div>
                )}
                {shipment.assignedDriverVehiclePlate && (
                  <div className="flex items-center gap-1.5 rounded-lg bg-blue-50 px-2.5 py-1.5 text-xs font-mono font-bold text-blue-700">
                    <Hash className="h-3 w-3" />
                    {shipment.assignedDriverVehiclePlate}
                  </div>
                )}
              </div>
            )}

            {/* Zone */}
            {shipment.assignedDriverZone && (
              <div className="flex items-center gap-1.5 py-3 text-sm text-slate-500">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                <span>Khu vực: {shipment.assignedDriverZone}</span>
              </div>
            )}

            {/* Driver location (if available) */}
            {(shipment.driverLatitude != null && shipment.driverLongitude != null) && (
              <div className="flex items-center gap-1.5 py-3 text-sm text-emerald-600">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                <span>
                  Vị trí: {shipment.driverLatitude.toFixed(5)}, {shipment.driverLongitude.toFixed(5)}
                </span>
              </div>
            )}
          </>
        )}

        {/* Current post office */}
        {shipment.currentPostOfficeName && (
          <div className="flex items-start gap-2 py-3">
            <Package className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
            <div>
              <p className="text-xs text-slate-400">Bưu cục hiện tại</p>
              <p className="text-sm font-medium text-slate-700">{shipment.currentPostOfficeName}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
