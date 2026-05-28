"use client";
import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { shipmentService } from "../services/shipment.service";
import {
  AssignShipmentRequest,
  CancelShipmentRequest,
  CreateShipmentDto,
  DispatchShipmentRequest,
  GetDriversParams,
  GetShipmentsParams,
  ReassignShipmentRequest,
  UpdateShipmentDto,
  UpdateShipmentStatusRequest,
} from "../types/shipment.type";

const KEYS = {
  all:    ["shipments"] as const,
  list:   (p: GetShipmentsParams) => ["shipments", "list", p] as const,
  detail: (id: string)            => ["shipments", "detail", id] as const,
  drivers: (p?: GetDriversParams) => ["drivers", p] as const,
};

export function useShipment() {
  const qc = useQueryClient();

const useGetAll = (params: GetShipmentsParams) =>
  useQuery({
    queryKey: KEYS.list(params),
    queryFn: () => shipmentService.getAllShipments(params),
    placeholderData: keepPreviousData,
  });
  const useGetById = (id?: string) =>
    useQuery({
      queryKey: KEYS.detail(id ?? ""),
      queryFn:  () => shipmentService.getById(id!),
      enabled:  !!id,
    });

  const useGetDrivers = (params?: GetDriversParams) =>
    useQuery({
      queryKey: KEYS.drivers(params),
      queryFn:  () => shipmentService.getAvailableDrivers(params),
    });

  const invalidate = () => qc.invalidateQueries({ queryKey: KEYS.all });

  const useCreate = () =>
    useMutation({
      mutationFn: (dto: CreateShipmentDto) => shipmentService.createShipment(dto),
      onSuccess: () => { invalidate(); toast.success("Tạo vận đơn thành công!"); },
      onError:   () => toast.error("Tạo vận đơn thất bại!"),
    });

  const useUpdateStatus = () =>
    useMutation({
      mutationFn: ({ id, data }: { id: string; data: UpdateShipmentStatusRequest }) =>
        shipmentService.updateStatus(id, data),
      onSuccess: () => { invalidate(); toast.success("Cập nhật trạng thái thành công!"); },
      onError:   () => toast.error("Cập nhật trạng thái thất bại!"),
    });

  const useAssign = () =>
    useMutation({
      mutationFn: ({ id, data }: { id: string; data: AssignShipmentRequest }) =>
        shipmentService.assignShipment(id, data),
      onSuccess: () => { invalidate(); toast.success("Phân công giao hàng thành công!"); },
      onError:   () => toast.error("Phân công thất bại!"),
    });

  const useUnassign = () =>
    useMutation({
      mutationFn: (id: string) => shipmentService.unassignShipment(id),
      onSuccess: () => { invalidate(); toast.success("Huỷ phân công thành công!"); },
      onError:   () => toast.error("Huỷ phân công thất bại!"),
    });

  const useReassign = () =>
    useMutation({
      mutationFn: ({ id, data }: { id: string; data: ReassignShipmentRequest }) =>
        shipmentService.reassignShipment(id, data),
      onSuccess: () => { invalidate(); toast.success("Chuyển giao hàng thành công!"); },
      onError:   () => toast.error("Chuyển giao hàng thất bại!"),
    });

  const useDispatch = () =>
    useMutation({
      mutationFn: ({ id, data }: { id: string; data?: DispatchShipmentRequest }) =>
        shipmentService.dispatchShipment(id, data),
      onSuccess: () => { invalidate(); toast.success("Tự động điều phối thành công!"); },
      onError:   () => toast.error("Điều phối thất bại!"),
    });

  const useCancel = () =>
    useMutation({
      mutationFn: ({ id, data }: { id: string; data?: CancelShipmentRequest }) =>
        shipmentService.cancelShipment(id, data),
      onSuccess: () => { invalidate(); toast.success("Huỷ vận đơn thành công!"); },
      onError:   () => toast.error("Huỷ vận đơn thất bại!"),
    });

  const useGenerateLabel = () =>
    useMutation({
      mutationFn: (id: string) => shipmentService.generateLabel(id),
      onSuccess: (data) => {
        const url = (data as unknown as { data: { labelUrl: string } }).data?.labelUrl;
        if (url) {
          toast.success("Đã tạo nhãn vận đơn!");
          window.open(url, "_blank");
        }
      },
      onError: () => toast.error("Tạo nhãn thất bại!"),
    });

  const useBatchLabels = () =>
    useMutation({
      mutationFn: (shipmentIds: string[]) => shipmentService.batchGenerateLabels(shipmentIds),
      onSuccess: (data) => {
        const url = (data as unknown as { data: { batchLabelUrl: string } }).data?.batchLabelUrl;
        if (url) {
          toast.success("Đã tạo nhãn hàng loạt!");
          window.open(url, "_blank");
        }
      },
      onError: () => toast.error("Tạo nhãn hàng loạt thất bại!"),
    });

  const useDelete = () =>
    useMutation({
      mutationFn: (id: string) => shipmentService.cancelShipment(id, { reason: "Deleted by admin" }),
      onSuccess: () => { invalidate(); toast.success("Đã xoá vận đơn!"); },
      onError:   () => toast.error("Xoá thất bại!"),
    });

  return {
    useGetAll,
    useGetById,
    useGetDrivers,
    useCreate,
    useUpdateStatus,
    useAssign,
    useUnassign,
    useReassign,
    useDispatch,
    useCancel,
    useGenerateLabel,
    useBatchLabels,
    useDelete,
  };
}
