"use client";

import { useState } from "react";
import { Users, UserPlus, ShieldCheck, Lock, Clock } from "lucide-react";
import { useUser } from "../hooks/useUser";
import { UserRole, UserStatus } from "../types/user.type";
import { USER_ROLES, USER_ROLE_LABELS, USER_STATUSES, USER_STATUS_LABELS } from "../constants/user.constant";
import { confirmDelete, showDeleteSuccess, showDeleteError } from "@/src/shared/utils/confirm-dialog";

import AdminUserSearch     from "../components/AdminUserSearch";
import AdminUserTable      from "../components/AdminUserTable";
import AdminUserPagination from "../components/AdminUserPagination";
import AdminUserFormModal  from "../components/AdminUserFormModal";

export default function AdminUserPage() {
  const { useGetAll, useDelete } = useUser();

  const [page, setPage]     = useState(1);
  const [search, setSearch] = useState("");
  const [role, setRole]     = useState<UserRole | "">("");
  const [status, setStatus] = useState<UserStatus | "">("");

  const { data, isLoading } = useGetAll({ page, pageSize: 10, search, role, status });
  const { mutate: deleteUser } = useDelete();

  const [open, setOpen]     = useState(false);
  const [editId, setEditId] = useState<string | null>(null);

  const users      = data?.data ?? [];
  const pagination = data?.pagination;
  const total      = pagination?.totalCount ?? 0;

  const handleDelete = (id: string) =>
    confirmDelete(() =>
      deleteUser(id, { onSuccess: showDeleteSuccess, onError: showDeleteError })
    );

  // Stats
  const activeCount  = users.filter((u) => u.status === "ACTIVE").length;
  const blockedCount = users.filter((u) => u.status === "BLOCKED").length;
  const pendingCount = users.filter((u) => u.status === "PENDING").length;
  const verifiedCount = users.filter((u) => u.isEmailVerified).length;

  return (
    <div className="space-y-5 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Quản lý người dùng</h1>
          <p className="mt-0.5 text-sm text-slate-500">Quản lý tài khoản và phân quyền người dùng</p>
        </div>
        <button
          onClick={() => { setEditId(null); setOpen(true); }}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-200 transition hover:bg-blue-600 active:scale-95"
        >
          <UserPlus className="h-4 w-4" />
          Thêm người dùng
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "Tổng người dùng",  value: total,         icon: <Users       className="h-5 w-5" />, color: "bg-blue-50 text-blue-600"      },
          { label: "Đang hoạt động",   value: activeCount,   icon: <Users       className="h-5 w-5" />, color: "bg-emerald-50 text-emerald-600" },
          { label: "Bị khoá",          value: blockedCount,  icon: <Lock        className="h-5 w-5" />, color: "bg-red-50 text-red-600"         },
          { label: "Chờ xác minh",     value: pendingCount,  icon: <Clock       className="h-5 w-5" />, color: "bg-amber-50 text-amber-600"     },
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
          <AdminUserSearch onSearch={(kw) => { setPage(1); setSearch(kw); }} />
        </div>

        <select
          value={role}
          onChange={(e) => { setPage(1); setRole(e.target.value as UserRole | ""); }}
          className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
        >
          <option value="">Tất cả vai trò</option>
          {USER_ROLES.map((r: UserRole) => (
            <option key={r} value={r}>{USER_ROLE_LABELS[r]}</option>
          ))}
        </select>

        <select
          value={status}
          onChange={(e) => { setPage(1); setStatus(e.target.value as UserStatus | ""); }}
          className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
        >
          <option value="">Tất cả trạng thái</option>
          {USER_STATUSES.map((s: UserStatus) => (
            <option key={s} value={s}>{USER_STATUS_LABELS[s]}</option>
          ))}
        </select>
      </div>

      {/* Count */}
      <p className="text-sm text-slate-500">
        Tổng người dùng:{" "}
        <span className="font-semibold text-blue-600">{total}</span>
      </p>

      {/* Table */}
      <AdminUserTable
        data={users}
        isLoading={isLoading}
        onEdit={(id) => { setEditId(id); setOpen(true); }}
        page={page}
        pageSize={10}
      />

      {/* Pagination */}
      {pagination && (
        <AdminUserPagination
          pagination={pagination}
          onPageChange={(p) => setPage(p)}
        />
      )}

      {/* Modal */}
      <AdminUserFormModal
        open={open}
        onClose={() => setOpen(false)}
        editId={editId}
      />
    </div>
  );
}