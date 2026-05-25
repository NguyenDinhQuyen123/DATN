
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

export type ProductForm = {
  productCode: string;
  productName: string;
  weightKg: number;
  productTypeCode: string;
};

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

