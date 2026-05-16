
import api from "@/src/shared/lib/api";
import { buildQuery } from "@/src/utils/buildQuery";

import type {
  ApiResponse,
  Product,
  ProductListData,
  GetProductsParams,
  CreateProductRequest,
  UpdateProductRequest,
} from "../types/product.type";

export const productService = {
  // GET ALL
  getAll: (params?: GetProductsParams) => {
    const query = buildQuery(params);

    return api<ProductListData>(
      `/products${query ? `?${query}` : ""}`,
      {
        method: "GET",
      }
    );
  },

  // GET BY ID
  getById: (id: string) =>
    api<ApiResponse<Product>>(
      `/products/${id}`,
      {
        method: "GET",
      }
    ),

  // CREATE
  create: (data: CreateProductRequest) =>
    api<ApiResponse<Product>>(`/products`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    }),

  // UPDATE
  update: (
    id: string,
    data: UpdateProductRequest
  ) =>
    api<ApiResponse<Product>>(
      `/products/${id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      }
    ),

  // DELETE
  delete: (id: string) =>
    api<ApiResponse<boolean>>(
      `/products/${id}`,
      {
        method: "DELETE",
      }
    ),
};