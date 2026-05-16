import api from "@/src/shared/lib/api";
import { buildQuery } from "@/src/utils/buildQuery";

import type {
  ApiResponse,
  ReceiverAddress,
  ReceiverAddressListResponse,
  GetReceiverAddressesParams,
  CreateReceiverAddressRequest,
  UpdateReceiverAddressRequest,
} from "../types/receiverAddress.type";

export const receiverAddressService = {

  getAll: (
    params?: GetReceiverAddressesParams
  ): Promise<ReceiverAddressListResponse> => {
    const query = buildQuery(params);

    return api(
      `/receiver-addresses${query ? `?${query}` : ""}`,
      {
        method: "GET",
      }
    );
  },

  getById: (
    id: string
  ): Promise<ApiResponse<ReceiverAddress>> => {
    return api(`/receiver-addresses/${id}`, {
      method: "GET",
    });
  },

  create: (
    data: CreateReceiverAddressRequest
  ): Promise<ApiResponse<ReceiverAddress>> => {
    return api(`/receiver-addresses`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
  },

  update: (
    id: string,
    data: UpdateReceiverAddressRequest
  ): Promise<ApiResponse<ReceiverAddress>> => {
    return api(`/receiver-addresses/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
  },


  delete: (
    id: string
  ): Promise<ApiResponse<boolean>> => {
    return api(`/receiver-addresses/${id}`, {
      method: "DELETE",
    });
  },
};