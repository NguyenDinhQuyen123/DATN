"use client";

import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import { postOfficeService } from "../services/postOffice.service";

import type {
  GetPostOfficesParams,
  GetNearbyPostOfficesParams,
  CreatePostOfficeRequest,
  UpdatePostOfficeRequest,
} from "@/src/features/post-office/types/postOffice.type";

// GET ALL
export const usePostOffices = (params?: GetPostOfficesParams) =>
  useQuery({
    queryKey: ["post-offices", params],
    queryFn: () => postOfficeService.getAll(params),
  });

// GET BY ID
export const usePostOfficeById = (id?: string) =>
  useQuery({
    queryKey: ["post-office", id],
    queryFn: () => postOfficeService.getById(id!),
    enabled: !!id,
  });

// GET NEARBY
export const useNearbyPostOffices = (params: GetNearbyPostOfficesParams) =>
  useQuery({
    queryKey: ["post-offices-nearby", params],
    queryFn: () => postOfficeService.getNearby(params),
    enabled: !!params.latitude && !!params.longitude,
  });

// CREATE
export const useCreatePostOffice = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreatePostOfficeRequest) =>
      postOfficeService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["post-offices"] });
    },
  });
};

// UPDATE
export const useUpdatePostOffice = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdatePostOfficeRequest }) =>
      postOfficeService.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["post-offices"] });
      queryClient.invalidateQueries({ queryKey: ["post-office", variables.id] });
    },
  });
};

// DELETE
export const useDeletePostOffice = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => postOfficeService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["post-offices"] });
    },
  });
};