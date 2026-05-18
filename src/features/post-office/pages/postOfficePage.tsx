"use client";

import { useState } from "react";

import PaginationPostOffice from "../components/PostOfficePagination";
import PostOfficeTable from "../components/PostOfficeTable";
import PostOfficeSearch from "../components/PostOfficeSearch";
import { usePostOffice } from "../hooks/usePostOffice";

import type { GetPostOfficesParams } from "../types/postOffice.type";

import {
  confirmDelete,
  showDeleteError,
  showDeleteSuccess,
} from "@/src/shared/utils/confirm-dialog";
import PostOfficeFormModal from "../components/PostOfficeFormModal";

export default function PostOfficePage() {
  const { useGetAll, useDelete } = usePostOffice();

  const [params, setParams] =
    useState<GetPostOfficesParams>({
      page: 1,
      pageSize: 10,
      search: "",
      province: "",
    });

  const [openModal, setOpenModal] =
    useState(false);

  const [editId, setEditId] =
    useState<string | null>(null);

  const { data: res, isLoading } =
    useGetAll(params);

  const { mutateAsync: remove } =
    useDelete();

  const data = res?.data ?? [];

  const pagination = res?.pagination;

  const handleSearch = (values: {
    keyword: string;
    province: string;
  }) => {
    setParams((prev) => ({
      ...prev,
      search: values.keyword,
      province: values.province,
      page: 1,
    }));
  };



  const handlePageChange = (
    page: number
  ) => {
    setParams((prev) => ({
      ...prev,
      page,
    }));
  };



  const handleDelete = async (
    id: string
  ) => {
    await confirmDelete(async () => {
      try {
        await remove(id);

        showDeleteSuccess();
      } catch (error) {
        showDeleteError();
      }
    });
  };

  return (
    <div className="space-y-4 p-6">
      <div className="p-6 space-y-4">
        <h1 className="text-3xl font-semibold text-center text-blue-600 mb-4">
          Quản lý bưu cục
        </h1>
        <div className="flex items-center gap-3">
          <PostOfficeSearch
            onSearch={handleSearch}
          />
          <button
            type="button"
            onClick={() => {
              setEditId(null);
              setOpenModal(true);
            }}
            className="h-10 px-4 bg-blue-500 hover:bg-blue-600 text-white rounded-md whitespace-nowrap"
          >
            + Thêm mới
          </button>
        </div>
      </div>


      <PostOfficeTable
        data={data}
        isLoading={isLoading}

        onEdit={(id) => {
          setEditId(id);
          setOpenModal(true);
        }}
        onDelete={handleDelete}
      />

      {pagination && (
        <PaginationPostOffice
          pagination={pagination}
          onPageChange={
            handlePageChange
          }
        />
      )}

      <PostOfficeFormModal
        open={openModal}
        onClose={() =>
          setOpenModal(false)
        }
        editId={editId}
      />
    </div>
  );
}