import type { NextFunction, Request, Response } from 'express';
import { verifyToken } from '../lib/jwt.js';
import { HttpError } from '../utils/http-error.js';

function extractBearer(req: Request): string | null {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) return null;
  return header.slice(7).trim() || null;
}

/** Attaches `req.user` if a valid token is present; never rejects. */
export function authenticate(req: Request, _res: Response, next: NextFunction) {
  const token = extractBearer(req);
  if (token) {
    const user = verifyToken(token);
    if (user) req.user = user;
  }
  next();
}

/** Rejects the request with 401 unless `authenticate` resolved a user. */
export function requireAuth(req: Request, _res: Response, next: NextFunction) {
  if (!req.user) return next(HttpError.unauthorized());
  next();
}

/** Narrowing helper for controllers that run behind `requireAuth`. */
export function currentUser(req: Request) {
  if (!req.user) throw HttpError.unauthorized();
  return req.user;
}
