import api from "@/src/lib/api";
import { ProvinceApi, RegionResponse, WardApi } from "@/src/types/shipment";

export const regionService = {
  getProvinces: () =>
    api<RegionResponse<ProvinceApi>>("/regions/level1", {
      method: "GET",
    }),

  getWardsByProvince: (level1Code: string) =>
    api<RegionResponse<WardApi>>(`/regions/level2?level1Code=${level1Code}`, {
      method: "GET",
    }),
};