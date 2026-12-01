import { Router } from 'express';
import { requireAuth } from '../../middleware/auth.js';
import { imageUpload } from '../../middleware/upload.js';
import * as controller from './users.controller.js';

export const usersRouter = Router();
usersRouter.patch('/me', requireAuth, imageUpload.single('avatar'), controller.updateMe);
usersRouter.get('/me/favorites', requireAuth, controller.myFavorites);
usersRouter.put('/me/favorites/:slug', requireAuth, controller.addFavorite);
usersRouter.delete('/me/favorites/:slug', requireAuth, controller.removeFavorite);
usersRouter.get('/:username', controller.getProfile);
usersRouter.get('/:username/posts', controller.getUserPosts);
usersRouter.get('/:username/likes', controller.getUserLikes);
