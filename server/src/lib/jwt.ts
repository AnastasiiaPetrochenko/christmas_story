import jwt from 'jsonwebtoken';
import type { Role } from '@prisma/client';
import { env } from '../config/env.js';

export interface AuthUser {
  id: string;
  username: string;
  role: Role;
}

interface TokenPayload {
  sub: string;
  username: string;
  role: Role;
}

export function signToken(user: AuthUser): string {
  const payload: TokenPayload = { sub: user.id, username: user.username, role: user.role };
  return jwt.sign(payload, env.JWT_SECRET, { expiresIn: env.JWT_EXPIRES_IN as jwt.SignOptions['expiresIn'] });
}

/** Returns the authenticated user, or null when the token is missing/invalid/expired. */
export function verifyToken(token: string): AuthUser | null {
  try {
    const decoded = jwt.verify(token, env.JWT_SECRET) as TokenPayload;
    if (!decoded?.sub) return null;
    return { id: decoded.sub, username: decoded.username, role: decoded.role };
  } catch {
    return null;
  }
}
