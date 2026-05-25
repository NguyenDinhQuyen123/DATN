// ─── Status ─────────────────────────────────────────────────────────────────────
// Backend uses isActive (bool). UI uses "ACTIVE" | "INACTIVE" | "MAINTENANCE".
// "MAINTENANCE" is a UI-only concept; the API only has isActive (true/false).

export type PostOfficeStatus = "ACTIVE" | "INACTIVE" | "MAINTENANCE";

// ─── PostOfficeHours ────────────────────────────────────────────────────────────
// Mirrors backend PostOfficeHoursDto / PostOfficeHoursRequest.

export interface PostOfficeHours {
    id: string;
    dayOfWeek: number;
    openTime: string;  // "HH:mm:ss"
    closeTime: string; // "HH:mm:ss"
}

// ─── Main Entity ───────────────────────────────────────────────────────────────
// Mirrors backend PostOfficeDto.

export interface PostOffice {
    id: string;
    code: string;
    name: string;
    description?: string;
    address?: string;
    province?: string;
    phone?: string;
    status: PostOfficeStatus;
    latitude?: number;
    longitude?: number;
    postOfficeHours?: PostOfficeHours[];
}

// ─── Request Types ─────────────────────────────────────────────────────────────

export interface CreatePostOfficeRequest {
    code: string;
    name: string;
    description?: string;
    province?: string;
    address?: string;
    phone?: string;
    latitude?: number;
    longitude?: number;
    postOfficeHours?: PostOfficeHours[];
}

export interface UpdatePostOfficeRequest {
    code: string;
    name: string;
    description?: string;
    isActive: boolean;
    province?: string;
    address?: string;
    phone?: string;
    latitude?: number;
    longitude?: number;
    postOfficeHours?: PostOfficeHours[];
}

// ─── Query Params ─────────────────────────────────────────────────────────────

export interface GetPostOfficesParams {
    page?: number;
    pageSize?: number;
    search?: string;
    province?: string;
    status?: PostOfficeStatus | "" | null;
    latitude?: number;
    longitude?: number;
    radiusKm?: number;
}

// ─── Pagination ────────────────────────────────────────────────────────────────

export interface Pagination {
    currentPage: number;
    pageSize: number;
    totalCount: number;
    totalPages: number;
    hasNext: boolean;
    hasPrevious: boolean;
}

// ─── ApiResponse ───────────────────────────────────────────────────────────────

export interface ApiResponse<T> {
    data: T;
    pagination?: Pagination;
    message?: string;
}