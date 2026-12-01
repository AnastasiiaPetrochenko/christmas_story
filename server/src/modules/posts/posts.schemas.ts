import { z } from 'zod';
import { recipeInputSchema } from '../recipes/recipe.schemas.js';
import { paginationSchema } from '../../utils/pagination.js';

/** Multipart fields arrive as strings; JSON-encoded fields are decoded here. */
const jsonField = <T extends z.ZodTypeAny>(schema: T) =>
  z.preprocess((v) => {
    if (typeof v !== 'string') return v;
    if (v.trim() === '') return undefined;
    try {
      return JSON.parse(v);
    } catch {
      return v; // let the inner schema report the type error
    }
  }, schema);

const base = {
  title: z.string().trim().min(3, 'Title must be at least 3 characters').max(140),
  body: z.string().trim().min(10, 'Tell us a little more (at least 10 characters)').max(10000),
  city: z.string().trim().max(80).optional().nullable(),
  country: z.string().trim().min(1, 'Choose a country').max(80),
  category: z.enum(['food', 'tradition', 'decoration', 'family-celebration', 'story']),
  recipe: jsonField(recipeInputSchema.nullable().optional()),
  imageAlts: jsonField(z.array(z.string().max(200)).max(6).optional()),
};

export const createPostSchema = z.object(base);

export const updatePostSchema = z.object({
  ...base,
  title: base.title.optional(),
  body: base.body.optional(),
  country: base.country.optional(),
  category: base.category.optional(),
  removeImageIds: jsonField(z.array(z.string().max(64)).max(20).optional()),
});

export const listPostsQuery = paginationSchema.extend({
  q: z.string().trim().max(100).optional(),
  country: z.string().trim().max(80).optional(),
  continent: z.enum(['AFRICA', 'ASIA', 'EUROPE', 'NORTH_AMERICA', 'SOUTH_AMERICA', 'OCEANIA']).optional(),
  category: z.string().trim().max(40).optional(),
  hasRecipe: z
    .enum(['true', 'false'])
    .optional()
    .transform((v) => v === 'true'),
  sort: z.enum(['newest', 'popular']).default('newest'),
});

export const idParam = z.object({ id: z.string().min(1).max(64) });
