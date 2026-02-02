import jwt from 'jsonwebtoken';
import { jwtVerify } from 'jose';

const secret = process.env.JWT_SECRET || 'your-secret-key-change-in-production';
const secretKey = new TextEncoder().encode(secret);

// Sign a JWT token
export function signToken(payload: { id: string; email: string }): string {
  return jwt.sign(payload, secret, { expiresIn: '7d' });
}

// Verify a JWT token
export async function verifyToken(token: string) {
  try {
    const verified = await jwtVerify(token, secretKey);
    return verified.payload;
  } catch (err) {
    return null;
  }
}

// Decode token from cookie (for server-side)
export function verifyAuth(token: string) {
  try {
    const decoded = jwt.verify(token, secret) as { id: string; email: string };
    return decoded;
  } catch (error) {
    return null;
  }
}
