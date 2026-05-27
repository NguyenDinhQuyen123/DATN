"use client";

import { useState } from "react";
import {
  Eye, Edit2, Trash2, UserPlus, UserX, RefreshCw, Zap, XCircle,
  Truck, Star, User, MapPin, Package,
} from "lucide-react";
import {
  Shipment,
  ShipmentPriority,
  ShipmentStatus,
  ShipmentType,
} from "../types/shipment.type";
import {
  STATUS_CONFIG,
  PRIORITY_CONFIG,
  TYPE_CONFIG,
  TERMINAL_STATUSES,
  ASSIGNABLE_STATUSES,
  DISPATCHABLE_STATUSES,
  SHOW_CANCEL_STATUSES,
} from "../constants/shipment.constant";

// ─── Small icon-only button ──────────────────────────────────────────────────

function IconBtn({
  onClick,
  title,
  variant = "default",
  disabled,
  children,
}: {
  onClick: () => void;
  title: string;
  variant?: "default" | "blue" | "green" | "amber" | "red" | "purple" | "orange";
  disabled?: boolean;
  children: React.ReactNode;
}) {
  const variants: Record<string, string> = {
    default: "border border-slate-200 text-slate-500 hover:bg-slate-100",
    blue:    "border border-blue-200 text-blue-600 hover:bg-blue-500 hover:text-white",
    green:   "border border-emerald-200 text-emerald-600 hover:bg-emerald-500 hover:text-white",
    amber:   "border border-amber-200 text-amber-600 hover:bg-amber-500 hover:text-white",
    red:     "border border-red-200 text-red-500 hover:bg-red-500 hover:text-white",
    purple:  "border border-violet-200 text-violet-600 hover:bg-violet-500 hover:text-white",
    orange:  "border border-orange-200 text-orange-600 hover:bg-orange-500 hover:text-white",
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={`flex h-7 w-7 items-center justify-center rounded-lg text-xs transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 ${variants[variant]}`}
    >
      {children}
    </button>
  );
}

// ─── Badges ────────────────────────────────────────────────────────────────

function StatusBadge({ status }: { status: ShipmentStatus }) {
  const c = STATUS_CONFIG[status];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${c.bg} ${c.text} ${c.border}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${c.dot}`} />
      {c.label}
    </span>
  );
}

function PriorityBadge({ priority }: { priority: ShipmentPriority }) {
  const c = PRIORITY_CONFIG[priority];
  return (
    <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold ${c.bg} ${c.text}`}>
      {c.label}
    </span>
  );
}

function TypeBadge({ type }: { type: ShipmentType }) {
  const c = TYPE_CONFIG[type];
  if (!c) return <span className="text-xs text-slate-500">{type}</span>;
  return (
    <span className="inline-flex items-center gap-1 text-xs text-slate-500">
      <span>{c.icon}</span>
      <span>{c.label}</span>
    </span>
  );
}

// ─── Skeleton ──────────────────────────────────────────────────────────────

function SkeletonRow() {
  return (
    <tr className="border-b border-slate-50">
      {[60, 160, 180, 140, 120, 100, 200].map((w, i) => (
        <td key={i} className="px-4 py-4">
          <div className="h-4 animate-pulse rounded-lg bg-slate-100" style={{ width: w }} />
        </td>
      ))}
    </tr>
  );
}

// ─── Driver info cell ──────────────────────────────────────────────────────

