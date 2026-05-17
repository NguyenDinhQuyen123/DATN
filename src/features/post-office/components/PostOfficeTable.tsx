import FormatTable, {
  ColumnDef,
} from "@/src/shared/components/ui/data-table";

import { PostOffice } from "../types/postOffice.type";

type Props = {
  data: PostOffice[];
  isLoading: boolean;

  currentPage?: number;
  pageSize?: number;

  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
};

export default function PostOfficeTable({
  data,
  isLoading,

  currentPage = 1,
  pageSize = 10,

  onEdit,
  onDelete,
}: Props) {
  const columns: ColumnDef<PostOffice>[] = [


    {
      key: "index",
      label: "#",
      width: "70px",
      align: "center",

      render: (_, index) => {
        const stt =
          (currentPage - 1) * pageSize +
          index +
          1;

        return (
          <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-slate-100 px-2 text-xs font-semibold text-slate-600">
            {stt}
          </span>
        );
      },
    },

    {
      key: "name",
      label: "Tên bưu cục",

      render: (row) => (
        <div>
          <div className="font-semibold text-slate-800">
            {row.name}
          </div>

          <div className="text-xs text-slate-400">
            Code: {row.code}
          </div>
        </div>
      ),
    },

    {
      key: "address",
      label: "Địa chỉ",

      render: (row) => (
        <div className="text-sm text-slate-600">
          <div>{row.address}</div>

          <div className="text-xs text-slate-400">
            {row.province}
          </div>
        </div>
      ),
    },


    {
      key: "description",
      label: "Mô tả",

      render: (row) => (
        <div className="max-w-[250px]">
          <p className="line-clamp-2 text-sm text-slate-600">
            {row.description || "-"}
          </p>
        </div>
      ),
    },

 

    

   
    {
      key: "phone",
      label: "Số điện thoại",
      align: "center",

      render: (row) => (
        <a
          href={`tel:${row.phone}`}
          className="font-mono text-sm text-blue-600 hover:underline"
        >
          {row.phone}
        </a>
      ),
    },

    {
      key: "location",
      label: "Toạ độ",
      align: "center",

      render: (row) => (
        <div className="text-xs text-slate-600">
          <div>
            Lat: {row.latitude}
          </div>

          <div>
            Lng: {row.longitude}
          </div>
        </div>
      ),
    },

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
          {row.isActive
            ? "Hoạt động"
            : "Ngưng hoạt động"}
        </span>
      ),
    },

    {
      key: "actions",
      label: "Hành động",
      align: "right",
      width: "140px",

      render: (row) => (
        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => onEdit(row.id)}
            className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 ring-1 ring-blue-200 hover:bg-blue-500 hover:text-white hover:ring-blue-500"
          >
            Sửa
          </button>

          <button
            type="button"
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
    <FormatTable<PostOffice>
      columns={columns}
      data={data}
      isLoading={isLoading}
      keyExtractor={(row) => row.id}
      emptyText="Chưa có bưu cục nào"
      loadingText="Đang tải bưu cục..."
    />
  );
}