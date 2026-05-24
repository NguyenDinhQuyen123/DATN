"use client";

import { Package, Edit2, Trash2, MapPin, User, Star, Eye } from "lucide-react";
import { Shipment, ShipmentPriority, ShipmentStatus, ShipmentType } from "../types/shipment.type";
import { STATUS_CONFIG, PRIORITY_CONFIG, TYPE_CONFIG } from "../constants/shipment.constant";
import { useRouter } from "next/navigation";

interface Props {
  data: Shipment[];
  isLoading: boolean;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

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
  return (
    <span className="inline-flex items-center gap-1 text-xs text-slate-500">
      <span>{c.icon}</span>
      <span>{c.label}</span>
    </span>
  );
}

function SkeletonRow() {
  return (
    <tr className="border-b border-slate-50">
      {[60, 160, 160, 140, 120, 140, 100, 140].map((w, i) => (
        <td key={i} className="px-4 py-4">
          <div className="h-4 animate-pulse rounded-lg bg-slate-100" style={{ width: w }} />
        </td>
      ))}
    </tr>
  );
}

export default function AdminShipmentTable({ data, isLoading, onEdit, onDelete }: Props) {
  const router = useRouter();

  if (isLoading) {
    return (
      <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white">
              {["#", "Mã vận đơn", "Người gửi → nhận", "Shipper", "Loại / Ưu tiên", "Trạng thái", "Phí", "Hành động"].map((h) => (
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
      <table className="w-full min-w-[900px]">
        <thead>
          <tr className="border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white">
            {["#", "Mã vận đơn", "Người gửi → nhận", "Shipper", "Loại / Ưu tiên", "Trạng thái", "Phí", "Hành động"].map((h) => (
              <th key={h} className="px-4 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {data.map((item, i) => (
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
                  onClick={() => router.push(`/admin/shipments/${item.id}`)}
                >
                  {item.trackingCode}
                </p>
                <p className="mt-0.5 text-xs text-slate-400">{new Date(item.createdAt).toLocaleDateString("vi-VN")}</p>
              </td>

              {/* Sender → Receiver */}
              <td className="px-4 py-4">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-1.5 text-xs">
                    <User className="h-3 w-3 text-slate-400" />
                    <span className="font-medium text-slate-700">{item.sender}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <MapPin className="h-3 w-3" />
                    <span className="max-w-[160px] truncate">{item.senderAddr}</span>
                  </div>
                  <div className="my-0.5 flex items-center gap-1 text-slate-300">
                    <div className="h-px flex-1 bg-slate-100" />
                    <span className="text-[10px]">→</span>
                    <div className="h-px flex-1 bg-slate-100" />
                  </div>
                  <div className="flex items-center gap-1.5 text-xs">
                    <User className="h-3 w-3 text-slate-400" />
                    <span className="font-medium text-slate-700">{item.receiver}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <MapPin className="h-3 w-3" />
                    <span className="max-w-[160px] truncate">{item.receiverAddr}</span>
                  </div>
                </div>
              </td>

              {/* Shipper */}
              <td className="px-4 py-4">
                {item.shipper ? (
                  <div>
                    <p className="text-sm font-medium text-slate-700">{item.shipper.name}</p>
                    <p className="text-xs text-slate-400">{item.shipper.phone}</p>
                    <div className="mt-1 flex items-center gap-1 text-xs text-amber-500">
                      <Star className="h-3 w-3 fill-amber-400" />
                      <span className="font-semibold">{item.shipper.rating}</span>
                      <span className="text-slate-400">({item.shipper.deliveries} đơn)</span>
                    </div>
                  </div>
                ) : (
                  <span className="inline-flex rounded-lg bg-slate-100 px-2 py-1 text-xs text-slate-400">
                    Chưa phân công
                  </span>
                )}
              </td>

              {/* Type + Priority */}
              <td className="px-4 py-4">
                <div className="flex flex-col gap-1.5">
                  <TypeBadge type={item.type} />
                  <PriorityBadge priority={item.priority} />
                  <span className="text-xs text-slate-400">{item.weight} kg</span>
                </div>
              </td>

              {/* Status */}
              <td className="px-4 py-4">
                <StatusBadge status={item.status} />
              </td>

              {/* Fee */}
              <td className="px-4 py-4">
                <p className="text-sm font-bold text-slate-800">
                  {item.fee.toLocaleString("vi-VN")}₫
                </p>
                {item.codAmount && (
                  <p className="text-xs text-amber-600">
                    COD: {item.codAmount.toLocaleString("vi-VN")}₫
                  </p>
                )}
              </td>

              {/* Actions */}
              <td className="px-4 py-4">
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => router.push(`/admin/shipments/${item.id}`)}
                    className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:bg-slate-100"
                    title="Xem chi tiết"
                  >
                    <Eye className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => onEdit(item.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1.5 text-xs font-semibold text-blue-700 transition hover:border-blue-500 hover:bg-blue-500 hover:text-white active:scale-95"
                  >
                    <Edit2 className="h-3 w-3" />
                    Sửa
                  </button>
                  <button
                    onClick={() => onDelete(item.id)}
                    className="flex h-7 w-7 items-center justify-center rounded-lg border border-red-200 bg-red-50 text-red-600 transition hover:bg-red-500 hover:text-white active:scale-95"
                    title="Xoá"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}