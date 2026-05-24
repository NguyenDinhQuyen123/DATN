"use client";

import { useState } from "react";
import {
  Edit2, Trash2, MoreHorizontal,
  Lock, Unlock, RotateCcw, ShieldCheck, Users,
} from "lucide-react";
import { User, UserRole, UserStatus } from "../types/user.type";
import {
  USER_ROLE_COLORS, USER_ROLE_LABELS,
  USER_STATUS_COLORS, USER_STATUS_LABELS,
} from "../constants/user.constant";
import { useUser } from "../hooks/useUser";
import { confirmDelete, showDeleteSuccess, showDeleteError } from "@/src/shared/utils/confirm-dialog";

interface Props {
  data: User[];
  isLoading: boolean;
  onEdit: (id: string) => void;
  page: number;
  pageSize: number;
}

// ─── Avatar ───────────────────────────────────────────────────────────────────

const AVATAR_COLORS = [
  "bg-blue-500","bg-emerald-500","bg-amber-500",
  "bg-rose-500","bg-violet-500","bg-cyan-500",
];

function Avatar({ user }: { user: User }) {
  const initials = user.fullName.split(" ").slice(-2).map((n) => n[0]).join("").toUpperCase();
  const color = AVATAR_COLORS[user.id.charCodeAt(user.id.length - 1) % AVATAR_COLORS.length];
  if (user.avatar)
    return <img src={user.avatar} alt={user.fullName} className="h-9 w-9 rounded-full object-cover ring-2 ring-white" />;
  return (
    <div className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold text-white ring-2 ring-white ${color}`}>
      {initials}
    </div>
  );
}

// ─── Badges ───────────────────────────────────────────────────────────────────

function RoleBadge({ role }: { role: UserRole }) {
  const { bg, text, border } = USER_ROLE_COLORS[role];
  return (
    <span className={`inline-flex items-center rounded-md border px-2.5 py-1 text-xs font-semibold ${bg} ${text} ${border}`}>
      {USER_ROLE_LABELS[role]}
    </span>
  );
}

function StatusBadge({ status }: { status: UserStatus }) {
  const { bg, text, dot } = USER_STATUS_COLORS[status];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${bg} ${text}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
      {USER_STATUS_LABELS[status]}
    </span>
  );
}

// ─── Actions dropdown ─────────────────────────────────────────────────────────

function ActionsMenu({ user, onEdit }: { user: User; onEdit: (id: string) => void }) {
  const [open, setOpen] = useState(false);
  const { useBlock, useUnblock, useDelete, useResetPassword, useVerify } = useUser();
  const { mutate: block }         = useBlock();
  const { mutate: unblock }       = useUnblock();
  const { mutate: deleteUser }    = useDelete();
  const { mutate: resetPassword } = useResetPassword();
  const { mutate: verify }        = useVerify();

  const items = [
    {
      icon: <Edit2 className="h-3.5 w-3.5" />,
      label: "Chỉnh sửa",
      onClick: () => onEdit(user.id),
      danger: false,
      hidden: false,
    },
    {
      icon: <ShieldCheck className="h-3.5 w-3.5" />,
      label: "Xác minh email",
      onClick: () => verify(user.id),
      danger: false,
      hidden: user.isEmailVerified,
    },
    {
      icon: <RotateCcw className="h-3.5 w-3.5" />,
      label: "Reset mật khẩu",
      onClick: () => resetPassword(user.id),
      danger: false,
      hidden: false,
    },
    { divider: true },
    {
      icon: <Lock className="h-3.5 w-3.5" />,
      label: "Khoá tài khoản",
      onClick: () => block(user.id),
      danger: true,
      hidden: user.status === "BLOCKED",
    },
    {
      icon: <Unlock className="h-3.5 w-3.5" />,
      label: "Mở khoá",
      onClick: () => unblock(user.id),
      danger: false,
      hidden: user.status !== "BLOCKED",
    },
    {
      icon: <Trash2 className="h-3.5 w-3.5" />,
      label: "Xoá người dùng",
      onClick: () =>
        confirmDelete(() =>
          deleteUser(user.id, { onSuccess: showDeleteSuccess, onError: showDeleteError })
        ),
      danger: true,
      hidden: false,
    },
  ];

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:bg-slate-100 hover:text-slate-700"
      >
        <MoreHorizontal className="h-4 w-4" />
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-8 z-20 w-48 overflow-hidden rounded-xl border border-slate-100 bg-white py-1 shadow-lg">
            {items
              .filter((item) => !item.hidden)
              .map((item, i) =>
                "divider" in item ? (
                  <div key={i} className="my-1 border-t border-slate-100" />
                ) : (
                  <button
                    key={i}
                    onClick={() => { setOpen(false); item.onClick(); }}
                    className={`flex w-full items-center gap-2.5 px-3 py-2 text-left text-xs font-medium transition hover:bg-slate-50 ${
                      item.danger ? "text-red-600 hover:bg-red-50" : "text-slate-700"
                    }`}
                  >
                    {item.icon}
                    {item.label}
                  </button>
                )
              )}
          </div>
        </>
      )}
    </div>
  );
}

// ─── Skeleton ─────────────────────────────────────────────────────────────────

function SkeletonRow() {
  return (
    <tr className="border-b border-slate-50">
      {[40, 40, 220, 120, 120, 110, 120].map((w, i) => (
        <td key={i} className="px-4 py-4">
          <div className="h-4 animate-pulse rounded-lg bg-slate-100" style={{ width: w }} />
        </td>
      ))}
    </tr>
  );
}

// ─── Table ────────────────────────────────────────────────────────────────────

const HEADERS = ["#", "", "Người dùng", "Vai trò", "Trạng thái", "Ngày tạo", "Hành động"];

export default function AdminUserTable({ data, isLoading, onEdit, page, pageSize }: Props) {
  if (isLoading) {
    return (
      <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white">
              {HEADERS.map((h) => (
                <th key={h} className="px-4 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>{Array.from({ length: 6 }).map((_, i) => <SkeletonRow key={i} />)}</tbody>
        </table>
      </div>
    );
  }

  if (!data.length) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white py-20 text-slate-400">
        <Users className="mb-3 h-12 w-12 opacity-30" />
        <p className="text-sm font-medium">Không tìm thấy người dùng nào</p>
        <p className="mt-1 text-xs opacity-70">Thử thay đổi bộ lọc hoặc thêm người dùng mới</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
      <table className="w-full">
        <thead>
          <tr className="border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white">
            {HEADERS.map((h) => (
              <th key={h} className="px-4 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {data.map((user, i) => (
            <tr key={user.id} className="group transition-colors hover:bg-blue-50/20">
              {/* Index */}
              <td className="px-4 py-4">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-500">
                  {(page - 1) * pageSize + i + 1}
                </span>
              </td>

              {/* Avatar */}
              <td className="px-4 py-4"><Avatar user={user} /></td>

              {/* Info */}
              <td className="px-4 py-4">
                <p className="text-sm font-semibold text-slate-800">{user.fullName}</p>
                <p className="text-xs text-slate-400">{user.email}</p>
                {user.phone && <p className="text-xs text-slate-400">{user.phone}</p>}
                {!user.isEmailVerified && (
                  <span className="mt-1 inline-flex items-center gap-1 rounded-md bg-amber-50 px-1.5 py-0.5 text-[10px] font-medium text-amber-600">
                    ⚠ Chưa xác minh
                  </span>
                )}
              </td>

              {/* Role */}
              <td className="px-4 py-4"><RoleBadge role={user.role} /></td>

              {/* Status */}
              <td className="px-4 py-4"><StatusBadge status={user.status} /></td>

              {/* Date */}
              <td className="px-4 py-4 text-sm text-slate-500">
                {new Date(user.createdAt).toLocaleDateString("vi-VN")}
              </td>

              {/* Actions */}
              <td className="px-4 py-4">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onEdit(user.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 transition hover:border-blue-500 hover:bg-blue-500 hover:text-white active:scale-95"
                  >
                    <Edit2 className="h-3 w-3" />
                    Sửa
                  </button>
                  <ActionsMenu user={user} onEdit={onEdit} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}