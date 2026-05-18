"use client";

import { useState } from "react";
import { useProductType } from "../hooks/useProductType";

import ProductTypeTable from "../components/productTypeTable";
import ProductTypeFormModal from "../components/AdminProductTypeFormModals";
import PaginationProductType from "../components/AdminPaginationProductTypes";
import { confirmDelete, showDeleteSuccess, showDeleteError } from "../../../utils/deleteConfirm";
import ProductTypeSearch from "../components/searchProductType";

export default function ProductTypePage() {
  const { useGetAll, useDelete } = useProductType();

  const [page, setPage] = useState(1);
  const [searchParams, setSearchParams] = useState({
  keyword: "",
  typeId: "",
});
  const { data, isLoading } = useGetAll({
    page,
    pageSize: 10,
    search: searchParams.keyword,
    typeId: searchParams.typeId,
  });

  const { mutate: deleteProductType } = useDelete();

  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);

  const productTypes = data?.data ?? [];
  const pagination = data?.pagination;
  const handleDelete = (id: string) => {
  confirmDelete(() => {
    deleteProductType(id, {
      onSuccess: showDeleteSuccess,
      onError: showDeleteError,
    });
  });
};
  return (
    <div className="p-6 space-y-4">
        <h1 className="text-3xl font-semibold text-center text-blue-600 mb-4">
            Quản lý danh sách loại sản phẩm
        </h1>
        
        <div className="flex items-center justify-between gap-4 mt-4">
        {/* SEARCH */}
        <div className="flex-1">
            <ProductTypeSearch
            onSearch={(params) => {
                setPage(1);
                setSearchParams(params);
            }}
            />
        </div>

        <button
            onClick={() => {
            setEditId(null);
            setOpen(true);
            }}
            className="h-10 px-4 bg-blue-500 hover:bg-blue-600 text-white rounded-md whitespace-nowrap"
        >
            + Thêm mới
        </button>
        </div>
        <p className=" text-gray-500 text-sm">
          Tổng số loại sản phẩm:{" "}
            <span className="font-semibold text-red-600">
                {data?.pagination?.totalCount ?? 0}
            </span>
        </p>
      <ProductTypeTable
        data={productTypes}
        isLoading={isLoading}
        onEdit={(id) => {
          setEditId(id);
          setOpen(true);
        }}
        onDelete={(id) => handleDelete(id)}
      />

      {pagination && (
        <PaginationProductType
          pagination={pagination}
          onPageChange={(newPage) => setPage(newPage)}
        />
      )}

      <ProductTypeFormModal
        open={open}
        onClose={() => setOpen(false)}
        editId={editId}
      />
    </div>
  );
}