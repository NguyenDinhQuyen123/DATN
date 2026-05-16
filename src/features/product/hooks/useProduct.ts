
"use client";

import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import { productService } from "../services/product.service";

import type {
  CreateProductRequest,
  GetProductsParams,
  UpdateProductRequest,
} from "../types/product.type";

export const useProduct = () => {
  const queryClient = useQueryClient();

  // GET ALL
  const useGetAll = (
    params?: GetProductsParams
  ) => {
    return useQuery({
      queryKey: ["products", params],

      queryFn: () =>
        productService.getAll(params),
    });
  };

  // GET BY ID
  const useGetById = (id?: string) => {
    return useQuery({
      queryKey: ["product", id],

      queryFn: () =>
        productService.getById(id!),

      enabled: !!id,
    });
  };

  // CREATE
  const useCreate = () => {
    return useMutation({
      mutationFn: (
        data: CreateProductRequest
      ) => productService.create(data),

      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["products"],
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
        data: UpdateProductRequest;
      }) =>
        productService.update(id, data),

      onSuccess: (_, variables) => {
        queryClient.invalidateQueries({
          queryKey: ["products"],
        });

        queryClient.invalidateQueries({
          queryKey: [
            "product",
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
        productService.delete(id),

      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["products"],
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