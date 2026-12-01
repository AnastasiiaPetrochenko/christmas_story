import { Router, type Request } from 'express';
import { z } from 'zod';
import { parse } from '../../middleware/validate.js';
import { currentUser, requireAuth } from '../../middleware/auth.js';
import * as daily from './daily.service.js';

const guestId = z.string().regex(/^[A-Za-z0-9-]{8,40}$/, 'Invalid guest id');
const query = z.object({ tz: z.coerce.number().int().min(-720).max(840).default(0), guestId: guestId.optional() });

/** Signed-in users play as themselves; guests are identified by a random id kept in their browser. */
function context(req: Request) {
  const { tz, guestId: g } = parse(query, req.query);
  return { tz, player: req.user ? { userId: req.user.id } : { guestId: g } };
}

export const dailyRouter = Router();

dailyRouter.get('/', async (req, res) => {
  const { tz, player } = context(req);
  res.json(await daily.today(tz, player));
});

dailyRouter.post('/start', async (req, res) => {
  const { tz, player } = context(req);
  res.json(await daily.start(tz, player));
});

dailyRouter.get('/stats', async (req, res) => {
  const { tz, player } = context(req);
  res.json(await daily.stats(tz, player));
});

dailyRouter.post('/claim', requireAuth, async (req, res) => {
  const { guestId: g } = parse(z.object({ guestId }), req.body ?? {});
  res.json(await daily.claimGuest(g, currentUser(req).id));
});
