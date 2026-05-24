export type PostOfficeStatus = "ACTIVE" | "INACTIVE" | "MAINTENANCE";

export interface PostOffice {
  id: string;
  code: string;
  name: string;
  address: string;
  province: string;
  district: string;
  phone: string;
  email: string;
  managerName: string;
  status: PostOfficeStatus;
  totalShipments: number;
  createdAt: string;
}

export interface CreatePostOfficeRequest {
  code: string;
  name: string;
  address: string;
  province: string;
  district: string;
  phone: string;
  email: string;
  managerName: string;
}

export interface UpdatePostOfficeRequest extends Partial<CreatePostOfficeRequest> {
  status?: PostOfficeStatus;
}

export interface GetPostOfficesParams {
  page?: number;
  pageSize?: number;
  search?: string;
  status?: PostOfficeStatus | "";
  province?: string;
}

export interface Pagination {
  currentPage: number;
  totalPages: number;
  totalCount: number;
  hasNext: boolean;
  hasPrevious: boolean;
}

export interface ApiResponse<T> {
  data: T;
  pagination?: Pagination;
  message?: string;
}