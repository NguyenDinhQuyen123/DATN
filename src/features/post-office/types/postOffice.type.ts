export interface ApiResponse<T> {
  success: boolean;
  message: string | null;
  error: string | null;
  data: T;
  timestamp: string;
}

export interface PostOffice {
  id: string;

  name: string;
  code: string;

  description?: string;

  isActive: boolean;

  province: string;
  address: string;
  phone: string;

  latitude: number;
  longitude: number;

  postOfficeHours: unknown | null;
}

export interface PostOfficePaginationType {
  currentPage: number;
  pageSize: number;

  totalCount: number;
  totalPages: number;

  hasNext: boolean;
  hasPrevious: boolean;
}

export interface PostOfficeListResponse {
  pagination: PostOfficePaginationType;

  data: PostOffice[];

  success: boolean;
  message: string | null;
  error: string | null;

  timestamp: string;
}

export interface GetPostOfficesParams {
  page?: number;
  pageSize?: number;

  search?: string;
  province?: string;

  isActive?: boolean;
}

export interface GetNearbyPostOfficesParams {
  latitude: number;
  longitude: number;

  radiusKm?: number;

  page?: number;
  pageSize?: number;

  isActive?: boolean;
}

export interface CreatePostOfficeRequest {
  name: string;
  code: string;

  description?: string;

  isActive: boolean;

  province: string;
  address: string;
  phone: string;

  latitude: number;
  longitude: number;

  postOfficeHours?: unknown | null;
}

export type UpdatePostOfficeRequest
  = Partial<CreatePostOfficeRequest>;