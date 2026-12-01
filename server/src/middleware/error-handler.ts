import type { ErrorRequestHandler, RequestHandler } from 'express';
import { Prisma } from '@prisma/client';
import multer from 'multer';
import { HttpError } from '../utils/http-error.js';
import { logger } from '../lib/logger.js';

export const notFoundHandler: RequestHandler = (req, _res, next) => {
  next(new HttpError(404, `Route ${req.method} ${req.path} not found`, 'NOT_FOUND'));
};

/** Centralised error → JSON response mapping. */
export const errorHandler: ErrorRequestHandler = (err, req, res, _next) => {
  let status = 500;
  let body: { error: { code: string; message: string; details?: unknown } } = {
    error: { code: 'INTERNAL_ERROR', message: 'Something went wrong. Please try again.' },
  };

  if (err instanceof HttpError) {
    status = err.status;
    body = { error: { code: err.code, message: err.message, details: err.details } };
  } else if (err instanceof multer.MulterError) {
    status = 400;
    const messages: Record<string, string> = {
      LIMIT_FILE_SIZE: 'Each image must be 5 MB or smaller',
      LIMIT_FILE_COUNT: 'Too many images',
      LIMIT_UNEXPECTED_FILE: 'Unexpected file field',
    };
    body = { error: { code: 'UPLOAD_ERROR', message: messages[err.code] ?? err.message } };
  } else if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === 'P2002') {
      status = 409;
      const target = (err.meta?.target as string[] | undefined)?.join(', ') ?? 'field';
      body = { error: { code: 'CONFLICT', message: `A record with this ${target} already exists` } };
    } else if (err.code === 'P2025') {
      status = 404;
      body = { error: { code: 'NOT_FOUND', message: 'Resource not found' } };
    }
  } else if (err?.type === 'entity.parse.failed') {
    status = 400;
    body = { error: { code: 'BAD_REQUEST', message: 'Malformed JSON body' } };
  }

  if (status >= 500) logger.error({ err, path: req.path }, 'Unhandled error');
  else logger.debug({ status, path: req.path, message: body.error.message }, 'Request failed');

  res.status(status).json(body);
};
