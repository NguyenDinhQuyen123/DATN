"use client";

import { useEffect, useState } from "react";
import { regionService } from "@/src/services/regionsService";
import {  Province, ProvinceApi, Ward, WardApi } from "@/src/types/shipment";



export const useRegion = () => {
  const [provinces, setProvinces] = useState<Province[]>([]);
  const [wards, setWards] = useState<Ward[]>([]);

  const [loadingProvinces, setLoadingProvinces] = useState(false);
  const [loadingWards, setLoadingWards] = useState(false);

  const [selectedProvince, setSelectedProvince] = useState<string | null>(null);
  const [selectedWard, setSelectedWard] = useState<string | null>(null);

  const fetchProvinces = async () => {
    try {
      setLoadingProvinces(true);
      const res = await regionService.getProvinces();
      const mapped: Province[] = (res.data ?? []).map((p: ProvinceApi) => ({
        code: p.provinceCode,
        name: p.provinceName,
      }));
      setProvinces(mapped); 
    } finally {
      setLoadingProvinces(false);
    }
  };

  const fetchWards = async (provinceCode: string) => {
    try {
      setLoadingWards(true);
      const res = await regionService.getWardsByProvince(provinceCode);
      const mapped: Ward[] = (res.data ?? []).map((w: WardApi) => ({
        code: w.wardCode,
        name: w.wardName,
      }));
      setWards(mapped); 
    } finally {
      setLoadingWards(false);
    }
  };

  const onSelectProvince = (provinceCode: string) => {
    if (!provinceCode) return;
    setSelectedProvince(provinceCode);
    setSelectedWard(null);
    fetchWards(provinceCode);
  };

  const onSelectWard = (wardCode: string) => {
    setSelectedWard(wardCode || null);
  };

  useEffect(() => {
    fetchProvinces();
  }, []);

  return {
    provinces,
    wards,
    loadingProvinces,
    loadingWards,
    selectedProvince,
    selectedWard,
    onSelectProvince,
    onSelectWard,
  };
};