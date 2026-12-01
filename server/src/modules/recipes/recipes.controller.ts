import type { Request, Response } from 'express';
import { z } from 'zod';
import { parse } from '../../middleware/validate.js';
import { paginationSchema } from '../../utils/pagination.js';
import * as recipesService from './recipes.service.js';

const listQuery = paginationSchema.extend({
  q: z.string().trim().max(100).optional(),
  continent: z.enum(['AFRICA', 'ASIA', 'EUROPE', 'NORTH_AMERICA', 'SOUTH_AMERICA', 'OCEANIA']).optional(),
  country: z.string().trim().max(80).optional(),
  course: z.enum(['MAIN', 'SIDE', 'SOUP', 'DESSERT', 'BAKED', 'DRINK']).optional(),
  difficulty: z.enum(['EASY', 'MEDIUM', 'HARD']).optional(),
  source: z.enum(['all', 'curated', 'community']).default('all'),
  maxMinutes: z.coerce.number().int().min(5).max(60 * 24 * 3).optional(),
});

export async function list(req: Request, res: Response) {
  const { page, limit, ...filters } = parse(listQuery, req.query);
  res.json(await recipesService.listRecipes(filters, { page, limit }, req.locale));
}

export async function get(req: Request, res: Response) {
  const { id } = parse(z.object({ id: z.string().min(1).max(64) }), req.params);
  res.json(await recipesService.getRecipe(id, req.locale));
}

export async function trending(req: Request, res: Response) {
  const { limit } = parse(z.object({ limit: z.coerce.number().int().min(1).max(24).default(8) }), req.query);
  res.json({ items: await recipesService.trendingDishes(limit, req.locale) });
}

export async function dish(req: Request, res: Response) {
  const { slug } = parse(z.object({ slug: z.string().min(1).max(120) }), req.params);
  res.json(await recipesService.getDish(slug, req.locale));
}
