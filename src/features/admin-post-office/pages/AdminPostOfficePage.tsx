"use client";

import { useState } from "react";
import { Building2, Plus, MapPin, Package, CheckCircle, XCircle } from "lucide-react";
import { usePostOffice } from "../hooks/usePostOffice";
import { PostOfficeStatus } from "../types/postOffice.type";
import { confirmDelete, showDeleteSuccess, showDeleteError } from "@/src/shared/utils/confirm-dialog";

import AdminPostOfficeSearch from "../components/AdminPostOfficeSearch";
import AdminPostOfficeTable from "../components/AdminPostOfficeTable";
import AdminPostOfficePagination from "../components/AdminPostOfficePagination";
import AdminPostOfficeFormModal from "../components/AdminPostOfficeFormModal";

const STATUS_OPTIONS: { label: string; value: PostOfficeStatus | "" }[] = [
  { label: "Tất cả",       value: ""            },
  { label: "Hoạt động",    value: "ACTIVE"      },
  { label: "Ngừng HĐ",    value: "INACTIVE"    },
  { label: "Bảo trì",     value: "MAINTENANCE" },
];

export default function PostOfficePage() {
  const { useGetAll, useDelete } = usePostOffice();

  const [page, setPage]       = useState(1);
  const [search, setSearch]   = useState("");
  const [status, setStatus]   = useState<PostOfficeStatus | "">("");

  const { data, isLoading } = useGetAll({ page, pageSize: 10, search, status });

  const { mutate: deleteItem } = useDelete();
  const [open, setOpen]       = useState(false);
  const [editId, setEditId]   = useState<string | null>(null);

  const items      = data?.data ?? [];
  const pagination = data?.pagination;
  const total      = pagination?.totalCount ?? 0;

  const handleDelete = (id: string) =>
    confirmDelete(() =>
      deleteItem(id, { onSuccess: showDeleteSuccess, onError: showDeleteError })
    );

  // Quick stats from current data
  const activeCount      = items.filter((p) => p.status === "ACTIVE").length;
  const inactiveCount    = items.filter((p) => p.status === "INACTIVE").length;
  const maintenanceCount = items.filter((p) => p.status === "MAINTENANCE").length;

  return (
    <div className="space-y-5 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Quản lý bưu cục</h1>
          <p className="mt-0.5 text-sm text-slate-500">Quản lý toàn bộ hệ thống bưu cục trên cả nước</p>
        </div>
        <button
          onClick={() => { setEditId(null); setOpen(true); }}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-200 transition hover:bg-blue-600 active:scale-95"
        >
          <Plus className="h-4 w-4" />
          Thêm bưu cục
        </button>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "Tổng bưu cục",   value: total,           icon: <Building2     className="h-5 w-5" />, color: "bg-blue-50 text-blue-600"    },
          { label: "Hoạt động",      value: activeCount,     icon: <CheckCircle   className="h-5 w-5" />, color: "bg-emerald-50 text-emerald-600" },
          { label: "Ngừng hoạt động",value: inactiveCount,   icon: <XCircle       className="h-5 w-5" />, color: "bg-slate-100 text-slate-500"  },
          { label: "Đang bảo trì",   value: maintenanceCount,icon: <Package       className="h-5 w-5" />, color: "bg-amber-50 text-amber-600"   },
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

      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex-1 min-w-[200px]">
          <AdminPostOfficeSearch onSearch={(kw) => { setPage(1); setSearch(kw); }} />
        </div>

        {/* Status filter tabs */}
        <div className="flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-1">
          {STATUS_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => { setPage(1); setStatus(opt.value); }}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                status === opt.value
                  ? "bg-blue-500 text-white shadow-sm"
                  : "text-slate-500 hover:bg-slate-100"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Count */}
      <p className="text-sm text-slate-500">
        Tổng số bưu cục:{" "}
        <span className="font-semibold text-blue-600">{total}</span>
      </p>

      {/* Table */}
      <AdminPostOfficeTable
        data={items}
        isLoading={isLoading}
        onEdit={(id) => { setEditId(id); setOpen(true); }}
        onDelete={handleDelete}
      />

      {/* Pagination */}
      {pagination && (
        <AdminPostOfficePagination
          pagination={pagination}
          onPageChange={(p) => setPage(p)}
        />
      )}

      {/* Modal */}
      <AdminPostOfficeFormModal
        open={open}
        onClose={() => setOpen(false)}
        editId={editId}
      />
    </div>
  );
}