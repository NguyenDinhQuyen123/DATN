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

  const isAuthenticated = request.cookies.has('is_authenticated');
  const isProtected = PROTECTED_PATTERNS.some((pattern) => pathname.startsWith(pattern));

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
