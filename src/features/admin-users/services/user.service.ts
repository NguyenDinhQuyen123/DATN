import apiClient from "@/src/shared/lib/api-client";
import {
  ApiResponse,
  CreateUserRequest,
  GetUsersParams,
  UpdateUserRequest,
  User,
  UserDetail,
  UserRole,
} from "../types/user.type";

// ─── Config ───────────────────────────────────────────────────────────────────

const BASE    = "/users";
const HEADERS = { headers: { "X-User-Role": "ADMIN" } };

// ─── Raw types từ backend ─────────────────────────────────────────────────────

interface RawUser {
  id:          string;
  fullName:    string;
  email:       string | null;
  phone:       string | null;
  roles:       string[];
  isActive:    boolean;
  profileType: string;
  createdAt:   string;
  updatedAt:   string;
}

interface RawPagination {
  currentPage: number;
  pageSize:    number;
  totalCount:  number;
  totalPages:  number;
  hasNext:     boolean;
  hasPrevious: boolean;
}

interface RawListResponse {
  data:       RawUser[];
  pagination: RawPagination;
}

interface RawSingleResponse {
  data: RawUser;
}

// ─── Map backend → internal types ────────────────────────────────────────────

function mapRole(roles: string[]): UserRole {
  if (roles.includes("SUPER_ADMIN")) return "SUPER_ADMIN";
  if (roles.includes("ADMIN"))       return "ADMIN";
  if (roles.includes("MANAGER"))     return "MANAGER";
  if (roles.includes("DELIVERY"))    return "SHIPPER";
  if (roles.includes("STAFF"))       return "CUSTOMER_SUPPORT";
  return "CUSTOMER";
}

function mapUser(raw: RawUser): User {
  return {
    id:              raw.id,
    fullName:        raw.fullName,
    email:           raw.email ?? "",
    phone:           raw.phone ?? undefined,
    role:            mapRole(raw.roles),
    status:          raw.isActive ? "ACTIVE" : "BLOCKED",
    isEmailVerified: !!raw.email,
    isPhoneVerified: !!raw.phone,
    createdAt:       raw.createdAt,
    updatedAt:       raw.updatedAt,
  };
}

// ─── Service ──────────────────────────────────────────────────────────────────

export const userService = {

  async getAll(params: GetUsersParams): Promise<ApiResponse<User[]>> {
    const res = await apiClient.get<RawListResponse>(BASE, {
      params: {
        page:     params.page     ?? 1,
        pageSize: params.pageSize ?? 10,
        ...(params.search && { search: params.search }),
        ...(params.role   && { role:   params.role   }),
        ...(params.status && { status: params.status }),
      },
      ...HEADERS,
    });

    const p = res.pagination;
    return {
      data: res.data.map(mapUser),
      pagination: {
        page:        p.currentPage,
        pageSize:    p.pageSize,
        totalCount:  p.totalCount,
        totalPages:  p.totalPages,
        hasNext:     p.hasNext,
        hasPrevious: p.hasPrevious,
      },
    };
  },

  async getById(id: string): Promise<ApiResponse<UserDetail>> {
    const res = await apiClient.get<RawSingleResponse>(`${BASE}/${id}`, HEADERS);
    const user = mapUser(res.data);
    return {
      data: {
        ...user,
        stats:        { totalOrders: 0, completedOrders: 0, cancelledOrders: 0, totalShipments: 0, deliveredShipments: 0, failedShipments: 0, returnedShipments: 0 },
        orders:       [],
        shipments:    [],
        securityLogs: [],
        activities:   [],
        permissions:  [],
      },
    };
  },

  async create(data: CreateUserRequest): Promise<ApiResponse<User>> {
    const res = await apiClient.post<RawSingleResponse>(BASE, {
      fullName: data.fullName,
      email:    data.email,
      phone:    data.phone,
      roles:    [data.role],
    }, HEADERS);
    return { data: mapUser(res.data) };
  },

  async update(id: string, data: UpdateUserRequest): Promise<ApiResponse<User>> {
    const body: Record<string, unknown> = { ...data };
    if (data.role)   { body.roles    = [data.role];              delete body.role;   }
    if (data.status) { body.isActive = data.status === "ACTIVE"; delete body.status; }

    const res = await apiClient.put<RawSingleResponse>(`${BASE}/${id}`, body, HEADERS);
    return { data: mapUser(res.data) };
  },

  async delete(id: string): Promise<ApiResponse<void>> {
    await apiClient.delete(`${BASE}/${id}`, HEADERS);
    return { data: undefined };
  },

  async resetPassword(id: string): Promise<ApiResponse<{ tempPassword: string }>> {
    const res = await apiClient.put<{ data: { tempPassword: string } }>(
      `${BASE}/${id}/reset-password`, {}, HEADERS
    );
    return { data: res.data };
  },

  async block(id: string):   Promise<ApiResponse<User>> { return userService.update(id, { status: "BLOCKED"   }); },
  async unblock(id: string): Promise<ApiResponse<User>> { return userService.update(id, { status: "ACTIVE"    }); },
  async suspend(id: string): Promise<ApiResponse<User>> { return userService.update(id, { status: "SUSPENDED" }); },

  async verifyUser(id: string): Promise<ApiResponse<User>> {
    return userService.update(id, { status: "ACTIVE" } as UpdateUserRequest);
  },

  async changeRole(id: string, role: UserRole): Promise<ApiResponse<User>> {
    return userService.update(id, { role });
  },
};