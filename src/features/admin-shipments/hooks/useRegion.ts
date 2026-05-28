"use client";

import { useCallback, useEffect, useState } from "react";
import { regionService } from "@/src/features/region/services/region.service";

import type {
  Province,
  ProvinceApi,
  Ward,
  WardApi,
} from "../types/region.type";

export const useRegion = () => {
  const [provinces, setProvinces] = useState<Province[]>([]);
  const [wards, setWards] = useState<Ward[]>([]);

  const [loadingProvinces, setLoadingProvinces] = useState(false);
  const [loadingWards, setLoadingWards] = useState(false);

  const [error, setError] = useState<string | null>(null);

  const [selectedProvince, setSelectedProvince] = useState<string | null>(null);
  const [selectedWard, setSelectedWard] = useState<string | null>(null);

  const fetchProvinces = useCallback(async () => {
    try {
      setLoadingProvinces(true);
      setError(null);

      const res = await regionService.getProvinces();

      const data = res.data ?? [];

      const mapped: Province[] = data.map((p: ProvinceApi) => ({
        code: p.provinceCode,
        name: p.provinceName,
      }));

      setProvinces(mapped);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Failed to load provinces");
      }
    } finally {
      setLoadingProvinces(false);
    }
  }, []);

  const fetchWards = useCallback(async (provinceCode: string) => {
    if (!provinceCode) return;

    try {
      setLoadingWards(true);
      setError(null);

      const res = await regionService.getWardsByProvince(provinceCode);

      const data = res.data ?? [];

      const mapped: Ward[] = data.map((w: WardApi) => ({
        code: w.wardCode,
        name: w.wardName,
      }));

      setWards(mapped);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Failed to load wards");
      }
    } finally {
      setLoadingWards(false);
    }
  }, []);


  const onSelectProvince = useCallback(
    (provinceCode: string) => {
      if (!provinceCode) return;

      setSelectedProvince(provinceCode);
      setSelectedWard(null);
      setWards([]);

      fetchWards(provinceCode);
    },
    [fetchWards]
  );


  const onSelectWard = useCallback((wardCode: string) => {
    setSelectedWard(wardCode || null);
  }, []);


  useEffect(() => {
    fetchProvinces();
  }, [fetchProvinces]);

  return {
    provinces,
    wards,

    loadingProvinces,
    loadingWards,

    error,

    selectedProvince,
    selectedWard,

    onSelectProvince,
    onSelectWard,

    fetchProvinces,
    fetchWards,
  };
};