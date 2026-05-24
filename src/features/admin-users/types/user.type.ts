export type UserRole =
  | "SUPER_ADMIN"
  | "ADMIN"
  | "MANAGER"
  | "CUSTOMER_SUPPORT"
  | "SHIPPER"
  | "CUSTOMER";

export type UserStatus =
  | "ACTIVE"
  | "BLOCKED"
  | "SUSPENDED"
  | "PENDING"
  | "DELETED";

export interface User {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  avatar?: string;
  role: UserRole;
  status: UserStatus;
  createdAt: string;
  updatedAt: string;
  lastLoginAt?: string;
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
}

export interface UserDetail extends User {
  orders: UserOrderSummary[];
  shipments: UserShipmentSummary[];
  securityLogs: SecurityLog[];
  activities: ActivityLog[];
  permissions: string[];
  stats: UserStats;
}

export interface UserStats {
  totalOrders: number;
  completedOrders: number;
  cancelledOrders: number;
  totalShipments: number;
  deliveredShipments: number;
  failedShipments: number;
  returnedShipments: number;
}

export interface UserOrderSummary {
  id: string;
  code: string;
  status: string;
  total: number;
  createdAt: string;
}

export interface UserShipmentSummary {
  id: string;
  trackingCode: string;
  status: string;
  createdAt: string;
}

export interface SecurityLog {
  id: string;
  action: string;
  ip: string;
  userAgent: string;
  createdAt: string;
}

export interface ActivityLog {
  id: string;
  action: string;
  detail: string;
  createdAt: string;
}

export interface GetUsersParams {
  page?: number;
  pageSize?: number;
  search?: string;
  role?: UserRole | "";
  status?: UserStatus | "";
}

export interface CreateUserRequest {
  fullName: string;
  email: string;
  phone?: string;
  role: UserRole;
  password: string;
}

export interface UpdateUserRequest {
  fullName?: string;
  phone?: string;
  role?: UserRole;
  status?: UserStatus;
}

export interface PaginationMeta {
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
}

export interface ApiResponse<T> {
  data: T;
  pagination?: PaginationMeta;
  message?: string;
}