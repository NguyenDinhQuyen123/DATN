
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

export const useProductType = () => {
  const queryClient = useQueryClient();

  // GET ALL
  const useGetAll = (
    params?: GetProductTypesParams
  ) => {
    return useQuery({
      queryKey: ["product-types", params],
      queryFn: () =>
        productTypeService.getAll(params),
    });
  };

  // GET BY ID
  const useGetById = (id?: string) => {
    return useQuery({
      queryKey: ["product-type", id],
      queryFn: () =>
        productTypeService.getById(id!),
      enabled: !!id,
    });
  };

  // CREATE
  const useCreate = () => {
    return useMutation({
      mutationFn: (
        data: CreateProductTypeRequest
      ) => productTypeService.create(data),

      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["product-types"],
        });
      },
    });
  };

  // UPDATE
  const useUpdate = () => {
    return useMutation({
      mutationFn: ({
        id,
        data,
      }: {
        id: string;
        data: UpdateProductTypeRequest;
      }) =>
        productTypeService.update(id, data),

      onSuccess: (_, variables) => {
        queryClient.invalidateQueries({
          queryKey: ["product-types"],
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

  // DELETE
  const useDelete = () => {
    return useMutation({
      mutationFn: (id: string) =>
        productTypeService.delete(id),

      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["product-types"],
        });
      },
    });
  };

  return {
    useGetAll,
    useGetById,
    useCreate,
    useUpdate,
    useDelete,
  };
};