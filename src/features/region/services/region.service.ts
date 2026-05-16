import api from "@/src/shared/lib/api";
import { buildQuery } from "@/src/utils/buildQuery";

import type {
  ProvinceApi,
  WardApi,
  RegionResponse,
} from "../types/region.type";

export const regionService = {

  getProvinces: () =>
    api<RegionResponse<ProvinceApi>>("/regions/level1", {
      method: "GET",
    }),


  getWardsByProvince: (level1Code: string) => {
    const query = buildQuery({ level1Code });

    return api<RegionResponse<WardApi>>(
      `/regions/level2${query ? `?${query}` : ""}`,
      {
        method: "GET",
      }
    );
  },
};