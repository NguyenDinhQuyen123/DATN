"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Star, Truck, Search, UserCheck } from "lucide-react";
import { Driver } from "../types/shipment.type";

interface DriverPickerProps {
  value: string | null;
  onChange: (driverId: string | null) => void;
  drivers: Driver[];
  isLoading?: boolean;
  error?: string;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
}

function DriverSkeleton() {
  return (
    <div className="flex items-center gap-3 px-3 py-2">
      <div className="h-9 w-9 shrink-0 animate-pulse rounded-full bg-slate-200" />
      <div className="flex-1 space-y-1.5">
        <div className="h-3.5 w-28 animate-pulse rounded bg-slate-200" />
        <div className="h-3 w-20 animate-pulse rounded bg-slate-100" />
      </div>
    </div>
  );
}

export default function DriverPicker({
  value,
  onChange,
  drivers,
  isLoading,
  error,
  label = "Tài xế",
  placeholder = "Chọn tài xế...",
  disabled,
}: DriverPickerProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const selected = drivers.find((d) => d.id === value);

  const filtered = drivers.filter((d) => {
    if (!search) return true;
    const kw = search.toLowerCase();
    return (
      d.fullName.toLowerCase().includes(kw) ||
      d.phone?.toLowerCase().includes(kw) ||
      d.vehicleLicensePlate?.toLowerCase().includes(kw) ||
      d.deliveryZone?.toLowerCase().includes(kw)
    );
  });

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    if (open) document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  // Focus search when opened
  useEffect(() => {
    if (open) {
      setTimeout(() => searchRef.current?.focus(), 50);
    } else {
      setSearch("");
    }
  }, [open]);

  return (
    <div ref={containerRef} className="relative w-full">
      {label && (
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">
          {label}
        </label>
      )}

      {/* Trigger */}
      <button
        type="button"
        disabled={disabled || isLoading}
        onClick={() => !disabled && !isLoading && setOpen((p) => !p)}
        className={`
          flex w-full items-center gap-2 rounded-xl border px-4 py-2.5 text-sm
          text-left transition focus:ring-2 focus:ring-blue-100
          ${disabled || isLoading
            ? "cursor-not-allowed border-slate-200 bg-slate-50 text-slate-400"
            : open
              ? "border-blue-400 bg-blue-50 text-slate-800"
              : "border-slate-200 bg-slate-50 text-slate-800 hover:border-slate-300"
          }
        `}
      >
        {isLoading ? (
          <>
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-blue-500" />
            <span className="text-slate-400">Đang tải tài xế...</span>
          </>
        ) : selected ? (
          <>
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700">
              <UserCheck className="h-4 w-4" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium truncate">{selected.fullName}</p>
              <p className="text-xs text-slate-500 truncate">
                {selected.phone} {selected.vehicleType ? `· ${selected.vehicleType}` : ""}
              </p>
            </div>
            {selected.averageRating != null && (
              <div className="flex items-center gap-0.5 shrink-0 text-amber-500">
                <Star className="h-3 w-3 fill-amber-400" />
                <span className="text-xs font-semibold">{selected.averageRating.toFixed(1)}</span>
              </div>
            )}
          </>
        ) : (
          <>
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-400">
              <Truck className="h-4 w-4" />
            </div>
            <span className="flex-1 text-slate-400">{placeholder}</span>
          </>
        )}
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {/* Error */}
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}

      {/* Dropdown */}
      {open && (
        <div className="absolute z-50 mt-1 w-full rounded-xl border border-slate-200 bg-white shadow-xl">
          {/* Search */}
          <div className="flex items-center gap-2 border-b border-slate-100 px-3 py-2">
            <Search className="h-4 w-4 shrink-0 text-slate-400" />
            <input
              ref={searchRef}
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm tài xế, SĐT, biển số..."
              className="flex-1 text-sm text-slate-800 outline-none placeholder:text-slate-400"
            />
          </div>

          {/* List */}
          <div className="max-h-64 overflow-y-auto py-1">
            {isLoading ? (
              <>
                <DriverSkeleton />
                <DriverSkeleton />
              </>
            ) : filtered.length === 0 ? (
              <div className="flex flex-col items-center gap-1 py-6 text-slate-400">
                <Truck className="h-8 w-8 opacity-30" />
                <p className="text-sm">Không có tài xế nào</p>
              </div>
            ) : (
              <>
                {/* Clear option */}
                <button
                  type="button"
                  onClick={() => { onChange(null); setOpen(false); }}
                  className="flex w-full items-center gap-3 px-3 py-2.5 text-sm text-slate-500 hover:bg-red-50 hover:text-red-600 transition"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100">
                    <span className="text-base">✕</span>
                  </div>
                  <span>Huỷ chọn / Bỏ phân công</span>
                </button>
                <div className="my-1 h-px bg-slate-100" />

                {filtered.map((driver) => (
                  <button
                    key={driver.id}
                    type="button"
                    onClick={() => { onChange(driver.id); setOpen(false); }}
                    className={`flex w-full items-start gap-3 px-3 py-2.5 text-left transition ${
                      driver.id === value
                        ? "bg-blue-50"
                        : "hover:bg-slate-50"
                    }`}
                  >
                    <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                      driver.id === value ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-600"
                    }`}>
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
                        {driver.deliveryZone && (
                          <span className="text-[10px] text-slate-400">{driver.deliveryZone}</span>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1 shrink-0">
                      {driver.averageRating != null && (
                        <div className="flex items-center gap-0.5 text-amber-500">
                          <Star className="h-3 w-3 fill-amber-400" />
                          <span className="text-xs font-semibold">{driver.averageRating.toFixed(1)}</span>
                        </div>
                      )}
                      {driver.completedDeliveries != null && (
                        <span className="text-[10px] text-slate-400">{driver.completedDeliveries} đơn</span>
                      )}
                      {driver.id === value && (
                        <span className="rounded bg-blue-600 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                          Đã chọn
                        </span>
                      )}
                    </div>
                  </button>
                ))}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
