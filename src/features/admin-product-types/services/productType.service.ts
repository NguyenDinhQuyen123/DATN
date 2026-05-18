
import api from "@/src/shared/lib/api";
import { buildQuery } from "@/src/utils/buildQuery";

import type {
  ApiResponse,
  ProductType,
  ProductTypeListData,
  GetProductTypesParams,
  CreateProductTypeRequest,
  UpdateProductTypeRequest,
} from "../types/productType.type";

export const productTypeService = {
  // GET ALL
  getAll: (params?: GetProductTypesParams) => {
    const query = buildQuery(params);

    return api<ProductTypeListData>(
      `/product-types${query ? `?${query}` : ""}`,
      {
        method: "GET",
      }
    );
  },

  // GET BY ID
  getById: (id: string) =>
    api<ApiResponse<ProductType>>(
      `/product-types/${id}`,
      {
        method: "GET",
      }
    ),

  // CREATE
  create: (data: CreateProductTypeRequest) =>
    api<ApiResponse<ProductType>>(
      `/product-types`,
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify(data),
      }
    ),

  // UPDATE
  update: (
    id: string,
    data: UpdateProductTypeRequest
  ) =>
    api<ApiResponse<ProductType>>(
      `/product-types/${id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify(data),
      }
    ),

  // DELETE
  delete: (id: string) =>
    api<ApiResponse<boolean>>(
      `/product-types/${id}`,
      {
        method: "DELETE",
      }
    ),
};