"use client";

import { Building2, Edit2, Trash2, MapPin, Phone } from "lucide-react";
import { PostOffice, PostOfficeStatus } from "../types/postOffice.type";

interface Props {
  data: PostOffice[];
  isLoading: boolean;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

const STATUS_MAP: Record<PostOfficeStatus, { label: string; dot: string; bg: string; text: string }> = {
  ACTIVE:      { label: "Hoạt động",  dot: "bg-emerald-500", bg: "bg-emerald-50", text: "text-emerald-700" },
  INACTIVE:    { label: "Ngừng HĐ",  dot: "bg-slate-400",   bg: "bg-slate-100",  text: "text-slate-600"  },
  MAINTENANCE: { label: "Bảo trì",   dot: "bg-amber-500",   bg: "bg-amber-50",   text: "text-amber-700"  },
};

const PROVINCE_COLORS: Record<string, string> = {
  "TP.HCM":  "bg-rose-50 text-rose-700 border-rose-200",
  "Hà Nội":  "bg-blue-50 text-blue-700 border-blue-200",
  "Đà Nẵng": "bg-teal-50 text-teal-700 border-teal-200",
  "Cần Thơ": "bg-violet-50 text-violet-700 border-violet-200",
};

function StatusBadge({ status }: { status: PostOfficeStatus }) {
  const s = STATUS_MAP[status];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${s.bg} ${s.text}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
      {s.label}
    </span>
  );
}

function SkeletonRow() {
  return (
    <tr className="border-b border-slate-50">
      {[48, 180, 140, 120, 100, 160].map((w, i) => (
        <td key={i} className="px-4 py-4">
          <div className={`h-4 animate-pulse rounded-lg bg-slate-100`} style={{ width: w }} />
        </td>
      ))}
    </tr>
  );
}

// Parse "street, wardName" suffix from address field
function parseAddress(address?: string): { street: string; ward: string } {
  if (!address) return { street: "", ward: "" };
  const idx = address.lastIndexOf(",");
  if (idx < 0) return { street: address, ward: "" };
  return {
    street: address.slice(0, idx).trim(),
    ward:   address.slice(idx + 1).trim(),
  };
}

export default function AdminPostOfficeTable({ data, isLoading, onEdit, onDelete }: Props) {
  if (isLoading) {
    return (
      <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white">
              {["#", "Bưu cục", "Địa chỉ", "Quận/Huyện", "Tỉnh/TP", "Trạng thái", "Hành động"].map((h) => (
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
        <Building2 className="mb-3 h-12 w-12 opacity-30" />
        <p className="text-sm font-medium">Chưa có bưu cục nào</p>
        <p className="mt-1 text-xs opacity-70">Thêm bưu cục đầu tiên để bắt đầu</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
      <table className="w-full">
        <thead>
          <tr className="border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white">
            {["#", "Bưu cục", "Địa chỉ", "Quận/Huyện", "Tỉnh/TP", "Trạng thái", "Hành động"].map((h) => (
              <th key={h} className="px-4 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {data.map((item, i) => {
            const { street, ward } = parseAddress(item.address);

            return (
              <tr key={item.id} className="group transition-colors hover:bg-blue-50/30">
                {/* Index */}
                <td className="px-4 py-4">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-500">
                    {i + 1}
                  </span>
                </td>

                {/* Name + code */}
                <td className="px-4 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-500 shadow-sm shadow-blue-200">
                      <Building2 className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{item.name}</p>
                      <span className="mt-0.5 inline-block rounded-md border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[11px] font-medium text-slate-500">
                        {item.code}
                      </span>
                    </div>
                  </div>
                </td>

                {/* Street address */}
                <td className="px-4 py-4">
                  <div className="flex items-start gap-1.5">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                    <p className="text-sm text-slate-700">{street || "—"}</p>
                  </div>
                  {item.phone && (
                    <div className="mt-1 flex items-center gap-1.5">
                      <Phone className="h-3 w-3 text-slate-300" />
                      <span className="text-xs text-slate-400">{item.phone}</span>
                    </div>
                  )}
                </td>

                {/* Ward / District */}
                <td className="px-4 py-4">
                  <span className="text-sm text-slate-700">{ward || "—"}</span>
                </td>

                {/* Province */}
                <td className="px-4 py-4">
                  <span className={`inline-flex items-center rounded-lg border px-2.5 py-1 text-xs font-semibold ${PROVINCE_COLORS[item.province ?? ""] ?? "bg-slate-50 text-slate-600 border-slate-200"}`}>
                    {item.province || "—"}
                  </span>
                </td>

                {/* Status */}
                <td className="px-4 py-4">
                  <StatusBadge status={item.status} />
                </td>

                {/* Actions */}
                <td className="px-4 py-4">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onEdit(item.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 transition hover:border-blue-500 hover:bg-blue-500 hover:text-white active:scale-95"
                    >
                      <Edit2 className="h-3 w-3" />
                      Sửa
                    </button>
                    <button
                      onClick={() => onDelete(item.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 transition hover:border-red-500 hover:bg-red-500 hover:text-white active:scale-95"
                    >
                      <Trash2 className="h-3 w-3" />
                      Xoá
                    </button>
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
