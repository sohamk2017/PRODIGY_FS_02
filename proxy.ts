import { NextRequest, NextResponse } from 'next/server';
import { verifyAuth } from '@/lib/jwt';

export function proxy(req: NextRequest) {
  const token = req.cookies.get('auth_token')?.value;

  // Public routes that don't need authentication
  const publicRoutes = ['/login', '/api/auth/login', '/api/auth/check'];

  // Check if current route is public
  const isPublicRoute = publicRoutes.some((route) => req.nextUrl.pathname.startsWith(route));

  if (isPublicRoute) {
    return NextResponse.next();
  }

  // Check if token exists and is valid
  if (token) {
    const auth = verifyAuth(token);
    if (auth) {
      return NextResponse.next();
    }
  }

  // Redirect to login if not authenticated
  return NextResponse.redirect(new URL('/login', req.url));
}

export const config = {
  matcher: ['/((?!_next|.*\\..*).*)'],
};
