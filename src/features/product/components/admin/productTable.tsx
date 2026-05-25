import FormatTable, { ColumnDef } from "@/src/shared/components/ui/data-table";
import { Product } from "@/src/features/product/types/product.type";

type Props = {
  data: Product[];
  
  isLoading: boolean;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
};

export default function ProductTable({
  data,
  isLoading,
  onEdit,
  onDelete,
}: Props) {
  const columns: ColumnDef<Product>[] = [
    {
      key: "index",
      label: "#",
      width: "60px",
      align: "center",
      render: (_, index) => (
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-500">
          {index + 1}
        </span>
      ),
    },

    {
      key: "image",
      label: "Ảnh",
      width: "80px",
      align: "center",
      render: (row) => (
        <div className="flex justify-center">
          {row.imageUrls?.length > 0 ? (
            <img
              src={row.imageUrls[0]}
              alt={row.productName}
              className="h-10 w-10 rounded-md object-cover border"
            />
          ) : (
            <div className="h-10 w-10 rounded-md bg-gray-100" />
          )}
        </div>
      ),
    },

    {
      key: "productName",
      label: "Tên sản phẩm",
      render: (row) => (
        <div>
          <div className="font-semibold text-slate-800">
            {row.productName}
          </div>
          
        </div>
      ),
    },

     {
      key: "productCode",
      label: "Mã sản phẩm",
      align: "center",
      render: (row) => (
        <span className="text-xs font-mono text-slate-600">
          {row.productCode ?? "-"}
        </span>
      ),
    },

    {
      key: "weight",
      label: "Trọng lượng",
      align: "center",
      render: (row) => (
        <span className="rounded-lg bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700 ring-1 ring-amber-200">
          {row.weightKg} kg
        </span>
      ),
    },

    {
      key: "type",
      label: "Loại",
      align: "center",
      render: (row) => (
        <span className="rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 ring-1 ring-blue-200">
          {row.productTypeCode}
        </span>
      ),
    },

  
    {
      key: "orderCount",
      label: "Đơn hàng",
      align: "center",
      render: (row) => (
        <span className="text-sm font-semibold text-slate-700">
          {row.orderCount  ?? 0}

        </span>
      ),
    },

    {
      key: "status",
      label: "Trạng thái",
      align: "center",
      render: (row) => (
        <span
          className={`rounded-lg px-2.5 py-1 text-xs font-semibold ring-1 ${
            row.productStatus === "ACTIVE"
              ? "bg-green-50 text-green-700 ring-green-200"
              : "bg-red-50 text-red-700 ring-red-200"
          }`}
        >
          {row.productStatus}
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
            className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 ring-1 ring-blue-200 hover:bg-blue-500 hover:text-white hover:ring-blue-500"
          >
            Sửa
          </button>

          <button
            onClick={() => onDelete(row.id)}
            className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 ring-1 ring-red-200 hover:bg-red-600 hover:text-white hover:ring-red-600"
          >
            Xoá
          </button>
        </div>
      ),
    },
  ];

  return (
    <FormatTable<Product>
      columns={columns}
      data={data}
      isLoading={isLoading}
      keyExtractor={(row) => row.id}
      emptyText="Chưa có sản phẩm nào"
      loadingText="Đang tải sản phẩm..."
    />
  );
}