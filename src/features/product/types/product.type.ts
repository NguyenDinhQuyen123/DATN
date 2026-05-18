
export interface Product {
  id: string;

  productCode: string;
  productName: string;

  weightKg: number;

  productTypeCode: string;
  productStatus: string;

  orderCount: number;

  userId: string;

  imageUrls: string[];

  createdBy?: string;
  createdByName?: string;
  timestamps?: string;
  updatedBy?: string;
  updatedByName?: string;

}

export interface Pagination {
  currentPage: number;
  pageSize: number;

  totalCount: number;
  totalPages: number;

  hasNext: boolean;
  hasPrevious: boolean;
}

export interface ProductListData {
  pagination: Pagination;
  data: Product[];

  success: boolean;
  message: string | null;
  error: string | null;
  timestamp: string;

}
export type ProductTypeOption = {
  id: string;
  code: string;
  name: string;
};


export interface GetProductsParams {
  page?: number;
  pageSize?: number;

  search?: string;

  productTypeCode?: string;
  productStatus?: string;
}

export interface CreateProductRequest {
  productCode: string;
  productName: string;

  weightKg: number;

  productTypeCode: string;

  userId: string;
}

export interface UpdateProductRequest {
  productCode?: string;
  productName?: string;

  weightKg?: number;

  productTypeCode?: string;

  productStatus?: string;

  userId?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string | null;
  error?: string | null;

  data: T;

  timestamp?: string;
}