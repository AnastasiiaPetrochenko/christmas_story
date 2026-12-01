/**
 * Idempotent database seed.
 *
 *  1. Post categories
 *  2. All countries of the world (Natural Earth list) — basic geography only
 *  3. Curated editorial profiles from ./seed-data/countries/*.ts
 *  4. Demo community: users, posts (+ recipes), comments and likes
 *
 * Safe to run repeatedly: curated content is replaced, community data is upserted.
 */
import { existsSync } from 'node:fs';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import bcrypt from 'bcryptjs';
import { PrismaClient, type Continent } from '@prisma/client';
import type { SeedCountryProfile, SeedRecipe } from './seed-data/types.js';
import type { SeedCountryTranslation, SeedRecipeTranslation } from './seed-data/translation-types.js';
import { ADVENT_SCHEDULE } from './seed-data/advent.js';
import { Prisma } from '@prisma/client';
import { localImageName, normalizeImageUrl } from '../scripts/cache-images.js';

const prisma = new PrismaClient();
const here = path.dirname(fileURLToPath(import.meta.url));

const DEMO_PASSWORD = 'Christmas2026';

const CATEGORIES = [
  { slug: 'food', name: 'Food', description: 'Festive dishes, family recipes and holiday baking.' },
  { slug: 'tradition', name: 'Tradition', description: 'Customs, rituals and beliefs passed down the generations.' },
  { slug: 'decoration', name: 'Decoration', description: 'Trees, lights, nativity scenes and handmade ornaments.' },
  { slug: 'family-celebration', name: 'Family Celebration', description: 'How your family gathers, eats and celebrates.' },
  { slug: 'story', name: 'Story', description: 'Memories, travel moments and personal Christmas stories.' },
];

/** Friendlier display names than Natural Earth's formal ones. */
const NAME_OVERRIDES: Record<string, string> = {
  US: 'United States',
  CD: 'DR Congo',
  CG: 'Republic of the Congo',
  KR: 'South Korea',
  KP: 'North Korea',
  CZ: 'Czechia',
  BA: 'Bosnia and Herzegovina',
  CF: 'Central African Republic',
  DO: 'Dominican Republic',
  SS: 'South Sudan',
};

interface WorldCountry {
  iso2: string;
  iso3: string;
  name: string;
  continent: Continent;
  lat: number;
  lng: number;
}

/** Original URL → file in ./seed-images (filled by `npm run images:cache`). */
let imageManifest: Record<string, string> = {};

/**
 * Resolves a seed image URL: a locally cached copy when available (served at
 * /seed-images), otherwise the remote URL; placeholders become null.
 */
function imageUrl(url: string | undefined | null): string | null {
  if (!url || !url.startsWith('http')) return null;
  const local = imageManifest[url] ?? localImageName(url);
  if (existsSync(path.join(here, '..', 'seed-images', local))) return `/seed-images/${local}`;
  return normalizeImageUrl(url);
}

