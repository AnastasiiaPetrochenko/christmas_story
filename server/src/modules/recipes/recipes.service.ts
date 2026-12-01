import type { Continent, Difficulty, DishCourse, Prisma } from '@prisma/client';
import { prisma } from '../../lib/prisma.js';
import { HttpError } from '../../utils/http-error.js';
import { paginate, toSkipTake, type Pagination } from '../../utils/pagination.js';
import { countryRefSelect, publicUserSelect } from '../users/user.select.js';
import { recipeDetailSelect } from './recipe.schemas.js';
import { localize, localizeAll, type Locale } from '../../lib/localize.js';

const recipeCardSelect = {
  id: true,
  servings: true,
  prepMinutes: true,
  cookMinutes: true,
  difficulty: true,
  dish: {
    select: {
      slug: true,
      name: true,
      localName: true,
      course: true,
      description: true,
      imageUrl: true,
      imageAlt: true,
      translations: true,
      country: { select: countryRefSelect },
    },
  },
  post: {
    select: {
      id: true,
      title: true,
      body: true,
      author: { select: publicUserSelect },
      country: { select: countryRefSelect },
      images: { orderBy: { position: 'asc' }, take: 1, select: { url: true, alt: true } },
      _count: { select: { likes: true } },
    },
  },
  _count: { select: { ingredients: true } },
} satisfies Prisma.RecipeSelect;

type RecipeCardRow = Prisma.RecipeGetPayload<{ select: typeof recipeCardSelect }>;

/** Flattens a curated or community recipe into a single card shape. */
function toCard(r: RecipeCardRow, locale: Locale) {
  const common = {
    id: r.id,
    servings: r.servings,
    prepMinutes: r.prepMinutes,
    cookMinutes: r.cookMinutes,
    totalMinutes: r.prepMinutes + r.cookMinutes,
    difficulty: r.difficulty,
    ingredientCount: r._count.ingredients,
  };
  if (r.dish) {
    const dish = localize(r.dish, locale);
    return {
      ...common,
      source: 'curated' as const,
      title: dish.name,
      localName: dish.localName,
      description: dish.description,
      course: dish.course,
      imageUrl: dish.imageUrl,
      imageAlt: dish.imageAlt,
      country: dish.country,
      dishSlug: dish.slug,
      postId: null,
      author: null,
      likeCount: null,
    };
  }
  const post = r.post!;
  return {
    ...common,
    source: 'community' as const,
    title: post.title,
    localName: null,
    description: post.body.length > 180 ? `${post.body.slice(0, 177).trimEnd()}…` : post.body,
    course: null,
    imageUrl: post.images[0]?.url ?? null,
    imageAlt: post.images[0]?.alt ?? post.title,
    country: post.country,
    dishSlug: null,
    postId: post.id,
    author: post.author,
    likeCount: post._count.likes,
  };
}

export interface RecipeFilters {
  q?: string;
  continent?: Continent;
  country?: string;
  course?: DishCourse;
  difficulty?: Difficulty;
  source: 'all' | 'curated' | 'community';
  maxMinutes?: number;
}

