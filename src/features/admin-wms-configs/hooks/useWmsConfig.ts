"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { wmsConfigService } from "../services/config.service";
import { UpdateConfigRequest, WmsConfigCategory } from "../types/config.type";
import { toast } from "sonner";

const KEYS = {
  all:     ["wms-configs"] as const,
  grouped: (category: WmsConfigCategory | "") => ["wms-configs", "grouped", category] as const,
};

export function useWmsConfig() {
  const qc = useQueryClient();

  const useGetAll = (category: WmsConfigCategory | "" = "") =>
    useQuery({
      queryKey: KEYS.grouped(category),
      queryFn:  () => wmsConfigService.getAll(category),
      placeholderData: (prev) => prev,
    });

  const useUpdate = () =>
    useMutation({
      mutationFn: ({ key, data }: { key: string; data: UpdateConfigRequest }) =>
        wmsConfigService.update(key, data),
      onSuccess: () => {
        qc.invalidateQueries({ queryKey: KEYS.all });
        toast.success("Cập nhật cấu hình thành công!");
      },
      onError: () => toast.error("Cập nhật cấu hình thất bại!"),
    });

  return { useGetAll, useUpdate };
}
