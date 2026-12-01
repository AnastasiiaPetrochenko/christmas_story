import { Router } from 'express';
import { z } from 'zod';
import { parse } from '../../middleware/validate.js';
import { platformStats, recentActivity } from './activity.service.js';

export const activityRouter = Router();
activityRouter.get('/recent', async (req, res) => {
  const { limit } = parse(z.object({ limit: z.coerce.number().int().min(1).max(50).default(12) }), req.query);
  res.json({ items: await recentActivity(limit) });
});

export const statsRouter = Router();
statsRouter.get('/', async (_req, res) => {
  res.json(await platformStats());
});
