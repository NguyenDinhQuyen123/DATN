"use client";

import { useState } from "react";

import UserTable from "../components/userTable";
import UserSearch from "../components/searchUser";
import UserFormModal from "../components/userModal";
import PaginationUser from "../components/paginationUser";
import {
  confirmDelete,
  showDeleteSuccess,
  showDeleteError,
} from "@/src/shared/utils/confirm-dialog";
import { useUsers, useDeleteUser } from "../hooks/useUser";
import { User } from "../types/user.type";

export default function AdminUsersPage() {
  const [page, setPage] = useState(1);
  const [pageSize] = useState(10);

  const [search, setSearch] = useState("");
  const [role, setRole] = useState<string | undefined>();
  const [customerType, setCustomerType] = useState<string | undefined>();

  const [editUser, setEditUser] = useState<User | null>(null);
  const [openModal, setOpenModal] = useState(false);

  const { data, isLoading } = useUsers({
    page,
    pageSize,
    search,
    role,
    customerType,
  });

  const { mutateAsync: deleteUser } = useDeleteUser();

  const users = data?.data || [];
  const pagination = data?.pagination;

  const handleSearch = (params: {
    search: string;
    role?: string;
    customerType?: string;
  }) => {
    setSearch(params.search);
    setRole(params.role);
    setCustomerType(params.customerType);
    setPage(1);
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handleEdit = (id: string) => {
    const user = users.find((u) => u.id === id) || null;
    setEditUser(user);
    setOpenModal(true);
  };

 const handleDelete = (id: string) => {
    confirmDelete(() => {
      deleteUser(id, {
        onSuccess: showDeleteSuccess,
        onError: showDeleteError,
      });
    });
  };

  return (
    <div className="p-4 space-y-4">

      <div className="p-6 space-y-4">
        <h1 className="text-3xl font-semibold text-center text-blue-600 mb-4">
            Quản lý người dùng
        </h1>
        <div className="flex items-center gap-3">
           <UserSearch onSearch={handleSearch} />
           <button
          onClick={() => {
            setEditUser(null);
            setOpenModal(true);
          }}
           className="h-10 px-4 bg-blue-500 hover:bg-blue-600 text-white rounded-md whitespace-nowrap"
        >
          + Thêm người dùng
        </button>
        </div>
       
      </div>

    
      <UserTable
        data={users}
        isLoading={isLoading}
        currentPage={pagination?.currentPage}
        pageSize={pagination?.pageSize}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

    {pagination && (
    <div className="grid grid-cols-3 items-center text-sm">

        <div>
        Tổng: <b>{pagination.totalCount}</b>
        </div>

        <div className="flex justify-center">
        <PaginationUser
            pagination={pagination}
            onPageChange={handlePageChange}
        />
        </div>
        <div />
    </div>
    )}

      <UserFormModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        editUser={editUser}
      />
    </div>
  );
}