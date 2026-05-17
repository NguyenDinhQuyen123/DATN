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
} from "../types/postOffice.type";

export const usePostOffice = () => {
  const queryClient = useQueryClient();

  // GET ALL
  const useGetAll = (params?: GetPostOfficesParams) =>
    useQuery({
      queryKey: ["post-offices", params],
      queryFn: () => postOfficeService.getAll(params),
    });

  // GET BY ID
  const useGetById = (id?: string) =>
    useQuery({
      queryKey: ["post-office", id],
      queryFn: () => postOfficeService.getById(id!),
      enabled: !!id,
    });

  // GET NEARBY
  const useGetNearby = (params: GetNearbyPostOfficesParams) =>
    useQuery({
      queryKey: ["post-offices-nearby", params],
      queryFn: () => postOfficeService.getNearby(params),
      enabled: !!params.latitude && !!params.longitude,
    });

  // CREATE
  const useCreate = () =>
    useMutation({
      mutationFn: (data: CreatePostOfficeRequest) =>
        postOfficeService.create(data),
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["post-offices"] });
      },
    });

  // UPDATE
  const useUpdate = () =>
    useMutation({
      mutationFn: ({ id, data }: { id: string; data: UpdatePostOfficeRequest }) =>
        postOfficeService.update(id, data),
      onSuccess: (_, variables) => {
        queryClient.invalidateQueries({ queryKey: ["post-offices"] });
        queryClient.invalidateQueries({ queryKey: ["post-office", variables.id] });
      },
    });

  // DELETE
  const useDelete = () =>
    useMutation({
      mutationFn: (id: string) => postOfficeService.delete(id),
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["post-offices"] });
      },
    });

  return {
    useGetAll,
    useGetById,
    useGetNearby,
    useCreate,
    useUpdate,
    useDelete,
  };
};