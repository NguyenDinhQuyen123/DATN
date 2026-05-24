export type WmsConfigCategory =
  | "ShippingPricing"
  | "SlaSettings"
  | "ShipmentLimits"
  | "IntegrationSettings"
  | "SystemSettings";

export interface WmsConfig {
  id: string;
  key: string;
  value: string;
  category: WmsConfigCategory;
  description: string;
  isActive: boolean;
  createdAt: string;
  updatedAt?: string;
}

export interface WmsConfigGrouped {
  category: WmsConfigCategory;
  categoryDisplayName: string;
  items: WmsConfig[];
}

export interface GetConfigsParams {
  category?: WmsConfigCategory | "";
}

export interface UpdateConfigRequest {
  newValue: string;
}

export interface PaginationMeta {
  currentPage: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
}

export interface ApiResponse<T> {
  data: T;
  pagination?: PaginationMeta;
  message?: string;
}
