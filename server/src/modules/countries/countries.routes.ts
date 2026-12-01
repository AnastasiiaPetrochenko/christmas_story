import { Router } from 'express';
import * as controller from './countries.controller.js';

export const countriesRouter = Router();
countriesRouter.get('/', controller.list);
countriesRouter.get('/featured', controller.featured);
countriesRouter.get('/random', controller.random);
countriesRouter.get('/journey', controller.journey);
countriesRouter.get('/:slug', controller.get);
