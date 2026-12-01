import { Router, type Request } from 'express';
import { z } from 'zod';
import { parse } from '../../middleware/validate.js';
import { currentUser, requireAuth } from '../../middleware/auth.js';
import { ADVENT_DOORS, adventClock, getDoor, listDoors, openDoor } from './advent.service.js';

const tzQuery = z.object({ tz: z.coerce.number().int().min(-720).max(840).default(0) });
const dayParam = z.object({ day: z.coerce.number().int().min(1).max(ADVENT_DOORS) });

/** Visitor's clock, from ?tz=<minutes east of UTC>. */
const clockFor = (req: Request) => adventClock(parse(tzQuery, req.query).tz);

export const adventRouter = Router();

adventRouter.get('/', async (req, res) => {
  res.json(await listDoors(clockFor(req), req.locale, req.user?.id));
});

adventRouter.get('/:day', async (req, res) => {
  const { day } = parse(dayParam, req.params);
  res.json(await getDoor(day, clockFor(req), req.locale, req.user?.id));
});

adventRouter.put('/:day/open', requireAuth, async (req, res) => {
  const { day } = parse(dayParam, req.params);
  res.json(await openDoor(day, clockFor(req), currentUser(req).id));
});
