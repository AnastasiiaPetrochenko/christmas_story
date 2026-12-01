import { z } from 'zod';

export const recipeInputSchema = z.object({
  servings: z.coerce.number().int().min(1).max(100),
  prepMinutes: z.coerce.number().int().min(0).max(60 * 24 * 3),
  cookMinutes: z.coerce.number().int().min(0).max(60 * 24 * 3),
  difficulty: z.enum(['EASY', 'MEDIUM', 'HARD']),
  tips: z.string().trim().max(1000).optional().nullable(),
  ingredients: z
    .array(z.object({ quantity: z.string().trim().max(60).default(''), item: z.string().trim().min(1).max(200) }))
    .min(1, 'Add at least one ingredient')
    .max(60),
  steps: z.array(z.string().trim().min(1).max(2000)).min(1, 'Add at least one step').max(40),
});

export type RecipeInput = z.infer<typeof recipeInputSchema>;

/** Nested-create payload for a recipe's ingredients and steps. */
export function recipeChildren(recipe: RecipeInput) {
  return {
    ingredients: { create: recipe.ingredients.map((i, position) => ({ position, quantity: i.quantity, item: i.item })) },
    steps: { create: recipe.steps.map((instruction, position) => ({ position, instruction })) },
  };
}

export const recipeDetailSelect = {
  id: true,
  servings: true,
  prepMinutes: true,
  cookMinutes: true,
  difficulty: true,
  tips: true,
  translations: true,
  ingredients: { orderBy: { position: 'asc' }, select: { id: true, quantity: true, item: true, translations: true } },
  steps: { orderBy: { position: 'asc' }, select: { id: true, instruction: true, translations: true } },
} as const;
