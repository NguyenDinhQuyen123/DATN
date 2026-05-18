import { User } from "@/src/features/admin-users/types/user.type";

export interface RegisterRequest {
  email: string;
  phone: string;
  password: string;
  customerType: "BUSINESS" | "INDIVIDUAL";
  storeName: string;
  introduceCode?: string;
  address: string;
  customerRegionProvince: string;
  customerRegionWard: string;
}

export type AuthUser = {
  id: string;
  email?: string;
  phone?: string;
  customerCode?: string;
  fullName?: string;
};

export type LoginResponse = {
  user: User;
  accessToken: string;
  refreshToken: string;
  expiresAt: string;
};

export type ApiResponse<T> = {
  data: T;
  success: boolean;
  message: string;
  error: string | null;
  timestamp: string;
};

export type JwtPayloadCustom = {
  sub: string;
  email?: string;
  exp: number;
};

export type AuthContextType = {
  user: User | null;
  loading: boolean;
  error: string | null;
  login: (identifier: string, password: string) => Promise<LoginResponse>;
  register: (data: RegisterRequest) => Promise<LoginResponse>;
  logout: () => Promise<void>;
  clearError: () => void;
};