function slugify(value: string) {
  return value
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

async function loadProfiles(): Promise<SeedCountryProfile[]> {
  const dir = path.join(here, 'seed-data', 'countries');
  const files = (await readdir(dir)).filter((f) => /\.(ts|js)$/.test(f) && !f.endsWith('.d.ts')).sort();
  const profiles: SeedCountryProfile[] = [];
  for (const file of files) {
    const mod = (await import(pathToFileURL(path.join(dir, file)).href)) as { default: SeedCountryProfile };
    profiles.push(mod.default);
  }
  return profiles;
}

const LOCALES = ['uk'] as const;
type Locale = (typeof LOCALES)[number];
type Translations = Partial<Record<Locale, SeedCountryTranslation>>;

/** Loads ./seed-data/translations/<locale>/<slug>.ts overlays, if present. */
async function loadTranslations(slug: string): Promise<Translations> {
  const out: Translations = {};
  for (const locale of LOCALES) {
    const file = path.join(here, 'seed-data', 'translations', locale, `${slug}.ts`);
    if (existsSync(file)) out[locale] = ((await import(pathToFileURL(file).href)) as { default: SeedCountryTranslation }).default;
  }
  return out;
}

/** Builds a { locale: {...fields} } JSON value, dropping empty entries; DbNull when nothing is translated. */
function json(build: (t: SeedCountryTranslation) => Record<string, unknown> | undefined, tr: Translations) {
  const value: Record<string, Record<string, unknown>> = {};
  for (const locale of LOCALES) {
    const t = tr[locale];
    if (!t) continue;
    const fields = Object.fromEntries(Object.entries(build(t) ?? {}).filter(([, v]) => typeof v === 'string' && v.trim()));
    if (Object.keys(fields).length) value[locale] = fields;
  }
  return Object.keys(value).length ? (value as Prisma.InputJsonValue) : Prisma.DbNull;
}

function recipeCreate(r: SeedRecipe, tr: Translations = {}, pick?: (t: SeedCountryTranslation) => SeedRecipeTranslation | undefined) {
  const rt = (t: SeedCountryTranslation) => (pick ? pick(t) : undefined);
  return {
    servings: r.servings,
    prepMinutes: r.prepMinutes,
    cookMinutes: r.cookMinutes,
    difficulty: r.difficulty,
    tips: r.tips ?? null,
    translations: json((t) => ({ tips: rt(t)?.tips }), tr),
    ingredients: {
      create: r.ingredients.map((i, position) => ({
        position,
        quantity: i.quantity,
        item: i.item,
        translations: json((t) => rt(t)?.ingredients?.[position], tr),
      })),
    },
    steps: {
      create: r.steps.map((instruction, position) => ({
        position,
        instruction,
        translations: json((t) => ({ instruction: rt(t)?.steps?.[position] }), tr),
      })),
    },
  };
}

/** Deterministic pseudo-random generator so the seed is reproducible. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

async function seedCategories() {
  for (const [position, c] of CATEGORIES.entries()) {
    await prisma.category.upsert({ where: { slug: c.slug }, create: { ...c, position }, update: { ...c, position } });
  }
}

async function seedWorld(profiles: SeedCountryProfile[]) {
  const world = JSON.parse(await readFile(path.join(here, 'seed-data', 'world-countries.json'), 'utf8')) as WorldCountry[];
  const profileSlugs = new Map(profiles.map((p) => [p.iso2.toUpperCase(), p.slug]));

  for (const c of world) {
    const name = NAME_OVERRIDES[c.iso2] ?? c.name;
    const slug = profileSlugs.get(c.iso2) ?? slugify(name);
    const data = { name, slug, iso3: c.iso3, continent: c.continent, latitude: c.lat, longitude: c.lng };
    await prisma.country.upsert({ where: { iso2: c.iso2 }, create: { iso2: c.iso2, ...data }, update: data });
  }
  return world.length;
}

async function seedProfile(p: SeedCountryProfile) {
  const country = await prisma.country.findUnique({ where: { iso2: p.iso2.toUpperCase() } });
  if (!country) throw new Error(`Profile ${p.slug}: no country with ISO code ${p.iso2}`);
  const tr = await loadTranslations(p.slug);

  await prisma.$transaction(async (tx) => {
    // Curated content is fully replaced on each run (no user data depends on it).
    await tx.tradition.deleteMany({ where: { countryId: country.id } });
    await tx.dish.deleteMany({ where: { countryId: country.id } });
    await tx.greeting.deleteMany({ where: { countryId: country.id } });
    await tx.countryFact.deleteMany({ where: { countryId: country.id } });

    await tx.country.update({
      where: { id: country.id },
      data: {
        slug: p.slug,
        hasProfile: true,
        tagline: p.tagline,
        summary: p.summary,
        celebrationDates: p.celebrationDates,
        celebrationOverview: p.celebrationOverview,
        decorationsOverview: p.decorationsOverview,
        coverImageUrl: imageUrl(p.cover.url),
        coverImageCredit: p.cover.credit,
        coverImageAlt: p.cover.alt,
        translations: json(
          (t) => ({
            tagline: t.tagline,
            summary: t.summary,
            celebrationDates: t.celebrationDates,
            celebrationOverview: t.celebrationOverview,
            decorationsOverview: t.decorationsOverview,
            coverImageAlt: t.coverAlt,
          }),
          tr,
        ),
      },
    });

    for (const [position, t] of p.traditions.entries()) {
      await tx.tradition.create({
        data: {
          countryId: country.id,
          position,
          slug: t.slug,
          title: t.title,
          localName: t.localName ?? null,
          kind: t.kind,
          prevalence: t.prevalence,
          summary: t.summary,
          description: t.description,
          imageUrl: imageUrl(t.image?.url),
          imageCredit: t.image?.credit ?? null,
          imageAlt: t.image?.alt ?? null,
          translations: json((x) => x.traditions?.[t.slug], tr),
        },
      });
    }

    for (const [position, d] of p.dishes.entries()) {
      await tx.dish.create({
        data: {
          countryId: country.id,
          position,
          slug: d.slug,
          name: d.name,
          localName: d.localName ?? null,
          course: d.course,
          description: d.description,
          story: d.story,
          featured: d.featured ?? false,
          imageUrl: imageUrl(d.image?.url),
          imageCredit: d.image.credit,
          imageAlt: d.image.alt,
          translations: json((x) => {
            const { recipe: _recipe, ...fields } = x.dishes?.[d.slug] ?? {};
            return fields;
          }, tr),
          recipe: d.recipe ? { create: recipeCreate(d.recipe, tr, (x) => x.dishes?.[d.slug]?.recipe) } : undefined,
        },
      });
    }

    for (const [position, g] of p.greetings.entries()) {
      await tx.greeting.create({
        data: {
          countryId: country.id,
          position,
          language: g.language,
          phrase: g.phrase,
          transliteration: g.transliteration ?? null,
          translation: g.translation,
          translations: json((x) => x.greetings?.[position], tr),
        },
      });
    }

    for (const [position, text] of p.facts.entries()) {
      await tx.countryFact.create({
        data: { countryId: country.id, position, text, translations: json((x) => ({ text: x.facts?.[position] }), tr) },
      });
    }
  }, { timeout: 60_000 });

  return country.id;
}

/** Links each Advent door to its tradition (re-run after profiles, which recreate traditions). */
async function seedAdvent() {
  const days = Object.entries(ADVENT_SCHEDULE).map(([day, slug]) => ({ day: Number(day), slug }));
  if (days.length !== 24 || new Set(days.map((d) => d.slug)).size !== 24) throw new Error('Advent schedule needs 24 distinct traditions');
  const traditions = await prisma.tradition.findMany({ where: { slug: { in: days.map((d) => d.slug) } }, select: { id: true, slug: true } });
  const ids = new Map(traditions.map((t) => [t.slug, t.id]));
  const missing = days.filter((d) => !ids.has(d.slug)).map((d) => d.slug);
  if (missing.length) throw new Error(`Advent schedule references unknown traditions: ${missing.join(', ')}`);
  await prisma.$transaction([
    prisma.adventDay.deleteMany(),
    prisma.adventDay.createMany({ data: days.map((d) => ({ day: d.day, traditionId: ids.get(d.slug)! })) }),
  ]);
  return days.length;
}

async function seedCommunity(profiles: SeedCountryProfile[], countryIds: Map<string, string>) {
  const passwordHash = await bcrypt.hash(DEMO_PASSWORD, 10);
  const categories = new Map((await prisma.category.findMany()).map((c) => [c.slug, c.id]));
  const userIds = new Map<string, string>();

  async function ensureUser(username: string, displayName: string, extra: { bio?: string; city?: string; countryId?: string } = {}) {
    const key = username.toLowerCase();
    if (userIds.has(key) && !extra.countryId) return userIds.get(key)!;
    const user = await prisma.user.upsert({
      where: { username: key },
      create: {
        username: key,
        displayName,
        email: `${key}@demo.christmas-world.local`,
        passwordHash,
        bio: extra.bio ?? null,
        city: extra.city ?? null,
        countryId: extra.countryId ?? null,
      },
      update: extra.countryId ? { bio: extra.bio ?? null, city: extra.city ?? null, countryId: extra.countryId } : {},
      select: { id: true },
    });
    userIds.set(key, user.id);
    return user.id;
  }

  // A friendly account for trying the app right away.
  await prisma.user.upsert({
    where: { username: 'demo' },
    create: {
      username: 'demo',
      displayName: 'Demo Traveller',
      email: 'demo@christmas-world.local',
      passwordHash,
      bio: 'Exploring Christmas traditions one country at a time.',
    },
    update: {},
  });

  const rand = mulberry32(2026);
  const now = Date.now();
  const DAY = 24 * 60 * 60 * 1000;
  const postIds: string[] = [];
  let created = 0;

  // Authors first, so their country/bio is set before they appear as commenters.
  for (const p of profiles) {
    for (const post of p.communityPosts) {
      await ensureUser(post.authorUsername, post.authorDisplayName, {
        bio: post.authorBio,
        city: post.city,
        countryId: countryIds.get(p.slug),
      });
    }
  }

  for (const p of profiles) {
    const countryId = countryIds.get(p.slug)!;
    for (const post of p.communityPosts) {
      const authorId = userIds.get(post.authorUsername.toLowerCase())!;
      const categoryId = categories.get(post.category);
      if (!categoryId) throw new Error(`Unknown category "${post.category}" in ${p.slug}`);

      const existing = await prisma.post.findFirst({ where: { authorId, title: post.title }, select: { id: true } });
      if (existing) {
        // Refresh photo URLs (e.g. after caching images locally).
        await prisma.postImage.deleteMany({ where: { postId: existing.id } });
        await prisma.postImage.createMany({
          data: post.images
            .map((img) => ({ url: imageUrl(img.url), alt: img.alt, credit: img.credit }))
            .filter((img): img is { url: string; alt: string; credit: string } => Boolean(img.url))
            .map((img, position) => ({ ...img, position, postId: existing.id })),
        });
        postIds.push(existing.id);
        continue;
      }

      const createdAt = new Date(now - Math.floor(rand() * 21 * DAY) - Math.floor(rand() * DAY));
      const row = await prisma.post.create({
        data: {
          authorId,
          countryId,
          categoryId,
          title: post.title,
          body: post.body,
          city: post.city,
          createdAt,
          updatedAt: createdAt,
          images: {
            create: post.images
              .map((img) => ({ url: imageUrl(img.url), alt: img.alt, credit: img.credit }))
              .filter((img): img is { url: string; alt: string; credit: string } => Boolean(img.url))
              .map((img, position) => ({ ...img, position })),
          },
          recipe: post.recipe ? { create: recipeCreate(post.recipe) } : undefined,
        },
        select: { id: true },
      });
      postIds.push(row.id);
      created++;

      for (const [i, c] of post.comments.entries()) {
        const commenterId = await ensureUser(c.authorUsername, c.authorDisplayName);
        await prisma.comment.create({
          data: {
            postId: row.id,
            authorId: commenterId,
            body: c.body,
            createdAt: new Date(createdAt.getTime() + (i + 1) * (2 + rand() * 20) * 60 * 60 * 1000),
          },
        });
      }
    }
  }

  // Sprinkle likes between demo users so the feed has social proof.
  const allUsers = [...userIds.values()];
  const likes: { userId: string; postId: string; createdAt: Date }[] = [];
  for (const postId of postIds) {
    for (const userId of allUsers) {
      if (rand() < 0.22) likes.push({ userId, postId, createdAt: new Date(now - Math.floor(rand() * 14 * DAY)) });
    }
  }
  await prisma.like.createMany({ data: likes, skipDuplicates: true });

  return { users: allUsers.length + 1, posts: created };
}

async function main() {
  console.log('🌱 Seeding Christmas Around the World…');
  const profiles = await loadProfiles();
  const manifestFile = path.join(here, '..', 'seed-images', 'manifest.json');
  if (existsSync(manifestFile)) imageManifest = JSON.parse(await readFile(manifestFile, 'utf8'));
  else console.warn('  ⚠ No cached images found — run `npm run images:cache` to self-host photos.');

  const slugs = new Set<string>();
  for (const p of profiles) for (const s of [...p.traditions.map((t) => t.slug), ...p.dishes.map((d) => d.slug)]) {
    if (slugs.has(s)) throw new Error(`Duplicate curated slug "${s}" (in ${p.slug})`);
    slugs.add(s);
  }

  await seedCategories();
  const worldCount = await seedWorld(profiles);
  console.log(`  ✓ ${worldCount} countries`);

  const countryIds = new Map<string, string>();
  for (const p of profiles) {
    countryIds.set(p.slug, await seedProfile(p));
    const translated = existsSync(path.join(here, 'seed-data', 'translations', 'uk', `${p.slug}.ts`)) ? ' · uk' : '';
    console.log(`  ✓ profile: ${p.slug} (${p.traditions.length} traditions, ${p.dishes.length} dishes)${translated}`);
  }

  console.log(`  ✓ advent calendar: ${await seedAdvent()} doors`);

  const community = await seedCommunity(profiles, countryIds);
  console.log(`  ✓ community: ${community.users} demo users, ${community.posts} new posts`);
  console.log(`✨ Done. Demo login: demo@christmas-world.local / ${DEMO_PASSWORD}`);
}

main()
  .catch((err) => {
    console.error('Seed failed:', err);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
