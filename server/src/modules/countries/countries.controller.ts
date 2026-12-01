import type { Request, Response } from 'express';
import { z } from 'zod';
import { parse } from '../../middleware/validate.js';
import * as countriesService from './countries.service.js';

const continentEnum = z.enum(['AFRICA', 'ASIA', 'EUROPE', 'NORTH_AMERICA', 'SOUTH_AMERICA', 'OCEANIA']);
const listQuery = z.object({
  q: z.string().trim().max(80).optional(),
  continent: continentEnum.optional(),
  profile: z.enum(['true', 'false']).optional().transform((v) => v === 'true'),
  sort: z.enum(['name', 'popular']).default('name'),
});

export async function list(req: Request, res: Response) {
  const { profile, ...rest } = parse(listQuery, req.query);
  res.json({ items: await countriesService.listCountries({ ...rest, profileOnly: profile }, req.locale) });
}

export async function featured(req: Request, res: Response) {
  const { limit } = parse(z.object({ limit: z.coerce.number().int().min(1).max(20).default(6) }), req.query);
  res.json({ items: await countriesService.featuredCountries(limit, req.locale) });
}

export async function random(req: Request, res: Response) {
  const { any } = parse(z.object({ any: z.enum(['true', 'false']).optional() }), req.query);
  res.json(await countriesService.randomCountry(any !== 'true', req.locale));
}

export async function journey(req: Request, res: Response) {
  res.json({ stops: await countriesService.journey(req.locale) });
}

export async function get(req: Request, res: Response) {
  const { slug } = parse(z.object({ slug: z.string().min(1).max(80) }), req.params);
  res.json(await countriesService.getCountry(slug, req.locale, req.user?.id));
}
