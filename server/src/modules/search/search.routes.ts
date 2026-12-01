import { Router } from 'express';
import { z } from 'zod';
import { parse } from '../../middleware/validate.js';
import { search } from './search.service.js';

const querySchema = z.object({
  q: z.string().trim().min(2, 'Type at least 2 characters').max(100),
  limit: z.coerce.number().int().min(1).max(20).default(6),
});

export const searchRouter = Router();
searchRouter.get('/', async (req, res) => {
  const { q, limit } = parse(querySchema, req.query);
  res.json(await search(q, limit, req.locale));
});
