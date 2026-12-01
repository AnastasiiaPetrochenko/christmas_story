import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { requireAuth } from '../../middleware/auth.js';
import { imageUpload, MAX_POST_IMAGES } from '../../middleware/upload.js';
import * as posts from './posts.controller.js';
import * as comments from '../comments/comments.controller.js';

const writeLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 30,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { error: { code: 'RATE_LIMITED', message: 'You are doing that too often. Please slow down.' } },
});

export const postsRouter = Router();
postsRouter.get('/', posts.list);
postsRouter.post('/', requireAuth, writeLimiter, imageUpload.array('images', MAX_POST_IMAGES), posts.create);
postsRouter.get('/:id', posts.get);
postsRouter.patch('/:id', requireAuth, writeLimiter, imageUpload.array('images', MAX_POST_IMAGES), posts.update);
postsRouter.delete('/:id', requireAuth, posts.remove);
postsRouter.put('/:id/like', requireAuth, posts.like);
postsRouter.delete('/:id/like', requireAuth, posts.unlike);
postsRouter.get('/:id/comments', comments.list);
postsRouter.post('/:id/comments', requireAuth, writeLimiter, comments.create);

export const commentsRouter = Router();
commentsRouter.delete('/:id', requireAuth, comments.remove);