export async function listRecipes(filters: RecipeFilters, pagination: Pagination, locale: Locale) {
  const and: Prisma.RecipeWhereInput[] = [];

  const countryWhere: Prisma.CountryWhereInput = {};
  if (filters.country) countryWhere.slug = filters.country;
  if (filters.continent) countryWhere.continent = filters.continent;
  const hasCountryFilter = Object.keys(countryWhere).length > 0;

  const dishWhere: Prisma.DishWhereInput = {};
  if (hasCountryFilter) dishWhere.country = countryWhere;
  if (filters.course) dishWhere.course = filters.course;
  if (filters.q) {
    dishWhere.OR = [
      { name: { contains: filters.q, mode: 'insensitive' } },
      { localName: { contains: filters.q, mode: 'insensitive' } },
      { description: { contains: filters.q, mode: 'insensitive' } },
      { id: { in: await translatedMatches('Dish', filters.q) } },
    ];
  }

  const postWhere: Prisma.PostWhereInput = {};
  if (hasCountryFilter) postWhere.country = countryWhere;
  if (filters.q) {
    postWhere.OR = [
      { title: { contains: filters.q, mode: 'insensitive' } },
      { body: { contains: filters.q, mode: 'insensitive' } },
    ];
  }

  // Course only exists on curated dishes, so it implies curated recipes.
  const includeCurated = filters.source !== 'community';
  const includeCommunity = filters.source !== 'curated' && !filters.course;
  const owners: Prisma.RecipeWhereInput[] = [];
  if (includeCurated) owners.push({ dish: { is: dishWhere } });
  if (includeCommunity) owners.push({ post: { is: postWhere } });
  if (owners.length === 0) return paginate([], 0, pagination);
  and.push({ OR: owners });

  if (filters.difficulty) and.push({ difficulty: filters.difficulty });
  if (filters.maxMinutes) {
    // Prisma cannot compare a sum of columns, so pre-select matching ids.
    const ids = await prisma.$queryRaw<{ id: string }[]>`
      SELECT id FROM "Recipe" WHERE "prepMinutes" + "cookMinutes" <= ${filters.maxMinutes}`;
    and.push({ id: { in: ids.map((r) => r.id) } });
  }

  const where: Prisma.RecipeWhereInput = { AND: and };
  const [rows, total] = await prisma.$transaction([
    prisma.recipe.findMany({
      where,
      orderBy: [{ dishId: { sort: 'asc', nulls: 'last' } }, { createdAt: 'desc' }],
      select: recipeCardSelect,
      ...toSkipTake(pagination),
    }),
    prisma.recipe.count({ where }),
  ]);
  return paginate(rows.map((row) => toCard(row, locale)), total, pagination);
}

export async function getRecipe(id: string, locale: Locale) {
  const recipe = await prisma.recipe.findUnique({
    where: { id },
    select: { ...recipeCardSelect, ...recipeDetailSelect, dish: { select: { ...recipeCardSelect.dish.select, story: true, imageCredit: true } } },
  });
  if (!recipe) throw HttpError.notFound('Recipe');
  const dish = recipe.dish ? localize(recipe.dish, locale) : null;
  return {
    ...toCard(recipe, locale),
    tips: localize({ tips: recipe.tips, translations: recipe.translations }, locale).tips,
    ingredients: localizeAll(recipe.ingredients, locale),
    steps: localizeAll(recipe.steps, locale),
    story: dish?.story ?? recipe.post?.body ?? null,
    imageCredit: recipe.dish?.imageCredit ?? null,
  };
}

export async function trendingDishes(limit: number, locale: Locale) {
  const dishes = await prisma.dish.findMany({
    where: { featured: true },
    orderBy: [{ country: { posts: { _count: 'desc' } } }, { name: 'asc' }],
    take: limit,
    select: {
      id: true,
      slug: true,
      name: true,
      localName: true,
      course: true,
      description: true,
      imageUrl: true,
      imageAlt: true,
      translations: true,
      country: { select: countryRefSelect },
      recipe: { select: { id: true, prepMinutes: true, cookMinutes: true, difficulty: true } },
    },
  });
  return localizeAll(dishes, locale);
}

export async function getDish(slug: string, locale: Locale) {
  const dish = await prisma.dish.findUnique({
    where: { slug },
    include: { country: { select: countryRefSelect }, recipe: { select: recipeDetailSelect } },
  });
  if (!dish) throw HttpError.notFound('Dish');
  const { recipe, ...rest } = dish;
  return {
    ...localize(rest, locale),
    recipe: recipe
      ? { ...localize(recipe, locale), ingredients: localizeAll(recipe.ingredients, locale), steps: localizeAll(recipe.steps, locale) }
      : null,
  };
}

/**
 * Ids of rows whose translated texts contain the query (searches the JSONB
 * translations column so Ukrainian queries find translated content).
 */
export async function translatedMatches(table: 'Dish' | 'Tradition' | 'Country', q: string) {
  // Escape LIKE wildcards; the table name comes from a fixed union, the query is a bound parameter.
  const pattern = `%${q.replace(/[\\%_]/g, (c) => `\\${c}`)}%`;
  const rows = await prisma.$queryRawUnsafe<{ id: string }[]>(
    `SELECT id FROM "${table}" WHERE translations IS NOT NULL AND translations::text ILIKE $1 LIMIT 200`,
    pattern,
  );
  return rows.map((row) => row.id);
}
