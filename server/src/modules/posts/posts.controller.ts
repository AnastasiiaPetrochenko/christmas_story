import type { Request, Response } from 'express';
import { parse } from '../../middleware/validate.js';
import { currentUser } from '../../middleware/auth.js';
import { createPostSchema, idParam, listPostsQuery, updatePostSchema } from './posts.schemas.js';
import * as postsService from './posts.service.js';

const files = (req: Request) => (Array.isArray(req.files) ? req.files : []);

export async function list(req: Request, res: Response) {
  const { page, limit, ...filters } = parse(listPostsQuery, req.query);
  res.json(await postsService.listPosts(filters, { page, limit }, req.user?.id));
}

export async function get(req: Request, res: Response) {
  const { id } = parse(idParam, req.params);
  res.json(await postsService.getPost(id, req.user?.id));
}

export async function create(req: Request, res: Response) {
  const user = currentUser(req);
  const input = parse(createPostSchema, req.body ?? {});
  res.status(201).json(await postsService.createPost(user.id, input, files(req)));
}

export async function update(req: Request, res: Response) {
  const user = currentUser(req);
  const { id } = parse(idParam, req.params);
  const input = parse(updatePostSchema, req.body ?? {});
  res.json(await postsService.updatePost(id, user, input, files(req)));
}

export async function remove(req: Request, res: Response) {
  const user = currentUser(req);
  const { id } = parse(idParam, req.params);
  await postsService.deletePost(id, user);
  res.status(204).end();
}

export async function like(req: Request, res: Response) {
  const { id } = parse(idParam, req.params);
  res.json(await postsService.setLike(id, currentUser(req).id, true));
}

export async function unlike(req: Request, res: Response) {
  const { id } = parse(idParam, req.params);
  res.json(await postsService.setLike(id, currentUser(req).id, false));
}
