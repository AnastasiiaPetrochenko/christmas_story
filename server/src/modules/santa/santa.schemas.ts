import { z } from 'zod';

export const CURRENCIES = ['UAH', 'EUR', 'USD', 'GBP', 'PLN', 'SEK', 'JPY', 'MXN', 'BRL', 'AUD', 'CAD', 'CHF'] as const;

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .nullable()
    .transform((v) => v || null);

export const groupSchema = z.object({
  name: z.string().trim().min(2, 'Give your group a name').max(80),
  description: optionalText(500),
  budgetAmount: z.coerce.number().int().min(1).max(1_000_000).optional().nullable(),
  currency: z.enum(CURRENCIES).optional().nullable(),
  exchangeDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Use a valid date')
    .optional()
    .nullable()
    .or(z.literal('').transform(() => null)),
});
export type GroupInput = z.infer<typeof groupSchema>;

export const wishSchema = z.object({
  title: z.string().trim().min(1, 'Describe the gift').max(120),
  url: z
    .string()
    .trim()
    .max(500)
    .url('Use a full link starting with https://')
    .refine((u) => /^https?:\/\//i.test(u), 'Only http(s) links are allowed')
    .optional()
    .nullable()
    .or(z.literal('').transform(() => null)),
  note: optionalText(300),
});
export type WishInput = z.infer<typeof wishSchema>;

export const wishlistSchema = z.object({ wishes: z.array(wishSchema).max(15, 'Up to 15 wishes') });
export const exclusionSchema = z.object({ memberAId: z.string().min(1).max(64), memberBId: z.string().min(1).max(64) });
export const messageSchema = z.object({ body: z.string().trim().min(1).max(1000) });
export const chatParam = z.object({ id: z.string().min(1).max(64), with: z.enum(['recipient', 'santa']) });
export const idParam = z.object({ id: z.string().min(1).max(64) });
export const codeParam = z.object({ code: z.string().trim().min(6).max(16) });
