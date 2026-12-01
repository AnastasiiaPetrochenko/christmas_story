import { prisma } from '../../lib/prisma.js';
import { env } from '../../config/env.js';
import { localize, type Locale } from '../../lib/localize.js';
import { HttpError } from '../../utils/http-error.js';
import { countryRefSelect } from '../users/user.select.js';

export const ADVENT_DOORS = 24;
const DAY_MS = 24 * 60 * 60 * 1000;

export interface AdventClock {
  /** Year of the December this season belongs to. */
  year: number;
  status: 'before' | 'active' | 'after';
  /** Today's door (1–24) during Advent, otherwise null. */
  today: number | null;
  /** Doors 1..unlockedThrough may be opened. */
  unlockedThrough: number;
  /** Whole days until 1 December (0 once Advent has started). */
  daysUntilStart: number;
}

/**
 * Works out the Advent state for the visitor's local date. `tzOffsetMinutes` is
 * minutes east of UTC (clamped to real-world offsets, −12h…+14h). Doors stay
 * open after Christmas until 19 January (Timkat closes the Ethiopian season).
 */
export function adventClock(tzOffsetMinutes = 0, now = new Date()): AdventClock {
  const offset = Math.max(-720, Math.min(840, Math.trunc(tzOffsetMinutes) || 0));
  const local = env.ADVENT_DATE ? new Date(`${env.ADVENT_DATE}T12:00:00Z`) : new Date(now.getTime() + offset * 60_000);
  const y = local.getUTCFullYear();
  const m = local.getUTCMonth();
  const d = local.getUTCDate();

  if (m === 11) {
    return d <= ADVENT_DOORS
      ? { year: y, status: 'active', today: d, unlockedThrough: d, daysUntilStart: 0 }
      : { year: y, status: 'after', today: null, unlockedThrough: ADVENT_DOORS, daysUntilStart: 0 };
  }
  if (m === 0 && d <= 19) {
    return { year: y - 1, status: 'after', today: null, unlockedThrough: ADVENT_DOORS, daysUntilStart: 0 };
  }
  const start = Date.UTC(y, 11, 1);
  const todayUtc = Date.UTC(y, m, d);
  return { year: y, status: 'before', today: null, unlockedThrough: 0, daysUntilStart: Math.round((start - todayUtc) / DAY_MS) };
}

const doorTraditionSelect = {
  slug: true,
  title: true,
  localName: true,
  summary: true,
  kind: true,
  imageUrl: true,
  imageAlt: true,
  translations: true,
  country: { select: countryRefSelect },
} as const;

async function openedDays(userId: string | undefined, year: number) {
  if (!userId) return new Set<number>();
  const rows = await prisma.adventOpen.findMany({ where: { userId, year }, select: { day: true } });
  return new Set(rows.map((r) => r.day));
}

/** All 24 doors. Locked doors carry no content, so the schedule can't be peeked at. */
export async function listDoors(clock: AdventClock, locale: Locale, userId?: string) {
  const [days, opened] = await Promise.all([
    prisma.adventDay.findMany({ orderBy: { day: 'asc' }, select: { day: true, tradition: { select: doorTraditionSelect } } }),
    openedDays(userId, clock.year),
  ]);
  const doors = days.map(({ day, tradition }) => {
    const unlocked = day <= clock.unlockedThrough;
    if (!unlocked) return { day, unlocked: false as const, opened: false, tradition: null };
    const { country, ...t } = localize(tradition, locale);
    return { day, unlocked: true as const, opened: opened.has(day), tradition: { ...t, country } };
  });
  return { ...clock, doors, openedCount: opened.size, signedIn: Boolean(userId) };
}

function assertUnlocked(day: number, clock: AdventClock) {
  if (day > clock.unlockedThrough) {
    throw new HttpError(403, 'This door is still closed — come back on its day!', 'ADVENT_LOCKED');
  }
}

/** Full content behind one door: the tradition, a taste of the day and a local greeting. */
export async function getDoor(day: number, clock: AdventClock, locale: Locale, userId?: string) {
  assertUnlocked(day, clock);
  const entry = await prisma.adventDay.findUnique({
    where: { day },
    select: {
      tradition: {
        select: {
          ...doorTraditionSelect,
          description: true,
          prevalence: true,
          imageCredit: true,
          country: {
            select: {
              ...countryRefSelect,
              tagline: true,
              translations: true,
              dishes: {
                orderBy: [{ featured: 'desc' }, { position: 'asc' }],
                take: 1,
                select: {
                  slug: true,
                  name: true,
                  localName: true,
                  description: true,
                  imageUrl: true,
                  imageAlt: true,
                  translations: true,
                  recipe: { select: { id: true } },
                },
              },
              greetings: {
                orderBy: { position: 'asc' },
                take: 1,
                select: { phrase: true, transliteration: true, language: true, translation: true, translations: true },
              },
            },
          },
        },
      },
    },
  });
  if (!entry) throw HttpError.notFound('Advent door');

  const { country, ...tradition } = localize(entry.tradition, locale);
  const { dishes, greetings, ...countryRest } = country;
  const opened = userId
    ? (await prisma.adventOpen.count({ where: { userId, year: clock.year, day } })) > 0
    : false;

  return {
    day,
    year: clock.year,
    opened,
    tradition,
    country: localize(countryRest, locale),
    dish: dishes[0] ? localize(dishes[0], locale) : null,
    greeting: greetings[0] ? localize(greetings[0], locale) : null,
  };
}

/** Records that the user opened a door this season (idempotent). */
export async function openDoor(day: number, clock: AdventClock, userId: string) {
  assertUnlocked(day, clock);
  await prisma.adventOpen.upsert({
    where: { userId_year_day: { userId, year: clock.year, day } },
    create: { userId, year: clock.year, day },
    update: {},
  });
  const openedCount = await prisma.adventOpen.count({ where: { userId, year: clock.year } });
  return { day, opened: true, openedCount };
}
