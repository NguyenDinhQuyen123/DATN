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

  if (token) {
    try {
      const parts = token.split('.');
      const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
      const padded = base64.padEnd(base64.length + (4 - base64.length % 4) % 4, '=');
      const payload = JSON.parse(Buffer.from(padded, 'base64').toString());

      role = (payload.role ?? payload.roles?.[0] ?? '').toUpperCase() || null;
    } catch {
      role = null;
    }
  }

  const isLoggedIn = !!token;
  const isPublic = ['/', '/home', '/login', '/register','/about','/service','/tracking'].includes(pathname);

  if (!isLoggedIn && !isPublic) {
    return NextResponse.redirect(new URL('/login', request.url));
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
  return NextResponse.next();
}