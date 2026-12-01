import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import { parse } from '../../middleware/validate.js';
import { currentUser, requireAuth } from '../../middleware/auth.js';
import * as game from './game.service.js';

const startLimiter = rateLimit({
  windowMs: 60_000,
  limit: 20,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { error: { code: 'RATE_LIMITED', message: 'Too many games started — take a breath!' } },
});

const idParam = z.object({ id: z.string().min(1).max(64) });

export const gameRouter = Router();

gameRouter.post('/sessions', startLimiter, async (req, res) => {
  res.status(201).json(await game.startSession(req.user?.id));
});

gameRouter.post('/sessions/:id/answers', async (req, res) => {
  const { id } = parse(idParam, req.params);
  const { index, choice } = parse(z.object({ index: z.number().int().min(0).max(50), choice: z.string().min(1).max(80) }), req.body ?? {});
  res.json(await game.answer(id, index, choice, req.locale, req.user?.id));
});

gameRouter.post('/sessions/:id/hint', async (req, res) => {
  const { id } = parse(idParam, req.params);
  const { index } = parse(z.object({ index: z.number().int().min(0).max(50) }), req.body ?? {});
  res.json(await game.hint(id, index, req.user?.id));
});

gameRouter.post('/sessions/:id/claim', requireAuth, async (req, res) => {
  const { id } = parse(idParam, req.params);
  res.json(await game.claim(id, currentUser(req).id));
});

gameRouter.get('/leaderboard', async (req, res) => {
  const { period } = parse(z.object({ period: z.enum(['week', 'all']).default('week') }), req.query);
  res.json(await game.leaderboard(period, req.user?.id));
});
