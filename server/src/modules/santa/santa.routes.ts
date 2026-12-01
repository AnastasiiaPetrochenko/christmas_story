import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import { parse } from '../../middleware/validate.js';
import { currentUser, requireAuth } from '../../middleware/auth.js';
import * as santa from './santa.service.js';
import { chatParam, codeParam, exclusionSchema, groupSchema, idParam, messageSchema, wishlistSchema } from './santa.schemas.js';

const chatLimiter = rateLimit({
  windowMs: 60_000,
  limit: 40,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { error: { code: 'RATE_LIMITED', message: 'You are sending messages too quickly.' } },
});

export const santaRouter = Router();

// Invite preview is public so a link can be shown before signing in.
santaRouter.get('/invite/:code', async (req, res) => {
  const { code } = parse(codeParam, req.params);
  res.json(await santa.invitePreview(code, req.user?.id));
});

santaRouter.use(requireAuth);

santaRouter.post('/invite/:code/join', async (req, res) => {
  const { code } = parse(codeParam, req.params);
  res.json(await santa.joinGroup(code, currentUser(req).id));
});

santaRouter.get('/groups', async (req, res) => {
  res.json({ items: await santa.listMyGroups(currentUser(req).id) });
});

santaRouter.post('/groups', async (req, res) => {
  res.status(201).json(await santa.createGroup(currentUser(req).id, parse(groupSchema, req.body ?? {})));
});

santaRouter.get('/groups/:id', async (req, res) => {
  const { id } = parse(idParam, req.params);
  res.json(await santa.getGroup(id, currentUser(req).id));
});

santaRouter.patch('/groups/:id', async (req, res) => {
  const { id } = parse(idParam, req.params);
  res.json(await santa.updateGroup(id, currentUser(req).id, parse(groupSchema.partial(), req.body ?? {})));
});

santaRouter.delete('/groups/:id', async (req, res) => {
  const { id } = parse(idParam, req.params);
  await santa.deleteGroup(id, currentUser(req).id);
  res.status(204).end();
});

santaRouter.post('/groups/:id/invite', async (req, res) => {
  const { id } = parse(idParam, req.params);
  res.json(await santa.regenerateInvite(id, currentUser(req).id));
});

santaRouter.delete('/groups/:id/members/:memberId', async (req, res) => {
  const { id, memberId } = parse(idParam.extend({ memberId: z.string().min(1).max(64) }), req.params);
  await santa.removeMember(id, memberId, currentUser(req).id);
  res.status(204).end();
});

santaRouter.put('/groups/:id/wishlist', async (req, res) => {
  const { id } = parse(idParam, req.params);
  const { wishes } = parse(wishlistSchema, req.body ?? {});
  res.json({ items: await santa.replaceWishlist(id, currentUser(req).id, wishes) });
});

santaRouter.patch('/groups/:id/gift', async (req, res) => {
  const { id } = parse(idParam, req.params);
  const { giftSent } = parse(z.object({ giftSent: z.boolean() }), req.body ?? {});
  res.json(await santa.setGiftSent(id, currentUser(req).id, giftSent));
});

santaRouter.post('/groups/:id/exclusions', async (req, res) => {
  const { id } = parse(idParam, req.params);
  const { memberAId, memberBId } = parse(exclusionSchema, req.body ?? {});
  res.status(201).json(await santa.addExclusion(id, currentUser(req).id, memberAId, memberBId));
});

santaRouter.delete('/groups/:id/exclusions/:exclusionId', async (req, res) => {
  const { id, exclusionId } = parse(idParam.extend({ exclusionId: z.string().min(1).max(64) }), req.params);
  await santa.removeExclusion(id, currentUser(req).id, exclusionId);
  res.status(204).end();
});

santaRouter.post('/groups/:id/draw', async (req, res) => {
  const { id } = parse(idParam, req.params);
  res.json(await santa.draw(id, currentUser(req).id));
});

santaRouter.delete('/groups/:id/draw', async (req, res) => {
  const { id } = parse(idParam, req.params);
  res.json(await santa.undoDraw(id, currentUser(req).id));
});

santaRouter.get('/groups/:id/chat/:with', async (req, res) => {
  const { id, with: withWhom } = parse(chatParam, req.params);
  res.json({ items: await santa.listMessages(id, currentUser(req).id, withWhom) });
});

santaRouter.post('/groups/:id/chat/:with', chatLimiter, async (req, res) => {
  const { id, with: withWhom } = parse(chatParam, req.params);
  const { body } = parse(messageSchema, req.body ?? {});
  res.status(201).json(await santa.sendMessage(id, currentUser(req).id, withWhom, body));
});
