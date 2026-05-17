"use client";

import { useState } from "react";

import ReceiverAddressFormModal from "../components/ReceiverAddressFormModal";
import PaginationReceiverAddress from "../components/ReceiverAddressPagination";
import ReceiverAddressSearch from "../components/ReceiverAddressSearch";
import ReceiverAddressTable from "../components/ReceiverAddressTable";

import {
  useReceiverAddresses,
  useDeleteReceiverAddress,
} from "../hooks/useReceiverAddress";

import type { GetReceiverAddressesParams } from "../types/receiverAddress.type";

export default function ReceiverAddressPage() {
  const [params, setParams] = useState<GetReceiverAddressesParams>({
    page: 1,
    pageSize: 10,
  });

  const [openModal, setOpenModal] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);

  // ✅ GET ALL
  const { data, isLoading } = useReceiverAddresses(params);

  // ✅ DELETE
  const {
    mutate: deleteReceiverAddress,
    isPending: isDeleting,
  } = useDeleteReceiverAddress();

  const addresses = data?.items ?? [];
  const pagination = data?.pagination;

  const handleSearch = (searchParams: GetReceiverAddressesParams) => {
    setParams((prev) => ({
      ...prev,
      ...searchParams,
      search: searchParams.search?.trim() || undefined,
      page: 1,
    }));
  };

  const handlePageChange = (page: number) => {
    setParams((prev) => ({
      ...prev,
      page,
    }));
  };

  const handleCreate = () => {
    setEditId(null);
    setOpenModal(true);
  };

  const handleEdit = (id: string) => {
    setEditId(id);
    setOpenModal(true);
  };

  const handleDelete = (id: string) => {
    const confirmed = window.confirm("Bạn có chắc muốn xoá địa chỉ này?");
    if (!confirmed) return;

    deleteReceiverAddress(id);
  };

  return (
    <div className="space-y-6 p-6">
      {/* HEADER */}
      <div className="flex flex-col gap-4 rounded-2xl bg-white p-5 shadow-sm md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Địa chỉ nhận hàng
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Quản lý danh sách địa chỉ nhận hàng
          </p>
        </div>

        <button
          onClick={handleCreate}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 active:scale-95"
        >
          ➕ Thêm địa chỉ
        </button>
      </div>

      {/* SEARCH */}
      <div className="rounded-2xl bg-white p-5 shadow-sm">
        <ReceiverAddressSearch onSearch={handleSearch} />
      </div>

      {/* TABLE */}
      <div className="rounded-2xl bg-white p-5 shadow-sm">
        <ReceiverAddressTable
          data={addresses}
          isLoading={isLoading || isDeleting}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />

        {/* PAGINATION */}
        {pagination && (
          <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
            <div className="text-sm text-slate-500">
              Tổng:
              <span className="ml-1 font-semibold text-slate-700">
                {pagination.totalCount}
              </span>
            </div>

            <PaginationReceiverAddress
              pagination={pagination}
              onPageChange={handlePageChange}
            />
          </div>
        )}
      </div>

      {/* MODAL */}
      <ReceiverAddressFormModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        editId={editId}
      />
    </div>
  );
}