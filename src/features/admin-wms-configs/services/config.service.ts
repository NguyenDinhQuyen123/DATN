import apiClient from "@/src/shared/lib/api-client";
import { ApiResponse, UpdateConfigRequest, WmsConfig, WmsConfigCategory, WmsConfigGrouped } from "../types/config.type";

const BASE    = "/configs";

interface RawWmsConfig {
  id:          string;
  key:         string;
  value:       string;
  category:    string;
  description: string;
  isActive:    boolean;
  createdAt:   string;
  updatedAt?:  string;
}

interface RawWmsConfigGrouped {
  category:            string;
  categoryDisplayName: string;
  items:              RawWmsConfig[];
}

function mapConfig(raw: RawWmsConfig): WmsConfig {
  return {
    id:          raw.id,
    key:         raw.key,
    value:       raw.value,
    category:    raw.category as WmsConfigCategory,
    description: raw.description,
    isActive:    raw.isActive,
    createdAt:   raw.createdAt,
    updatedAt:   raw.updatedAt,
  };
}

function mapGrouped(raw: RawWmsConfigGrouped): WmsConfigGrouped {
  return {
    category:            raw.category as WmsConfigCategory,
    categoryDisplayName: raw.categoryDisplayName,
    items:               raw.items.map(mapConfig),
  };
}

export const wmsConfigService = {

  async getAll(category?: WmsConfigCategory | ""): Promise<ApiResponse<WmsConfigGrouped[]>> {
    const params: Record<string, string> = {};
    if (category) params["category"] = String(category);

    const res = await apiClient.get<{ data: RawWmsConfigGrouped[] }>(BASE, {
      params,
    });
    return {
      data: res.data.map(mapGrouped),
    };
  },

  async update(key: string, data: UpdateConfigRequest): Promise<ApiResponse<WmsConfig>> {
    const res = await apiClient.put<{ data: RawWmsConfig }>(
      `${BASE}/${key}`,
      data,
    );
    return { data: mapConfig(res.data) };
  },
};
