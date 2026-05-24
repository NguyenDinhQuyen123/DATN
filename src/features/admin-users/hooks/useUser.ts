"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { userService } from "../services/user.service";
import { CreateUserRequest, GetUsersParams, UpdateUserRequest, UserRole } from "../types/user.type";
import { toast } from "sonner";

const KEYS = {
  all:    ["users"] as const,
  list:   (p: GetUsersParams) => ["users", "list", p] as const,
  detail: (id: string)        => ["users", "detail", id] as const,
};

export function useUser() {
  const qc = useQueryClient();

  const useGetAll = (params: GetUsersParams) =>
    useQuery({
      queryKey: KEYS.list(params),
      queryFn:  () => userService.getAll(params),
      placeholderData: (prev) => prev,
    });

  const useGetById = (id?: string) =>
    useQuery({
      queryKey: KEYS.detail(id ?? ""),
      queryFn:  () => userService.getById(id!),
      enabled:  !!id,
    });

  const useCreate = () =>
    useMutation({
      mutationFn: (data: CreateUserRequest) => userService.create(data),
      onSuccess: () => { qc.invalidateQueries({ queryKey: KEYS.all }); toast.success("Tạo người dùng thành công!"); },
      onError:   () => toast.error("Tạo người dùng thất bại!"),
    });

  const useUpdate = () =>
    useMutation({
      mutationFn: ({ id, data }: { id: string; data: UpdateUserRequest }) => userService.update(id, data),
      onSuccess: () => { qc.invalidateQueries({ queryKey: KEYS.all }); toast.success("Cập nhật thành công!"); },
      onError:   () => toast.error("Cập nhật thất bại!"),
    });

  const useDelete = () =>
    useMutation({
      mutationFn: (id: string) => userService.delete(id),
      onSuccess: () => { qc.invalidateQueries({ queryKey: KEYS.all }); toast.success("Đã xoá người dùng!"); },
      onError:   () => toast.error("Xoá thất bại!"),
    });

  const useBlock = () =>
    useMutation({
      mutationFn: (id: string) => userService.block(id),
      onSuccess: () => { qc.invalidateQueries({ queryKey: KEYS.all }); toast.success("Đã khoá tài khoản!"); },
      onError:   () => toast.error("Khoá thất bại!"),
    });

  const useUnblock = () =>
    useMutation({
      mutationFn: (id: string) => userService.unblock(id),
      onSuccess: () => { qc.invalidateQueries({ queryKey: KEYS.all }); toast.success("Đã mở khoá!"); },
      onError:   () => toast.error("Mở khoá thất bại!"),
    });

  const useResetPassword = () =>
    useMutation({
      mutationFn: (id: string) => userService.resetPassword(id),
      onSuccess: (res) => toast.success(`Mật khẩu tạm: ${res.data.tempPassword}`),
      onError:   () => toast.error("Reset mật khẩu thất bại!"),
    });

  const useVerify = () =>
    useMutation({
      mutationFn: (id: string) => userService.verifyUser(id),
      onSuccess: () => { qc.invalidateQueries({ queryKey: KEYS.all }); toast.success("Đã xác minh!"); },
      onError:   () => toast.error("Xác minh thất bại!"),
    });

  const useChangeRole = () =>
    useMutation({
      mutationFn: ({ id, role }: { id: string; role: UserRole }) => userService.changeRole(id, role),
      onSuccess: () => { qc.invalidateQueries({ queryKey: KEYS.all }); toast.success("Đã đổi quyền!"); },
      onError:   () => toast.error("Đổi quyền thất bại!"),
    });

  return {
    useGetAll, useGetById,
    useCreate, useUpdate, useDelete,
    useBlock, useUnblock,
    useResetPassword, useVerify, useChangeRole,
  };
}