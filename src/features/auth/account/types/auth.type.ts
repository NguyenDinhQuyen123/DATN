import { User } from "@/src/features/user/types/user.type";

export type ApiResponse<T> = {
  data: T;
  success: boolean;
  message: string;
  error: string | null;
  timestamp: string;
};


export type JwtPayloadCustom = {
  sub: string; // userId
  email?: string;
  role?: string;
  exp: number;
};

export type Session = {
  id: string;
  userId: string;
  deviceName?: string;
  ipAddress?: string;
  userAgent?: string;
  createdAt: string;
  lastActiveAt?: string;
  isRevoked: boolean;
};

export type LogoutRequest = {
  refreshToken: string;
};


export type LogoutAllRequest = {
  userId?: string;
};


export type RevokeSessionRequest = {
  sessionId: string;
};

export type AuthContextType = {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;

  loading: boolean;
  error: string | null;
  setUser: (user: User | null) => void;
  setAccessToken: (token: string | null) => void;
  setRefreshToken: (token: string | null) => void;
  scheduleAutoLogout: (token: string) => void;
  logout: () => Promise<void>;


  getSessions: () => Promise<Session[]>;

  revokeSession: (sessionId: string) => Promise<boolean>;

  revokeAllSessions: () => Promise<boolean>;

  clearError: () => void;
};