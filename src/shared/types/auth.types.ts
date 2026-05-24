// ============================================================================
// Shared auth types — used by auth provider, middleware, and API routes.
// Feature-specific auth types (LoginRequest, RegisterRequest, etc.)
// should live in their respective feature modules.
// ============================================================================

/** Minimal user info exposed to client-side auth state. */
export interface AuthUser {
  id: string;
  email: string | null;
  fullName: string;
  roles: string[];
  customerCode?: string;
}

/**
 * JWT payload structure matching the backend token format.
 * The backend uses ClaimTypes.Role for each role (multiple claims, not a single string).
 * On the wire, this appears as multiple key-value pairs in the payload.
 */
export interface JwtPayloadCustom {
  sub: string;
  email?: string;
  fullName?: string;
  exp: number;
  iat?: number;
}

/** Auth context value exposed by AuthProvider. */
export interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshSession: () => Promise<void>;
}

/** Session response from /api/auth/session endpoint. */
export interface SessionResponse {
  isAuthenticated: boolean;
  user: AuthUser | null;
  expiresAt: number | null;
}

/** Cookie names used for token storage. */
export const AUTH_COOKIES = {
  ACCESS_TOKEN: 'access_token',
  REFRESH_TOKEN: 'refresh_token',
} as const;
