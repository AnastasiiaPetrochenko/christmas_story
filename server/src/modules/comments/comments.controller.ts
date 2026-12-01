import type { Request, Response } from 'express';
import { z } from 'zod';
import { parse } from '../../middleware/validate.js';
import { currentUser } from '../../middleware/auth.js';
import { paginationSchema } from '../../utils/pagination.js';
import * as commentsService from './comments.service.js';

const idParam = z.object({ id: z.string().min(1).max(64) });
const commentBody = z.object({ body: z.string().trim().min(1, 'Comment cannot be empty').max(1000) });

export async function list(req: Request, res: Response) {
  const { id } = parse(idParam, req.params);
  const pagination = parse(paginationSchema.extend({ limit: paginationSchema.shape.limit.default(50) }), req.query);
  res.json(await commentsService.listComments(id, pagination));
}

export async function create(req: Request, res: Response) {
  const { id } = parse(idParam, req.params);
  const { body } = parse(commentBody, req.body ?? {});
  res.status(201).json(await commentsService.addComment(id, currentUser(req).id, body));
}

export async function remove(req: Request, res: Response) {
  const { id } = parse(idParam, req.params);
  await commentsService.deleteComment(id, currentUser(req));
  res.status(204).end();
}
