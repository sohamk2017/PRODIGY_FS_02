import { verifyAuth } from '@/lib/jwt';
import { NextRequest } from 'next/server';

export function getAuthFromRequest(req: NextRequest) {
  const token = req.cookies.get('auth_token')?.value;

  if (!token) {
    return null;
  }

  const auth = verifyAuth(token);
  return auth;
}

export function isAuthenticated(req: NextRequest): boolean {
  return getAuthFromRequest(req) !== null;
}
