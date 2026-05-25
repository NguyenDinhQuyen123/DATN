import FormatTable, { ColumnDef } from "@/src/shared/components/ui/data-table";
import { ProductType } from "../types/productType.type";

type Props = {
  data: ProductType[];
  isLoading: boolean;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
};

export default function AdminProductTypeTable({
  data,
  isLoading,
  onEdit,
  onDelete,
}: Props) {
  const columns: ColumnDef<ProductType>[] = [
    {
      key: "index",
      label: "#",
      width: "48px",
      align: "center",
      render: (_, index) => (
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-500">
          {index + 1}
        </span>
      ),
    },
    {
      key: "name",
      label: "Tên loại sản phẩm",
      render: (row) => (
        <span className="font-semibold text-slate-800">{row.name}</span>
      ),
    },
    {
      key: "code",
      label: "Mã loại",
      render: (row) => (
        <span className="rounded-lg border border-slate-200 bg-slate-100 px-2.5 py-1 font-mono text-xs font-semibold text-slate-600">
          {row.code}
        </span>
      ),
    },
    {
      key: "weight",
      label: "Trọng lượng",
      render: (row) => (
        <span className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700 ring-1 ring-amber-200">
          <svg className="h-3 w-3" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 3a4 4 0 014 4H8a4 4 0 014-4zm7 5H5l-1 13h16L19 8zm-7 3a1 1 0 011 1v4a1 1 0 01-2 0v-4a1 1 0 011-1z" />
          </svg>
          {row.weightMin} – {row.weightMax} kg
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
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-70 px-3 py-1.5 text-xs font-semibold text-blue-700 ring-1 ring-blue-200 transition-all hover:bg-blue-500 hover:text-white hover:ring-blue-500 active:scale-95"
          >
            <svg
              className="h-3.5 w-3.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
              />
            </svg>
            Sửa
          </button>
          <button
            onClick={() => onDelete(row.id)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 ring-1 ring-red-200 transition-all hover:bg-red-600 hover:text-white hover:ring-red-600 active:scale-95"
          >
            <svg
              className="h-3.5 w-3.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
            Xoá
          </button>
        </div>
      ),
    },
  ];

  return (
    <FormatTable<ProductType>
      columns={columns}
      data={data}
      isLoading={isLoading}
      keyExtractor={(row) => row.id}
      emptyText="Chưa có loại sản phẩm nào"
      loadingText="Đang tải loại sản phẩm..."
    />
  );
}