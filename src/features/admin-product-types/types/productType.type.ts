
export interface ProductType {
  id: string;
  code: string;
  name: string;
  weightMin: number;
  weightMax: number;

  createdAt?: string;
  updatedAt?: string;
}

export interface Pagination {
  currentPage: number;
  pageSize: number;

  totalCount: number;
  totalPages: number;

  hasNext: boolean;
  hasPrevious: boolean;
}

export interface ProductTypeListData {
  pagination: Pagination;

  data: ProductType[];

  success: boolean;
  message: string | null;
  error: string | null;

  timestamp: string;
}

export interface GetProductTypesParams {
  page?: number;
  pageSize?: number;
  search?: string;
  typeId?: string;
}

export type CreateProductTypeRequest = {
  code: string;
  name: string;

  weightMin: number;
  weightMax: number;
};

export type UpdateProductTypeRequest =
  Partial<CreateProductTypeRequest>;

export interface ApiResponse<T> {
  success: boolean;

  message?: string | null;
  error?: string | null;

  data: T;

  timestamp?: string;
}