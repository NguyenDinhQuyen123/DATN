import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { postOfficeService } from "../services/postOffice.service";
import {
    CreatePostOfficeRequest,
    GetPostOfficesParams,
    UpdatePostOfficeRequest,
} from "../types/postOffice.type";
import { toast } from "sonner";

const KEYS = {
    all: ["postOffices"] as const,
    list: (p: GetPostOfficesParams) => ["postOffices", "list", p] as const,
    detail: (id: string) => ["postOffices", "detail", id] as const,
};

export function usePostOffice() {
    const qc = useQueryClient();

    const useGetAll = (params: GetPostOfficesParams) =>
        useQuery({
            queryKey: KEYS.list(params),
            queryFn: () => postOfficeService.getAll(params),
            placeholderData: (prev) => prev,
        });

    const useGetById = (id?: string) =>
        useQuery({
            queryKey: KEYS.detail(id ?? ""),
            queryFn: () => postOfficeService.getById(id!),
            enabled: !!id,
        });
    
    const useGetNearby = (params: GetPostOfficesParams) =>
        useQuery({
            queryKey: KEYS.list(params),
            queryFn: () => postOfficeService.getNearBy(params.latitude, params.longitude),
            placeholderData: (prev) => prev,
        });

    const useCreate = () =>
        useMutation({
            mutationFn: (data: CreatePostOfficeRequest) => postOfficeService.create(data),
            onSuccess: () => {
                qc.invalidateQueries({ queryKey: KEYS.all });
                toast.success("Thêm bưu cục thành công!");
            },
            onError: () => toast.error("Thêm bưu cục thất bại!"),
        });

    const useUpdate = () =>
        useMutation({
            mutationFn: ({ id, data }: { id: string; data: UpdatePostOfficeRequest }) =>
                postOfficeService.update(id, data),
            onSuccess: () => {
                qc.invalidateQueries({ queryKey: KEYS.all });
                toast.success("Cập nhật thành công!");
            },
            onError: () => toast.error("Cập nhật thất bại!"),
        });

    const useDelete = () =>
        useMutation({
            mutationFn: (id: string) => postOfficeService.delete(id),
            onSuccess: () => {
                qc.invalidateQueries({ queryKey: KEYS.all });
                toast.success("Đã xoá bưu cục!");
            },
            onError: () => toast.error("Xoá thất bại!"),
        });

    return { useGetAll, useGetNearby, useGetById, useCreate, useUpdate, useDelete };
}