"use client";

import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import { productTypeService } from "../services/productType.service";

import type {
  CreateProductTypeRequest,
  GetProductTypesParams,
  UpdateProductTypeRequest,
} from "../types/productType.type";

export const useProductTypes = (
  params?: GetProductTypesParams
) => {
  return useQuery({
    queryKey: [
      "product-types",
      params,
    ],

    queryFn: () =>
      productTypeService.getAll(params),
  });
};

export const useProductTypeById = (
  id?: string
) => {
  return useQuery({
    queryKey: [
      "product-type",
      id,
    ],

    queryFn: () =>
      productTypeService.getById(id!),

    enabled: !!id,
  });
};

export const useCreateProductType =
  () => {
    const queryClient =
      useQueryClient();

    return useMutation({
      mutationFn: (
        data: CreateProductTypeRequest
      ) =>
        productTypeService.create(
          data
        ),

      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: [
            "product-types",
          ],
        });
      },
    });
  };


export const useUpdateProductType =
  () => {
    const queryClient =
      useQueryClient();

    return useMutation({
      mutationFn: ({
        id,
        data,
      }: {
        id: string;
        data: UpdateProductTypeRequest;
      }) =>
        productTypeService.update(
          id,
          data
        ),

      onSuccess: (
        _,
        variables
      ) => {
        queryClient.invalidateQueries({
          queryKey: [
            "product-types",
          ],
        });

        queryClient.invalidateQueries({
          queryKey: [
            "product-type",
            variables.id,
          ],
        });
      },
    });
  };

export const useDeleteProductType =
  () => {
    const queryClient =
      useQueryClient();

    return useMutation({
      mutationFn: (
        id: string
      ) =>
        productTypeService.delete(
          id
        ),

      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: [
            "product-types",
          ],
        });
      },
    });
  };
