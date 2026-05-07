import api from "@/src/lib/api";
import { buildQuery } from "@/src/utils/buildQuery";
import {
  PostOffice,
  GetPostOfficesParams,
  GetNearbyPostOfficesParams,
  PostOfficeListResponse,
} from "@/src/types/postOffice";

export const postOfficeService = {
  getAll: (params?: GetPostOfficesParams) => {
    const query = buildQuery(params);
    return api<PostOfficeListResponse>(`/post-offices${query ? `?${query}` : ""}`, { method: "GET" });
  },

  getById: (id: string) =>
    api<PostOffice>(`/post-offices/${id}`, { method: "GET" }),

  getNearby: (params: GetNearbyPostOfficesParams) => {
    const query = buildQuery(params);

    return api<PostOffice[]>(`/post-offices/nearby${query ? `?${query}` : ""}`, { method: "GET" });
  },

  create: (data: Partial<PostOffice>) =>
    api<PostOffice>(`/post-offices`, { method: "POST", body: JSON.stringify(data) }),

  update: (id: string, data: Partial<PostOffice>) =>
    api<PostOffice>(`/post-offices/${id}`, { method: "PUT", body: JSON.stringify(data) }),

  delete: (id: string) =>
    api<void>(`/post-offices/${id}`, { method: "DELETE" }),
};