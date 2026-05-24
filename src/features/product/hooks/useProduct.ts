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

// GET ALL
export const useProducts = (
  params?: GetProductsParams
) => {
  return useQuery({
    queryKey: ["products", params],

    queryFn: () =>
      productService.getAll(params),
  });
};

// GET BY ID
export const useProductById = (
  id?: string
) => {
  return useQuery({
    queryKey: ["product", id],

    queryFn: () =>
      productService.getById(id!),

    enabled: !!id,
  });
};

// CREATE
export const useCreateProduct = () => {
  const queryClient = useQueryClient();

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
export const useUpdateProduct = () => {
  const queryClient = useQueryClient();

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
export const useDeleteProduct = () => {
  const queryClient = useQueryClient();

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