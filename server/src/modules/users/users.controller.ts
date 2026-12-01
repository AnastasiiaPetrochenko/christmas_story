import type { Request, Response } from 'express';
import { z } from 'zod';
import { parse } from '../../middleware/validate.js';
import { currentUser } from '../../middleware/auth.js';
import { paginationSchema } from '../../utils/pagination.js';
import * as usersService from './users.service.js';
import * as postsService from '../posts/posts.service.js';

const usernameParam = z.object({ username: z.string().min(1).max(30) });
const slugParam = z.object({ slug: z.string().min(1).max(80) });

const updateProfileSchema = z.object({
  displayName: z.string().trim().min(1).max(60).optional(),
  bio: z.string().trim().max(280).optional().nullable(),
  city: z.string().trim().max(80).optional().nullable(),
  countrySlug: z.string().trim().max(80).optional().nullable(),
  removeAvatar: z
    .union([z.boolean(), z.enum(['true', 'false'])])
    .optional()
    .transform((v) => v === true || v === 'true'),
});

export async function getProfile(req: Request, res: Response) {
  const { username } = parse(usernameParam, req.params);
  res.json(await usersService.getPublicProfile(username));
}

export async function getUserPosts(req: Request, res: Response) {
  const { username } = parse(usernameParam, req.params);
  const pagination = parse(paginationSchema, req.query);
  res.json(await postsService.listPosts({ authorUsername: username, sort: 'newest' }, pagination, req.user?.id));
}

export async function getUserLikes(req: Request, res: Response) {
  const { username } = parse(usernameParam, req.params);
  const pagination = parse(paginationSchema, req.query);
  res.json(await postsService.listPosts({ likedByUsername: username, sort: 'newest' }, pagination, req.user?.id));
}

export async function updateMe(req: Request, res: Response) {
  const user = currentUser(req);
  const input = parse(updateProfileSchema, req.body ?? {});
  res.json({ user: await usersService.updateProfile(user.id, input, req.file) });
}

export async function myFavorites(req: Request, res: Response) {
  res.json({ items: await usersService.listFavorites(currentUser(req).id, req.locale) });
}

export async function addFavorite(req: Request, res: Response) {
  const { slug } = parse(slugParam, req.params);
  res.json(await usersService.addFavorite(currentUser(req).id, slug));
}

export async function removeFavorite(req: Request, res: Response) {
  const { slug } = parse(slugParam, req.params);
  res.json(await usersService.removeFavorite(currentUser(req).id, slug));
}
