import api from "@/src/shared/lib/api";
import { buildQuery } from "@/src/utils/buildQuery";

import type {
  PostOffice,
  PostOfficeListResponse,
  GetPostOfficesParams,
  GetNearbyPostOfficesParams,
  CreatePostOfficeRequest,
  UpdatePostOfficeRequest,
  ApiResponse,
} from "@/src/features/postOffice/types/postOffice.type";

export const postOfficeService = {
  getAll: async (
    params?: GetPostOfficesParams
  ): Promise<PostOfficeListResponse> => {
    const query = buildQuery(params);

    return api<PostOfficeListResponse>(
      `/post-offices${query ? `?${query}` : ""}`,
      {
        method: "GET",
      }
    );
  },

  getById: async (id: string): Promise<PostOffice> => {
    const res = await api<ApiResponse<PostOffice>>(
      `/post-offices/${id}`,
      {
        method: "GET",
      }
    );

    if (!res.success) {
      throw new Error(
        res.error ?? "Failed to get post office"
      );
    }

    return res.data;
  },

  getNearby: async (
    params: GetNearbyPostOfficesParams
  ): Promise<PostOfficeListResponse> => {
    const query = buildQuery(params);

    return api<PostOfficeListResponse>(
      `/post-offices/nearby${query ? `?${query}` : ""}`,
      {
        method: "GET",
      }
    );
  },

  create: async (
    data: CreatePostOfficeRequest
  ): Promise<PostOffice> => {
    const res = await api<ApiResponse<PostOffice>>(
      `/post-offices`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      }
    );

    if (!res.success) {
      throw new Error(
        res.error ?? "Failed to create post office"
      );
    }

    return res.data;
  },

  update: async (
    id: string,
    data: UpdatePostOfficeRequest
  ): Promise<PostOffice> => {
    const res = await api<ApiResponse<PostOffice>>(
      `/post-offices/${id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      }
    );

    if (!res.success) {
      throw new Error(
        res.error ?? "Failed to update post office"
      );
    }

    return res.data;
  },

  delete: async (id: string): Promise<boolean> => {
    const res = await api<ApiResponse<boolean>>(
      `/post-offices/${id}`,
      {
        method: "DELETE",
      }
    );

    if (!res.success) {
      throw new Error(
        res.error ?? "Failed to delete post office"
      );
    }

    return res.data;
  },
};