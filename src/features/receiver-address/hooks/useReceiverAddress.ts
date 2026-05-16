"use client";

import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import { receiverAddressService } from "../services/receiverAddress.service";

import type {
  GetReceiverAddressesParams,
  CreateReceiverAddressRequest,
  UpdateReceiverAddressRequest,
  ReceiverAddress,
  ReceiverAddressListResponse,
} from "../types/receiverAddress.type";


export const useReceiverAddresses = (
  params?: GetReceiverAddressesParams
) => {
  return useQuery<
    ReceiverAddressListResponse,
    Error,
    { items: ReceiverAddress[]; pagination: ReceiverAddressListResponse["pagination"] }
  >({
    queryKey: [
      "receiver-addresses",
      params?.page,
      params?.pageSize,
      params?.search,
    ],

    queryFn: () =>
      receiverAddressService.getAll(params),

    select: (res) => ({
      items: res.data,
      pagination: res.pagination,
    }),
  });
};


export const useReceiverAddress = (
  id?: string
) => {
  return useQuery({
    queryKey: ["receiver-address", id],

    queryFn: () =>
      receiverAddressService.getById(id!).then(
        (res) => res.data
      ),

    enabled: !!id,
  });
};

export const useCreateReceiverAddress =
  () => {
    const queryClient = useQueryClient();

    return useMutation({
      mutationFn: (
        data: CreateReceiverAddressRequest
      ) =>
        receiverAddressService.create(data),

      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["receiver-addresses"],
        });
      },
    });
  };

export const useUpdateReceiverAddress =
  () => {
    const queryClient = useQueryClient();

    return useMutation({
      mutationFn: ({
        id,
        data,
      }: {
        id: string;
        data: UpdateReceiverAddressRequest;
      }) =>
        receiverAddressService.update(
          id,
          data
        ),

      onSuccess: (_, variables) => {
        queryClient.invalidateQueries({
          queryKey: ["receiver-addresses"],
        });

        queryClient.invalidateQueries({
          queryKey: [
            "receiver-address",
            variables.id,
          ],
        });
      },
    });
  };


export const useDeleteReceiverAddress =
  () => {
    const queryClient = useQueryClient();

    return useMutation({
      mutationFn: (id: string) =>
        receiverAddressService.delete(id),

      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["receiver-addresses"],
        });
      },
    });
  };