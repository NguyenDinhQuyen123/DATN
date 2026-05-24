// ============================================================================
// Auth role constants — used across login, auth provider, and route guards.
// ============================================================================

/**
 * Login role values sent to backend via X-User-Role header.
 * Displayed as Vietnamese labels in the login dropdown.
 */
export const AUTH_ROLES = {
  USER: {
    value: 'USER',
    label: 'Khách hàng',
    description: 'Người gửi / Người nhận',
  },
  ADMIN: {
    value: 'ADMIN',
    label: 'Quản trị viên',
    description: 'Quản lý hệ thống',
  },
  WAREHOUSE: {
    value: 'WAREHOUSE',
    label: 'Nhân viên kho',
    description: 'Nhân viên kho hàng',
  },
  MANAGER: {
    value: 'MANAGER',
    label: 'Quản lý',
    description: 'Quản lý kho và vận chuyển',
  },
} as const;

export type AuthRoleKey = keyof typeof AUTH_ROLES;
export type AuthRoleValue = (typeof AUTH_ROLES)[AuthRoleKey]['value'];

export const AUTH_ROLE_OPTIONS = Object.values(AUTH_ROLES);

/** Route to redirect to after login, keyed by role. */
export const ROLE_HOME_ROUTES: Record<AuthRoleValue, string> = {
  ADMIN: '/admin/dashboard',
  USER: '/dashboard',
  WAREHOUSE: '/admin/dashboard',
  MANAGER: '/admin/dashboard',
};
