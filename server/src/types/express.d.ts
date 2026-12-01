import type { AuthUser } from '../lib/jwt.js';
import type { Locale } from '../lib/localize.js';

declare global {
  namespace Express {
    interface Request {
      /** Populated by `authenticate` when a valid bearer token is present. */
      user?: AuthUser;
      /** Content language for curated texts (from ?lang= or Accept-Language). */
      locale: Locale;
    }
  }
}

export {};
