"use client";
import { useCallback, useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { shipmentService } from "../services/shipment.service";
import { CreateShipmentDto, GetShipmentsParams, UpdateShipmentDto } from "../types/shipment.type";
import { toast } from "sonner";

const KEYS = {
  all:    ["shipments"] as const,
  list:   (p: GetShipmentsParams) => ["shipments", "list", p] as const,
  detail: (id: string)            => ["shipments", "detail", id] as const,
};

export function useShipment() {
  const qc = useQueryClient();

  const useGetAll = (params: GetShipmentsParams) =>
    useQuery({
      queryKey: KEYS.list(params),
      queryFn:  () => shipmentService.getAll(params),
      placeholderData: (prev) => prev,
    });

  const useGetById = (id?: string) =>
    useQuery({
      queryKey: KEYS.detail(id ?? ""),
      queryFn:  () => shipmentService.getById(id!),
      enabled:  !!id,
    });

  const useCreate = () =>
    useMutation({
      mutationFn: (dto: CreateShipmentDto) => shipmentService.create(dto),
      onSuccess: () => { qc.invalidateQueries({ queryKey: KEYS.all }); toast.success("Tạo vận đơn thành công!"); },
      onError:   () => toast.error("Tạo vận đơn thất bại!"),
    });

  const useUpdate = () =>
    useMutation({
      mutationFn: ({ id, dto }: { id: string; dto: UpdateShipmentDto }) => shipmentService.update(id, dto),
      onSuccess: () => { qc.invalidateQueries({ queryKey: KEYS.all }); toast.success("Cập nhật thành công!"); },
      onError:   () => toast.error("Cập nhật thất bại!"),
    });

  const useDelete = () =>
    useMutation({
      mutationFn: (id: string) => shipmentService.delete(id),
      onSuccess: () => { qc.invalidateQueries({ queryKey: KEYS.all }); toast.success("Đã xoá vận đơn!"); },
      onError:   () => toast.error("Xoá thất bại!"),
    });

  return { useGetAll, useGetById, useCreate, useUpdate, useDelete };
}