"use client";

import { useCallback, useEffect } from "react";

import { useState } from "react";
import { Package, Plus, Truck, CheckCircle, XCircle, Clock, AlertCircle } from "lucide-react";
import { useShipment } from "../hooks/useShipment";
import { ShipmentPriority, ShipmentStatus, ShipmentType } from "../types/shipment.type";
import { STATUS_CONFIG, PRIORITY_CONFIG, SHIPMENT_STATUSES, SHIPMENT_PRIORITIES, SHIPMENT_TYPES, TYPE_CONFIG } from "../constants/shipment.constant";
import { confirmDelete, showDeleteSuccess, showDeleteError } from "@/src/shared/utils/confirm-dialog";

import AdminShipmentSearch from "../components/AdminShipmentSearch";
import AdminShipmentTable from "../components/AdminShipmentTable";
import AdminShipmentPagination from "../components/AdminShipmentPagination";
import AdminShipmentFormModal from "../components/AdminShipmentFormModal";

export default function ShipmentPage() {
  const { useGetAll, useDelete } = useShipment();

  const [page, setPage]         = useState(1);
  const [search, setSearch]     = useState("");
  const [status, setStatus]     = useState<ShipmentStatus | "">("");
  const [priority, setPriority] = useState<ShipmentPriority | "">("");
  const [type, setType]         = useState<ShipmentType | "">("");

  const { data, isLoading } = useGetAll({ page, pageSize: 10, search, status, priority, type });
  const { mutate: deleteItem }  = useDelete();

  const [open, setOpen]     = useState(false);
  const [editId, setEditId] = useState<string | null>(null);

  const items      = data?.data ?? [];
  const pagination = data?.pagination;
  const total      = pagination?.totalCount ?? 0;

  const handleDelete = (id: string) =>
    confirmDelete(() => deleteItem(id, { onSuccess: showDeleteSuccess, onError: showDeleteError }));

  // Stats from current page data
  const delivered   = items.filter((s) => s.status === "DELIVERED").length;
  const inTransit   = items.filter((s) => ["IN_TRANSIT", "DELIVERING", "AT_POST", "PICKED_UP"].includes(s.status)).length;
  const failed      = items.filter((s) => ["FAILED", "RETURNED", "CANCELLED"].includes(s.status)).length;
  const pending     = items.filter((s) => s.status === "PENDING").length;

  return (
    <div className="space-y-5 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Quản lý vận đơn</h1>
          <p className="mt-0.5 text-sm text-slate-500">Theo dõi và quản lý toàn bộ đơn vận chuyển</p>
        </div>
        <button
          onClick={() => { setEditId(null); setOpen(true); }}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-200 transition hover:bg-blue-600 active:scale-95"
        >
          <Plus className="h-4 w-4" />
          Tạo vận đơn
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {[
          { label: "Tổng vận đơn",      value: total,      icon: <Package       className="h-5 w-5" />, color: "bg-blue-50 text-blue-600"      },
          { label: "Chờ lấy hàng",      value: pending,    icon: <Clock         className="h-5 w-5" />, color: "bg-slate-100 text-slate-600"   },
          { label: "Đang vận chuyển",   value: inTransit,  icon: <Truck         className="h-5 w-5" />, color: "bg-amber-50 text-amber-600"    },
          { label: "Đã giao",           value: delivered,  icon: <CheckCircle   className="h-5 w-5" />, color: "bg-emerald-50 text-emerald-600" },
          { label: "Thất bại / Hoàn",   value: failed,     icon: <XCircle       className="h-5 w-5" />, color: "bg-red-50 text-red-600"        },
        ].map((s) => (
          <div key={s.label} className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
            <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${s.color}`}>
              {s.icon}
            </div>
            <div>
              <p className="text-xs text-slate-500">{s.label}</p>
              <p className="text-xl font-bold text-slate-800">{s.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Search */}
        <div className="flex-1 min-w-[220px]">
          <AdminShipmentSearch onSearch={(kw) => { setPage(1); setSearch(kw); }} />
        </div>

        {/* Status filter */}
        <select
          value={status}
          onChange={(e) => { setPage(1); setStatus(e.target.value as ShipmentStatus | ""); }}
          className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
        >
          <option value="">Tất cả trạng thái</option>
          {SHIPMENT_STATUSES.map((s: ShipmentStatus) => (
          <option key={s} value={s}>{STATUS_CONFIG[s].label}</option>
        ))}
        </select>

        {/* Priority filter */}
        <select
          value={priority}
          onChange={(e) => { setPage(1); setPriority(e.target.value as ShipmentPriority | ""); }}
          className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
        >
          <option value="">Tất cả ưu tiên</option>
            {SHIPMENT_PRIORITIES.map((p: ShipmentPriority) => (
         <option key={p} value={p}>{PRIORITY_CONFIG[p].label}</option>
        ))}
        </select>

        {/* Type filter */}
        <select
          value={type}
          onChange={(e) => { setPage(1); setType(e.target.value as ShipmentType | ""); }}
          className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
        >
              <option value="">Tất cả loại hàng</option>
                {SHIPMENT_TYPES.map((t: ShipmentType) => (
                  <option key={t} value={t}>{TYPE_CONFIG[t].icon} {TYPE_CONFIG[t].label}</option>
))}
        </select>
      </div>

      {/* Count */}
      <p className="text-sm text-slate-500">
        Tổng vận đơn:{" "}
        <span className="font-semibold text-blue-600">{total}</span>
      </p>

      {/* Table */}
      <AdminShipmentTable
        data={items}
        isLoading={isLoading}
        onEdit={(id) => { setEditId(id); setOpen(true); }}
        onDelete={handleDelete}
      />

      {/* Pagination */}
      {pagination && (
        <AdminShipmentPagination
          pagination={pagination}
          onPageChange={(p) => setPage(p)}
        />
      )}

      {/* Modal */}
      <AdminShipmentFormModal
        open={open}
        onClose={() => setOpen(false)}
        editId={editId}
      />
    </div>
  );
}