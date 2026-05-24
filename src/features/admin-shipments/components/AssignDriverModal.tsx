"use client";

import { useEffect, useRef, useState } from "react";
import { Truck, RefreshCw, UserCheck } from "lucide-react";
import FormModal from "@/src/shared/components/ui/form-modal";
import DriverPicker from "./DriverPicker";
import { Driver } from "../types/shipment.type";

interface AssignDriverModalProps {
  open: boolean;
  onClose: () => void;
  mode: "assign" | "reassign";
  trackingCode: string;
  currentDriverName?: string;
  drivers: Driver[];
  isLoadingDrivers: boolean;
  onConfirm: (driverId: string) => void;
  isPending: boolean;
}

export default function AssignDriverModal({
  open,
  onClose,
  mode,
  trackingCode,
  currentDriverName,
  drivers,
  isLoadingDrivers,
  onConfirm,
  isPending,
}: AssignDriverModalProps) {
  const [selectedDriverId, setSelectedDriverId] = useState<string | null>(null);
  const [searchKw, setSearchKw] = useState("");

  // Reset on open
  useEffect(() => {
    if (!open) {
      setSelectedDriverId(null);
      setSearchKw("");
    }
  }, [open]);

  const selectedDriver = drivers.find((d) => d.id === selectedDriverId);
  const filteredDrivers = drivers.filter((d) => {
    if (!searchKw) return true;
    const kw = searchKw.toLowerCase();
    return (
      d.fullName.toLowerCase().includes(kw) ||
      d.phone?.toLowerCase().includes(kw) ||
      d.vehicleLicensePlate?.toLowerCase().includes(kw)
    );
  });

  const handleConfirm = () => {
    if (!selectedDriverId) return;
    onConfirm(selectedDriverId);
  };

  const footer = (
    <>
      <button
        onClick={onClose}
        disabled={isPending}
        className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50"
      >
        Huỷ
      </button>
      <button
        onClick={handleConfirm}
        disabled={!selectedDriverId || isPending}
        className="inline-flex items-center gap-2 rounded-xl bg-blue-500 px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-600 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isPending ? (
          <>
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/50 border-t-white" />
            Đang xử lý...
          </>
        ) : mode === "reassign" ? (
          <>
            <RefreshCw className="h-4 w-4" />
            Chuyển giao
          </>
        ) : (
          <>
            <UserCheck className="h-4 w-4" />
            Phân công
          </>
        )}
      </button>
    </>
  );

  return (
    <FormModal
      open={open}
      onClose={onClose}
      title={mode === "reassign" ? "Chuyển giao tài xế" : "Phân công tài xế"}
      subtitle={`Vận đơn: ${trackingCode}`}
      icon={<Truck className="h-4 w-4" />}
      footer={footer}
      maxWidth="max-w-md"
    >
      {mode === "reassign" && currentDriverName && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm">
          <p className="text-amber-700">
            <span className="font-semibold">Tài xế hiện tại:</span>{" "}
            {currentDriverName} — sẽ bị thay thế.
          </p>
        </div>
      )}

      {/* Search */}
      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">
          Tìm kiếm tài xế
        </label>
        <input
          type="text"
          value={searchKw}
          onChange={(e) => setSearchKw(e.target.value)}
          placeholder="Tên, SĐT, biển số xe..."
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-800 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 hover:border-slate-300"
        />
      </div>

      {/* Driver list */}
      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">
          Tài xế ({filteredDrivers.length})
        </label>

        <div className="max-h-64 space-y-1 overflow-y-auto rounded-xl border border-slate-200 bg-white">
          {isLoadingDrivers ? (
            <div className="flex flex-col items-center gap-2 py-8 text-slate-400">
              <div className="h-6 w-6 animate-spin rounded-full border-2 border-slate-300 border-t-blue-500" />
              <p className="text-sm">Đang tải danh sách tài xế...</p>
            </div>
          ) : filteredDrivers.length === 0 ? (
            <div className="flex flex-col items-center gap-1 py-8 text-slate-400">
              <Truck className="h-8 w-8 opacity-30" />
              <p className="text-sm">Không tìm thấy tài xế</p>
            </div>
          ) : (
            filteredDrivers.map((driver) => {
              const isSelected = driver.id === selectedDriverId;
              return (
                <button
                  key={driver.id}
                  type="button"
                  onClick={() => setSelectedDriverId(isSelected ? null : driver.id)}
                  className={`flex w-full items-start gap-3 px-3 py-2.5 text-left transition ${
                    isSelected ? "bg-blue-50" : "hover:bg-slate-50"
                  }`}
                >
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                      isSelected ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {driver.fullName.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-800">{driver.fullName}</p>
                    <p className="text-xs text-slate-500">{driver.phone ?? "—"}</p>
                    <div className="mt-1 flex flex-wrap items-center gap-2">
                      {driver.vehicleType && (
                        <span className="inline-flex items-center gap-0.5 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-600">
                          <Truck className="h-2.5 w-2.5" />
                          {driver.vehicleType}
                        </span>
                      )}
                      {driver.vehicleLicensePlate && (
                        <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-mono font-semibold text-blue-700">
                          {driver.vehicleLicensePlate}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1 shrink-0">
                    {driver.averageRating != null && (
                      <span className="text-xs font-semibold text-amber-500">
                        ★ {driver.averageRating.toFixed(1)}
                      </span>
                    )}
                    {isSelected && (
                      <span className="rounded bg-blue-600 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                        Đã chọn
                      </span>
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>

        {!selectedDriverId && (
          <p className="mt-1.5 text-xs text-slate-400">Chọn một tài xế để phân công.</p>
        )}
      </div>
    </FormModal>
  );
}
