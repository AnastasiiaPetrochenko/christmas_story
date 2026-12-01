import { Router } from 'express';
import * as controller from './recipes.controller.js';

export const recipesRouter = Router();
recipesRouter.get('/', controller.list);
recipesRouter.get('/:id', controller.get);

export const dishesRouter = Router();
dishesRouter.get('/trending', controller.trending);
dishesRouter.get('/:slug', controller.dish);
