export interface User {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  avatar?: string;
  roles: UserRole [];
  status: UserStatus;
  createdAt: string;
  updatedAt: string;
  lastLoginAt?: string;
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
}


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