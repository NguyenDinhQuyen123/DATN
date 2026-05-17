// ============================================================================
// Next.js Proxy — route guard replacement for deprecated middleware.
// This is a lightweight UX redirect layer only, not a security boundary.
// ============================================================================

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const PROTECTED_PATTERNS =
    [
        '/admin',
        '/dashboard',
        '/create-shipment',
        '/list-shipment',
        '/shipment',
        '/profile',
        '/shipment/:id',
        'product',
        'product/:id'];
const AUTH_PATTERNS = ['/login', '/register'];

const LOGIN_URL = '/login';
const HOME_URL = '/';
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