function DriverCell({ shipment }: { shipment: Shipment }) {
  if (shipment.assignedDriverName) {
    return (
      <div>
        <p className="text-sm font-medium text-slate-700">{shipment.assignedDriverName}</p>
        <p className="text-xs text-slate-400">{shipment.assignedDriverPhone ?? "—"}</p>
        {shipment.assignedDriverVehicleType && (
          <div className="mt-1 flex items-center gap-1 text-xs text-slate-400">
            <Truck className="h-3 w-3" />
            <span>{shipment.assignedDriverVehicleType}</span>
            {shipment.assignedDriverVehiclePlate && (
              <span className="font-mono font-semibold text-blue-600">{shipment.assignedDriverVehiclePlate}</span>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <span className="inline-flex rounded-lg bg-slate-100 px-2 py-1 text-xs text-slate-400">
      Chưa phân công
    </span>
  );
}

// ─── Main table ────────────────────────────────────────────────────────────

interface Props {
  data: Shipment[];
  isLoading: boolean;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onAssign: (shipment: Shipment) => void;
  onUnassign: (shipment: Shipment) => void;
  onReassign: (shipment: Shipment) => void;
  onDispatch: (shipment: Shipment) => void;
  onCancel: (shipment: Shipment) => void;
  isAssigning?: boolean;
  isDispatching?: boolean;
  isUnassigning?: boolean;
  isReassigning?: boolean;
  isCancelling?: boolean;
}

export default function AdminShipmentTable({
  data,
  isLoading,
  onEdit,
  onDelete,
  onAssign,
  onUnassign,
  onReassign,
  onDispatch,
  onCancel,
  isAssigning,
  isDispatching,
  isUnassigning,
  isReassigning,
  isCancelling,
}: Props) {
  const isAnyPending = isAssigning || isDispatching || isUnassigning || isReassigning || isCancelling;

  if (isLoading) {
    return (
      <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white">
              {["#", "Mã vận đơn", "Người gửi → nhận", "Tài xế", "Loại / Ưu tiên", "Trạng thái", "Phí", "Hành động"].map((h) => (
                <th key={h} className="px-4 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>{Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} />)}</tbody>
        </table>
      </div>
    );
  }

  if (!data.length) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white py-20 text-slate-400">
        <Package className="mb-3 h-12 w-12 opacity-30" />
        <p className="text-sm font-medium">Chưa có vận đơn nào</p>
        <p className="mt-1 text-xs opacity-70">Tạo vận đơn đầu tiên để bắt đầu</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-100 bg-white shadow-sm">
      <table className="w-full min-w-[1000px]">
        <thead>
          <tr className="border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white">
            {["#", "Mã vận đơn", "Người gửi → nhận", "Tài xế", "Loại / Ưu tiên", "Trạng thái", "Phí", "Hành động"].map((h) => (
              <th key={h} className="px-4 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {data.map((item, i) => {
            console.log("Rendering row for shipment:", item);
            const isTerminal = TERMINAL_STATUSES.includes(item.status);
            const canAssign = !isTerminal && ASSIGNABLE_STATUSES.includes(item.status) && !item.assignedTo;
            const canDispatch = !isTerminal && DISPATCHABLE_STATUSES.includes(item.status) && !item.assignedTo;
            const canReassign = !isTerminal && item.assignedTo;
            const canUnassign = !isTerminal && item.assignedTo && ASSIGNABLE_STATUSES.includes(item.status);
            const canCancel = !isTerminal && SHOW_CANCEL_STATUSES.includes(item.status);

            return (
              <tr key={item.id} className="group transition-colors hover:bg-blue-50/20">
                {/* Index */}
                <td className="px-4 py-4">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-500">
                    {i + 1}
                  </span>
                </td>

                {/* Tracking code */}
                <td className="px-4 py-4">
                  <p
                    className="cursor-pointer font-mono text-sm font-bold text-blue-600 hover:underline"
                    onClick={() => window.location.href = `/admin/shipments/${item.id}`}
                  >
                    {item.trackingCode}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400">
                    {new Date(item.createdAt).toLocaleDateString("vi-VN")}
                  </p>
                  {item.isOverdue && (
                    <span className="mt-0.5 inline-flex items-center gap-1 rounded bg-red-50 px-1.5 py-0.5 text-[10px] font-semibold text-red-600">
                      Quá hạn
                    </span>
                  )}
                </td>

                {/* Sender → Receiver */}
                <td className="px-4 py-4">
                  <div className="flex flex-col gap-1 max-w-[200px]">
                    <div className="flex items-center gap-1.5 text-xs">
                      <User className="h-3 w-3 shrink-0 text-slate-400" />
                      <span className="font-medium text-slate-700 truncate">{item.senderName}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-slate-400">
                      <MapPin className="h-3 w-3 shrink-0" />
                      <span className="truncate">{item.senderAddress}</span>
                    </div>
                    <div className="my-0.5 flex items-center gap-1 text-slate-300">
                      <div className="h-px flex-1 bg-slate-100" />
                      <span className="text-[10px]">→</span>
                      <div className="h-px flex-1 bg-slate-100" />
                    </div>
                    <div className="flex items-center gap-1.5 text-xs">
                      <User className="h-3 w-3 shrink-0 text-slate-400" />
                      <span className="font-medium text-slate-700 truncate">{item.receiverName}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-slate-400">
                      <MapPin className="h-3 w-3 shrink-0" />
                      <span className="truncate">{item.receiverAddress}</span>
                    </div>
                  </div>
                </td>

                {/* Driver */}
                <td className="px-4 py-4">
                  <DriverCell shipment={item} />
                </td>

                {/* Type + Priority */}
                <td className="px-4 py-4">
                  <div className="flex flex-col gap-1.5">
                    <TypeBadge type={item.productType ?? item.packageCount ? "PARCEL" : "PARCEL"} />
                    <span className="text-xs text-slate-400">{item.weightKg} kg</span>
                  </div>
                </td>

                {/* Status */}
                <td className="px-4 py-4">
                  <div className="flex flex-col gap-1.5">
                    <StatusBadge status={item.status} />
                    {item.failedAttempts > 0 && (
                      <span className="text-xs text-red-500">
                        Thất bại {item.failedAttempts} lần
                      </span>
                    )}
                  </div>
                </td>

                {/* Fee */}
                <td className="px-4 py-4">
                  <p className="text-sm font-bold text-slate-800">
                    {item.shippingFee.toLocaleString("vi-VN")}₫
                  </p>
                  {item.codAmount && item.codAmount > 0 && (
                    <p className="text-xs text-amber-600">
                      COD: {item.codAmount.toLocaleString("vi-VN")}₫
                    </p>
                  )}
                </td>

                {/* Actions */}
                <td className="px-4 py-4">
                  <div className="flex flex-col items-start gap-1.5">
                    {/* Row 1: View + Edit + Delete */}
                    <div className="flex items-center gap-1">
                      <IconBtn
                        onClick={() => window.location.href = `/admin/shipments/${item.id}`}
                        title="Xem chi tiết"
                        variant="default"
                      >
                        <Eye className="h-3.5 w-3.5" />
                      </IconBtn>

                      {!isTerminal && (
                        <IconBtn
                          onClick={() => onEdit(item.id)}
                          title="Sửa"
                          variant="blue"
                        >
                          <Edit2 className="h-3 w-3" />
                        </IconBtn>
                      )}

                      <IconBtn
                        onClick={() => onDelete(item.id)}
                        title="Xoá"
                        variant="red"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </IconBtn>
                    </div>

                    {/* Row 2: Assign / Dispatch / Reassign / Unassign / Cancel */}
                    {!isTerminal && (
                      <div className="flex flex-wrap items-center gap-1">
                        {/* Assign */}
                        {canAssign && (
                          <IconBtn
                            onClick={() => onAssign(item)}
                            title="Phân công tài xế"
                            variant="green"
                            disabled={isAnyPending}
                          >
                            <UserPlus className="h-3 w-3" />
                          </IconBtn>
                        )}

                        {/* Auto-dispatch */}
                        {canDispatch && (
                          <IconBtn
                            onClick={() => onDispatch(item)}
                            title="Tự động điều phối"
                            variant="amber"
                            disabled={isAnyPending}
                          >
                            <Zap className="h-3 w-3" />
                          </IconBtn>
                        )}

                        {/* Reassign */}
                        {canReassign && (
                          <IconBtn
                            onClick={() => onReassign(item)}
                            title="Chuyển tài xế"
                            variant="purple"
                            disabled={isAnyPending}
                          >
                            <RefreshCw className="h-3 w-3" />
                          </IconBtn>
                        )}

                        {/* Unassign */}
                        {canUnassign && (
                          <IconBtn
                            onClick={() => onUnassign(item)}
                            title="Huỷ phân công"
                            variant="orange"
                            disabled={isAnyPending}
                          >
                            <UserX className="h-3 w-3" />
                          </IconBtn>
                        )}

                        {/* Cancel */}
                        {canCancel && (
                          <IconBtn
                            onClick={() => onCancel(item)}
                            title="Huỷ vận đơn"
                            variant="red"
                            disabled={isAnyPending}
                          >
                            <XCircle className="h-3 w-3" />
                          </IconBtn>
                        )}
                      </div>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
