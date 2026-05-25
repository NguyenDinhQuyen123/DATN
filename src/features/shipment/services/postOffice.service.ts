// ─── PostOffice API Service ─────────────────────────────────────────────────────────
// Calls: /api/v1/post-offices
//
// API responses use the shared envelope:
//   { data, success, message, error }              — single resource
//   { data, pagination, success, message, error } — paged list
//
// The apiClient interceptors already unwrap response.data, so the service
// receives the inner object directly.

import apiClient from "@/src/shared/lib/api-client";
import {
    ApiResponse,
    CreatePostOfficeRequest,
    GetPostOfficesParams,
    PostOffice,
    PostOfficeStatus,
    UpdatePostOfficeRequest,
} from "../types/postOffice.type";

// ─── Raw response types ─────────────────────────────────────────────────────────

interface RawPostOfficeHours {
    id: string;
    dayOfWeek: number;
    openTime: string;
    closeTime: string;
}

interface RawPostOffice {
    id: string;
    name: string;
    code: string;
    description?: string;
    isActive: boolean;
    province?: string;
    address?: string;
    phone?: string;
    latitude?: number;
    longitude?: number;
    postOfficeHours?: RawPostOfficeHours[];
}

interface RawPagination {
    currentPage: number;
    pageSize: number;
    totalCount: number;
    totalPages: number;
    hasNext: boolean;
    hasPrevious: boolean;
}

interface RawListResponse {
    data: RawPostOffice[];
    pagination: RawPagination;
}

interface RawSingleResponse {
    data: RawPostOffice;
}

// ─── Mappers ───────────────────────────────────────────────────────────────────

function mapStatus(isActive: boolean): "ACTIVE" | "INACTIVE" | "MAINTENANCE" {
    return isActive ? "ACTIVE" : "INACTIVE";
}

function mapStatusToIsActive(
    status: PostOfficeStatus | "" | null | undefined
): boolean | null | undefined {
    if (status === null || status === undefined) return undefined;
    if (status === "") return null; // "All" — no filter
    return status === "ACTIVE";
}

function mapHours(raw?: RawPostOfficeHours[]): PostOffice["postOfficeHours"] | undefined {
    if (!raw) return undefined;
    return raw.map((h) => ({ ...h }));
}

function mapPostOffice(raw: RawPostOffice): PostOffice {
    return {
        id: raw.id,
        code: raw.code,
        name: raw.name,
        description: raw.description,
        address: raw.address,
        province: raw.province,
        phone: raw.phone,
        latitude: raw.latitude,
        longitude: raw.longitude,
        status: mapStatus(raw.isActive),
        postOfficeHours: mapHours(raw.postOfficeHours),
    };
}

// ─── Service ───────────────────────────────────────────────────────────────────

export const postOfficeService = {

    // ── List ─────────────────────────────────────────────────────────────────────

    async getAll(params: GetPostOfficesParams): Promise<ApiResponse<PostOffice[]>> {
        const res = await apiClient.get<RawListResponse>("/post-offices", {
            params: {
                page: params.page ?? 1,
                pageSize: params.pageSize ?? 10,
                ...(params.search && { search: params.search }),
                ...(params.province && { province: params.province }),
                isActive: mapStatusToIsActive(params.status),
            },
        });

        const p = res.pagination;
        return {
            data: res.data.map(mapPostOffice),
            pagination: {
                currentPage: p.currentPage,
                pageSize: p.pageSize,
                totalCount: p.totalCount,
                totalPages: p.totalPages,
                hasNext: p.hasNext,
                hasPrevious: p.hasPrevious,
            },
        };
    },

    async getNearBy(latitude?: number, longitude?: number): Promise<ApiResponse<PostOffice[]>> {
        if (!latitude || !longitude) { throw new DOMException("Missing latitude or longitude") };
        const res = await apiClient.get<RawListResponse>("/post-offices/nearby", {
            params: {
                latitude,
                longitude,
            },
        });
        return { data: res.data.map(mapPostOffice) };
    },

    // ── Single ────────────────────────────────────────────────────────────────────

    async getById(id: string): Promise<ApiResponse<PostOffice>> {
        const res = await apiClient.get<RawSingleResponse>(`/post-offices/${id}`);
        return { data: mapPostOffice(res.data) };
    },

    // ── Create ───────────────────────────────────────────────────────────────────

    async create(data: CreatePostOfficeRequest): Promise<ApiResponse<PostOffice>> {
        const res = await apiClient.post<RawSingleResponse>("/post-offices", {
            name: data.name,
            code: data.code,
            description: data.description,
            province: data.province,
            address: data.address,
            phone: data.phone,
            latitude: data.latitude,
            longitude: data.longitude,
            postOfficeHours: data.postOfficeHours,
        });
        return { data: mapPostOffice(res.data) };
    },

    // ── Update ───────────────────────────────────────────────────────────────────

    async update(id: string, data: UpdatePostOfficeRequest): Promise<ApiResponse<PostOffice>> {
        const res = await apiClient.put<RawSingleResponse>(`/post-offices/${id}`, {
            name: data.name,
            code: data.code,
            description: data.description,
            isActive: data.isActive,
            province: data.province,
            address: data.address,
            phone: data.phone,
            latitude: data.latitude,
            longitude: data.longitude,
            postOfficeHours: data.postOfficeHours,
        });
        return { data: mapPostOffice(res.data) };
    },

    // ── Delete ───────────────────────────────────────────────────────────────────

    async delete(id: string): Promise<ApiResponse<void>> {
        await apiClient.delete(`/post-offices/${id}`);
        return { data: undefined };
    },
};
