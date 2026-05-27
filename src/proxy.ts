import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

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
  let isTokenValid = false;

  if (token) {
    try {
      const parts = token.split('.');
      const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
      const padded = base64.padEnd(base64.length + (4 - base64.length % 4) % 4, '=');
      const payload = JSON.parse(Buffer.from(padded, 'base64').toString());

      // Check if token is expired
      const exp = payload.exp as number;
      const now = Math.floor(Date.now() / 1000);
      isTokenValid = exp > now;

      if (isTokenValid) {
        role = (
          payload.role ??
          payload.roles?.[0] ??
          payload['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'] ??
          ''
        ).toUpperCase() || null;
      }
    } catch {
      role = null;
      isTokenValid = false;
    }
  }

  const isLoggedIn = !!token && isTokenValid;
  const isPublic = ['/', '/home', '/login', '/register', '/about', '/service', '/tracking'].includes(pathname);

  if (!isLoggedIn && !isPublic) {
    const redirect = NextResponse.redirect(new URL('/login', request.url));
    // Clear stale auth cookies so the login page starts clean
    redirect.cookies.delete('access_token');
    redirect.cookies.delete('refresh_token');
    redirect.cookies.delete('is_authenticated');
    redirect.cookies.delete('ui_role');
    return redirect;
  }

  if (isLoggedIn && ['/login', '/register'].includes(pathname)) {
    return NextResponse.redirect(
      new URL(role === 'ADMIN' ? '/admin/dashboard' : '/dashboard', request.url)
    );
  }

  if (pathname.startsWith('/admin') && role !== 'ADMIN') {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}