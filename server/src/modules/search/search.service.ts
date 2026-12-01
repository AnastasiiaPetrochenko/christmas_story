import { prisma } from '../../lib/prisma.js';
import { flagEmoji } from '../../utils/slug.js';
import { countryRefSelect, publicUserSelect } from '../users/user.select.js';
import { localizeAll, type Locale } from '../../lib/localize.js';
import { translatedMatches } from '../recipes/recipes.service.js';

/** Global search across curated content and community posts. */
export async function search(q: string, limit: number, locale: Locale) {
  const contains = { contains: q, mode: 'insensitive' as const };
  // Also match translated texts (e.g. Ukrainian queries).
  const [countryIds, dishIds, traditionIds] = await Promise.all([
    translatedMatches('Country', q),
    translatedMatches('Dish', q),
    translatedMatches('Tradition', q),
  ]);

  const [countries, dishes, traditions, posts] = await Promise.all([
    prisma.country.findMany({
      where: { OR: [{ name: contains }, { tagline: contains }, { id: { in: countryIds } }] },
      orderBy: [{ hasProfile: 'desc' }, { name: 'asc' }],
      take: limit,
      select: { ...countryRefSelect, hasProfile: true, tagline: true, coverImageUrl: true, translations: true },
    }),
    prisma.dish.findMany({
      where: { OR: [{ name: contains }, { localName: contains }, { description: contains }, { id: { in: dishIds } }] },
      orderBy: { name: 'asc' },
      take: limit,
      select: {
        id: true,
        slug: true,
        name: true,
        localName: true,
        description: true,
        imageUrl: true,
        imageAlt: true,
        translations: true,
        country: { select: countryRefSelect },
        recipe: { select: { id: true } },
      },
    }),
    prisma.tradition.findMany({
      where: { OR: [{ title: contains }, { localName: contains }, { summary: contains }, { id: { in: traditionIds } }] },
      orderBy: { title: 'asc' },
      take: limit,
      select: {
        id: true,
        slug: true,
        title: true,
        localName: true,
        summary: true,
        kind: true,
        imageUrl: true,
        translations: true,
        country: { select: countryRefSelect },
      },
    }),
    prisma.post.findMany({
      where: { OR: [{ title: contains }, { body: contains }] },
      orderBy: { createdAt: 'desc' },
      take: limit,
      select: {
        id: true,
        title: true,
        createdAt: true,
        author: { select: publicUserSelect },
        country: { select: countryRefSelect },
        category: { select: { slug: true, name: true } },
        images: { take: 1, orderBy: { position: 'asc' }, select: { url: true } },
      },
    }),
  ]);

  return {
    query: q,
    countries: localizeAll(countries, locale).map((c) => ({ ...c, flag: flagEmoji(c.iso2) })),
    dishes: localizeAll(dishes, locale),
    traditions: localizeAll(traditions, locale),
    posts,
    total: countries.length + dishes.length + traditions.length + posts.length,
  };
}
