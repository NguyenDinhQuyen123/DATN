// ============================================================================
// Shared API types — single source of truth.
// DO NOT re-declare these in feature modules.
// ============================================================================

/** Standard API envelope returned by the backend for single-item responses. */
export interface ApiResponse<T> {
  success: boolean;
  message: string | null;
  error: string | null;
  data: T ;
  timestamp: string;
  pagination?: Pagination;
}

/** Pagination metadata returned by the backend. */
export interface Pagination {
  currentPage: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
}

/** Standard API envelope for paginated list responses. */
export interface PaginatedResponse<T> {
  pagination: Pagination;
  data: T[];
  success: boolean;
  message: string | null;
  error: string | null;
  timestamp: string;
}

/** Common pagination query params. */
export interface PaginationParams {
  page?: number;
  pageSize?: number;
}

/**
 * Base user DTO — returned in login responses and user info endpoints.
 * Mirrors the backend's BaseUserDto record.
 */
export interface BaseUserDto {
  id: string;
  fullName: string;
  email: string | null;
  phone: string;
  roles: string[];
  preferredLanguage: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string | null;
  lat: number | null;
  lng: number | null;
  isDeleted: boolean;
  firebaseUid: string | null;
  reportsToUserId: string | null;
  fcmTokens: (string | null)[];
  customerCode?: string;
  profileType?: string;
}
