import type { ZodTypeAny, z } from 'zod';
import { HttpError } from '../utils/http-error.js';

/**
 * Parses untrusted input with a Zod schema and throws a 400 with field-level
 * details on failure. Used inside controllers for body, query and params.
 */
export function parse<S extends ZodTypeAny>(schema: S, data: unknown): z.infer<S> {
  const result = schema.safeParse(data);
  if (!result.success) {
    const details = result.error.issues.map((i) => ({ path: i.path.join('.'), message: i.message }));
    throw HttpError.badRequest('Validation failed', details);
  }
  return result.data;
}
