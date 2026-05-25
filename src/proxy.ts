// ============================================================================
// Next.js Proxy — route guard for UX redirect.
// NOT a security boundary — the real auth check is done by the backend.
//
// Auth state is managed by AuthProvider client-side:
//   - On mount, AuthProvider calls /users/me to validate session
//   - If 401, user is not authenticated and proxy redirect handles it
//   - This proxy only prevents unauthenticated users from seeing protected
//     pages while the React app loads. The API will reject unauthorized
//     requests anyway.
// ============================================================================

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const PROTECTED_PATTERNS = [
  '/admin',
  '/dashboard',
  '/create-shipment',
  '/list-shipment',
  '/shipment',
  '/profile',
  'product',
  'product/:id',
];
const AUTH_PATTERNS = ['/login', '/register'];

const LOGIN_URL = '/login';
const DASHBOARD_URL = '/dashboard';

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.includes('.')
  ) {
    return NextResponse.next();
  }

  const token = request.cookies.get('access_token')?.value;

  let role: string | null = null;

  if (token) {
    try {
      const parts = token.split('.');
      const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
      const padded = base64.padEnd(base64.length + (4 - base64.length % 4) % 4, '=');
      const payload = JSON.parse(Buffer.from(padded, 'base64').toString());

      role = (
        payload.role ??
        payload.roles?.[0] ??
        payload['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'] ??
        ''
      ).toUpperCase() || null;
    } catch {
      role = null;
    }
  }

  const isLoggedIn = !!token;
  const isPublic = ['/', '/home', '/login', '/register','/about','/service','/tracking'].includes(pathname);

  if (isProtected && !isAuthenticated) {
    const loginUrl = new URL(LOGIN_URL, request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  const isAuthRoute = AUTH_PATTERNS.some((pattern) => pathname.startsWith(pattern));
  if (isAuthRoute && isAuthenticated) {
    return NextResponse.redirect(new URL(DASHBOARD_URL, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/main/:path*', '/login', '/register'],
};
