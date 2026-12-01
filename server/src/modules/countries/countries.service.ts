import type { Continent, Prisma } from '@prisma/client';
import { prisma } from '../../lib/prisma.js';
import { hasTranslation, localize, localizeAll, type Locale } from '../../lib/localize.js';
import { HttpError } from '../../utils/http-error.js';
import { flagEmoji } from '../../utils/slug.js';

const cardSelect = {
  id: true,
  slug: true,
  name: true,
  iso2: true,
  continent: true,
  latitude: true,
  longitude: true,
  hasProfile: true,
  tagline: true,
  celebrationDates: true,
  coverImageUrl: true,
  coverImageAlt: true,
  translations: true,
  _count: { select: { traditions: true, dishes: true, posts: true } },
} satisfies Prisma.CountrySelect;

type CardRow = Prisma.CountryGetPayload<{ select: typeof cardSelect }>;

function toCard(row: CardRow, locale: Locale) {
  const { _count, ...c } = localize(row, locale);
  return {
    ...c,
    flag: flagEmoji(c.iso2),
    counts: { traditions: _count.traditions, dishes: _count.dishes, posts: _count.posts },
  };
}

export type CountryCard = ReturnType<typeof toCard>;

export interface CountryFilters {
  q?: string;
  continent?: Continent;
  profileOnly?: boolean;
  sort: 'name' | 'popular';
}

export async function listCountries(filters: CountryFilters, locale: Locale) {
  const where: Prisma.CountryWhereInput = {};
  if (filters.q) where.name = { contains: filters.q, mode: 'insensitive' };
  if (filters.continent) where.continent = filters.continent;
  if (filters.profileOnly) where.hasProfile = true;

  const orderBy: Prisma.CountryOrderByWithRelationInput[] =
    filters.sort === 'popular'
      ? [{ hasProfile: 'desc' }, { posts: { _count: 'desc' } }, { name: 'asc' }]
      : [{ name: 'asc' }];

  const rows = await prisma.country.findMany({ where, orderBy, select: cardSelect });
  return rows.map((r) => toCard(r, locale));
}

export async function featuredCountries(limit: number, locale: Locale) {
  const rows = await prisma.country.findMany({
    where: { hasProfile: true },
    orderBy: [{ posts: { _count: 'desc' } }, { name: 'asc' }],
    take: limit,
    select: cardSelect,
  });
  return rows.map((r) => toCard(r, locale));
}

export async function randomCountry(profileOnly: boolean, locale: Locale) {
  const where = profileOnly ? { hasProfile: true } : {};
  const count = await prisma.country.count({ where });
  if (count === 0) throw HttpError.notFound('Country');
  const [country] = await prisma.country.findMany({
    where,
    orderBy: { id: 'asc' },
    skip: Math.floor(Math.random() * count),
    take: 1,
    select: cardSelect,
  });
  return toCard(country, locale);
}

/**
 * The "virtual journey" follows Christmas Eve midnight around the globe:
 * profiled countries ordered from east to west by longitude.
 */
export async function journey(locale: Locale) {
  const rows = await prisma.country.findMany({
    where: { hasProfile: true },
    orderBy: { longitude: 'desc' },
    select: {
      ...cardSelect,
      summary: true,
      traditions: { orderBy: { position: 'asc' }, take: 2, select: { slug: true, title: true, summary: true, translations: true } },
      dishes: {
        orderBy: [{ featured: 'desc' }, { position: 'asc' }],
        take: 2,
        select: { slug: true, name: true, imageUrl: true, imageAlt: true, translations: true },
      },
      greetings: {
        orderBy: { position: 'asc' },
        take: 1,
        select: { phrase: true, language: true, translation: true, translations: true },
      },
    },
  });
  return rows.map(({ traditions, dishes, greetings, summary, ...rest }) => ({
    ...toCard(rest, locale),
    summary: localize({ summary, translations: rest.translations }, locale).summary,
    traditions: localizeAll(traditions, locale),
    dishes: localizeAll(dishes, locale),
    greeting: greetings[0] ? localize(greetings[0], locale) : null,
  }));
}

export async function getCountry(slug: string, locale: Locale, viewerId?: string) {
  const country = await prisma.country.findUnique({
    where: { slug },
    include: {
      traditions: { orderBy: { position: 'asc' } },
      dishes: {
        orderBy: { position: 'asc' },
        include: {
          recipe: { select: { id: true, servings: true, prepMinutes: true, cookMinutes: true, difficulty: true } },
        },
      },
      greetings: { orderBy: { position: 'asc' } },
      facts: { orderBy: { position: 'asc' } },
      _count: { select: { posts: true, favorites: true } },
    },
  });
  if (!country) throw HttpError.notFound('Country');

  const [isFavorite, related] = await Promise.all([
    viewerId
      ? prisma.userFavorite.count({ where: { userId: viewerId, countryId: country.id } }).then((n) => n > 0)
      : Promise.resolve(false),
    relatedCountries(country.id, country.continent, locale),
  ]);

  const { _count, traditions, dishes, greetings, facts, ...base } = country;
  return {
    ...localize(base, locale),
    /** Language the editorial texts are actually served in (falls back to English). */
    contentLocale: country.hasProfile && hasTranslation(country, locale) ? locale : 'en',
    traditions: localizeAll(traditions, locale),
    dishes: localizeAll(dishes, locale),
    greetings: localizeAll(greetings, locale),
    facts: localizeAll(facts, locale),
    flag: flagEmoji(country.iso2),
    counts: {
      traditions: traditions.length,
      dishes: dishes.length,
      posts: _count.posts,
      favorites: _count.favorites,
    },
    isFavorite,
    related,
  };
}

/** Same-continent profiles first, then fill with other profiled countries. */
async function relatedCountries(countryId: string, continent: Continent, locale: Locale, limit = 4) {
  const near = await prisma.country.findMany({
    where: { hasProfile: true, continent, id: { not: countryId } },
    orderBy: { name: 'asc' },
    take: limit,
    select: cardSelect,
  });
  const far =
    near.length >= limit
      ? []
      : await prisma.country.findMany({
          where: { hasProfile: true, continent: { not: continent }, id: { not: countryId } },
          orderBy: { posts: { _count: 'desc' } },
          take: limit - near.length,
          select: cardSelect,
        });
  return [...near, ...far].map((r) => toCard(r, locale));
}
