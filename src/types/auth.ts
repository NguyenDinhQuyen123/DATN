import { User } from "@/src/types/user";

export interface RegisterRequest {
  email: string;
  password: string;
  fullName?: string;
  phone?: string;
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
};
export type ApiResponse<T> = {
  data: T;
  message?: string;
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
  getProfile: () => Promise<User>;
};
export type Profile = {
  fullName: string;
  phone: string;
  address: string;
  customerRegionProvince: string;
  customerRegionWard: string;
};
