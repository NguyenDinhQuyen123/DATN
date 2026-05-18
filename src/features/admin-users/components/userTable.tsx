"use client";

import FormatTable, { ColumnDef } from "@/src/shared/components/ui/data-table";
import { User } from "../types/user.type";

type Props = {
  data: User[];
  isLoading: boolean;

  currentPage?: number;
  pageSize?: number;

  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
};

export default function UserTable({
  data,
  isLoading,
  currentPage = 1,
  pageSize = 10,
  onEdit,
  onDelete,
}: Props) {
  const columns: ColumnDef<User>[] = [
    // ===================== INDEX =====================
    {
      key: "index",
      label: "#",
      width: "70px",
      align: "center",

      render: (_, index) => {
        const stt = (currentPage - 1) * pageSize + index + 1;

        return (
          <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-slate-100 px-2 text-xs font-semibold text-slate-600">
            {stt}
          </span>
        );
      },
    },

    {
      key: "fullName",
      label: "Người dùng",

      render: (row) => (
        <div>
          <div className="font-semibold text-slate-800">
            {row.fullName}
          </div>

          <div className="text-xs text-slate-400">
            Code: {row.customerCode}
          </div>
        </div>
      ),
    },

    {
      key: "contact",
      label: "Liên hệ",

      render: (row) => (
        <div className="text-sm">
          <div className="text-slate-700">
            {row.email || "-"}
          </div>

          <a
            href={`tel:${row.phone}`}
            className="text-xs text-blue-600 hover:underline"
          >
            {row.phone}
          </a>
        </div>
      ),
    },

    // ===================== PROFILE TYPE =====================
    {
      key: "profileType",
      label: "Loại tài khoản",
      align: "center",

      render: (row) => {
        const map: Record<string, string> = {
          "individual-customer": "Cá nhân",
          "business-customer": "Doanh nghiệp",
          staff: "Nhân viên",
          "delivery-staff": "Giao hàng",
        };

        return (
          <span className="rounded-lg bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-600">
            {map[row.profileType] || row.profileType}
          </span>
        );
      },
    },

    // ===================== ADDRESS =====================
    {
      key: "address",
      label: "Địa chỉ",

      render: (row) => (
        <div className="text-sm text-slate-600">
          <div>{row.address}</div>

          <div className="text-xs text-slate-400">
            {row.customerRegionProvince} - {row.customerRegionWard}
          </div>
        </div>
      ),
    },

    // ===================== ROLES =====================
    {
      key: "roles",
      label: "Quyền",
      align: "center",

      render: (row) => (
        <div className="flex flex-wrap justify-center gap-1">
          {row.roles?.map((r) => (
            <span
              key={r}
              className="rounded bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-600"
            >
              {r}
            </span>
          ))}
        </div>
      ),
    },

    // ===================== STATUS =====================
    {
      key: "status",
      label: "Trạng thái",
      align: "center",

      render: (row) => (
        <span
          className={`rounded-lg px-2.5 py-1 text-xs font-semibold ring-1 ${
            row.isActive
              ? "bg-green-50 text-green-700 ring-green-200"
              : "bg-red-50 text-red-700 ring-red-200"
          }`}
        >
          {row.isActive ? "Hoạt động" : "Ngưng"}
        </span>
      ),
    },

    // ===================== ACTIONS =====================
    {
      key: "actions",
      label: "Hành động",
      align: "right",
      width: "140px",

      render: (row) => (
        <div className="flex justify-end gap-2">
          <button
            onClick={() => onEdit(row.id)}
            className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-500 hover:text-white"
          >
            Sửa
          </button>

          <button
            onClick={() => onDelete(row.id)}
            className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-600 hover:text-white"
          >
            Xoá
          </button>
        </div>
      ),
    },
  ];

  return (
    <FormatTable<User>
      columns={columns}
      data={data}
      isLoading={isLoading}
      keyExtractor={(row) => row.id}
      emptyText="Chưa có người dùng"
      loadingText="Đang tải người dùng..."
    />
  );
}