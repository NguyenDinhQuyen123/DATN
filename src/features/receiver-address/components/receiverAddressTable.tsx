"use client";

import FormatTable, {
  ColumnDef,
} from "@/src/shared/components/ui/data-table";

import type { ReceiverAddress } from "../types/receiverAddress.type";

type Props = {
  data: ReceiverAddress[];
  isLoading: boolean;

  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
};

export default function ReceiverAddressTable({
  data,
  isLoading,
  onEdit,
  onDelete,
}: Props) {
  const columns: ColumnDef<ReceiverAddress>[] = [
    {
      key: "index",
      label: "#",
      width: "48px",
      align: "center",
      render: (_row, index) => (
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-500">
          {index + 1}
        </span>
      ),
    },

    {
      key: "name",
      label: "Người nhận",
      render: (row) => (
        <div className="flex flex-col">
          <span className="font-semibold text-slate-800">
            {row.name}
          </span>
          <span className="text-xs text-slate-500">
            {row.contacts}
          </span>
        </div>
      ),
    },

    {
      key: "storeName",
      label: "Cửa hàng",
      render: (row) => (
        <div className="flex flex-col">
          <span className="font-medium text-slate-700">
            {row.storeName}
          </span>

          {row.company && (
            <span className="text-xs text-slate-500">
              {row.company}
            </span>
          )}
        </div>
      ),
    },

    {
      key: "address",
      label: "Địa chỉ",
      render: (row) => (
        <div className="max-w-[350px]">
          <p className="line-clamp-2 text-sm text-slate-700">
            {[
              row.originalAddress,
              row.regionWard,
              row.area,
              row.regionProvince,
            ]
              .filter(Boolean)
              .join(", ")}
          </p>
        </div>
      ),
    },

    {
      key: "defaultAddress",
      label: "Mặc định",
      align: "center",
      width: "120px",
      render: (row) =>
        row.defaultAddress ? (
          <span className="inline-flex items-center rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700 ring-1 ring-green-200">
            Mặc định
          </span>
        ) : (
          <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500 ring-1 ring-slate-200">
            —
          </span>
        ),
    },

    {
      key: "actions",
      label: "Hành động",
      align: "right",
      width: "160px",
      render: (row) => (
        <div className="flex items-center justify-end gap-2">
          <button
            onClick={() => onEdit(row.id)}
            className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 ring-1 ring-blue-200 hover:bg-blue-600 hover:text-white"
          >
            Sửa
          </button>

          <button
            onClick={() => onDelete(row.id)}
            className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 ring-1 ring-red-200 hover:bg-red-600 hover:text-white"
          >
            Xoá
          </button>
        </div>
      ),
    },
  ];

  return (
    <FormatTable<ReceiverAddress>
      columns={columns}
      data={data}
      isLoading={isLoading}
      keyExtractor={(row) => row.id}
      emptyText="Chưa có địa chỉ nhận hàng nào"
      loadingText="Đang tải địa chỉ nhận hàng..."
    />
  );
}