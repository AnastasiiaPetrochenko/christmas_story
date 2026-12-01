import type { Prisma } from '@prisma/client';
import { prisma } from '../../lib/prisma.js';
import { localize, type Locale } from '../../lib/localize.js';
import { HttpError } from '../../utils/http-error.js';
import { cryptoRng, shuffle, type Rng } from '../../utils/random.js';
import { publicUserSelect } from '../users/user.select.js';

export const ROUNDS = 10;
const TRADITION_ROUNDS = 6;
const BASE_POINTS = 100;
const SPEED_BONUS_MAX = 50; // full bonus when answered within 3 s, fading to 0 at 13 s
const STREAK_BONUS_STEP = 20;
const STREAK_BONUS_MAX = 100;
const HINT_COST = 40;

type Kind = 'tradition' | 'dish';
export interface StoredQuestion {
  kind: Kind;
  refId: string;
  answer: string; // country slug
  options: string[]; // country slugs, display order
  hinted?: boolean;
}
export interface StoredAnswer {
  index: number;
  choice: string;
  correct: boolean;
  points: number;
  at: string; // ISO time
}

interface Candidate {
  kind: Kind;
  id: string;
  countrySlug: string;
  continent: string;
}

/** Picks rounds from curated items that have photos, one country per round where possible. */
export async function pickQuestions(rounds = ROUNDS, rng: Rng = cryptoRng): Promise<StoredQuestion[]> {
  // Stable ordering matters: with a seeded rng the same date must yield the same puzzle.
  const [traditions, dishes, countries] = await Promise.all([
    prisma.tradition.findMany({ where: { imageUrl: { not: null } }, orderBy: { slug: 'asc' }, select: { id: true, country: { select: { slug: true, continent: true } } } }),
    prisma.dish.findMany({ where: { imageUrl: { not: null } }, orderBy: { slug: 'asc' }, select: { id: true, country: { select: { slug: true, continent: true } } } }),
    prisma.country.findMany({ where: { hasProfile: true }, orderBy: { slug: 'asc' }, select: { slug: true, continent: true } }),
  ]);
  if (countries.length < 4) throw new HttpError(503, 'Not enough content to play yet', 'GAME_UNAVAILABLE');

  const toCandidate = (kind: Kind) => (r: { id: string; country: { slug: string; continent: string } }): Candidate => ({
    kind,
    id: r.id,
    countrySlug: r.country.slug,
    continent: r.country.continent,
  });
  const pools: Record<Kind, Candidate[]> = {
    tradition: shuffle(traditions.map(toCandidate('tradition')), rng),
    dish: shuffle(dishes.map(toCandidate('dish')), rng),
  };

  const usedCountries = new Set<string>();
  const chosen: Candidate[] = [];
  const take = (kind: Kind, n: number) => {
    for (const c of pools[kind]) {
      if (n === 0) break;
      if (usedCountries.has(c.countrySlug) && usedCountries.size < countries.length) continue;
      chosen.push(c);
      usedCountries.add(c.countrySlug);
      n--;
    }
  };
  take('tradition', Math.round(rounds * (TRADITION_ROUNDS / ROUNDS)));
  take('dish', rounds - chosen.length);

  return shuffle(chosen, rng).map((c) => {
    // Distractors: one or two from the same continent (harder), the rest from anywhere.
    const others = shuffle(countries.filter((x) => x.slug !== c.countrySlug), rng);
    const near = others.filter((x) => x.continent === c.continent).slice(0, 2);
    const far = others.filter((x) => !near.includes(x)).slice(0, 3 - near.length);
    return { kind: c.kind, refId: c.id, answer: c.countrySlug, options: shuffle([c.countrySlug, ...[...near, ...far].map((x) => x.slug)], rng) };
  });
}

const countryCard = { slug: true, name: true, iso2: true } as const;

/** Public view of a question: photo, clue and options — never the answer. */
export async function presentQuestions(questions: StoredQuestion[]) {
  const tIds = questions.filter((q) => q.kind === 'tradition').map((q) => q.refId);
  const dIds = questions.filter((q) => q.kind === 'dish').map((q) => q.refId);
  const [traditions, dishes, countries] = await Promise.all([
    prisma.tradition.findMany({ where: { id: { in: tIds } }, select: { id: true, imageUrl: true, localName: true, kind: true, translations: true, title: true } }),
    prisma.dish.findMany({ where: { id: { in: dIds } }, select: { id: true, imageUrl: true, localName: true, course: true, translations: true, name: true } }),
    prisma.country.findMany({ where: { slug: { in: [...new Set(questions.flatMap((q) => q.options))] } }, select: countryCard }),
  ]);
  const t = new Map(traditions.map((x) => [x.id, x]));
  const d = new Map(dishes.map((x) => [x.id, x]));
  const c = new Map(countries.map((x) => [x.slug, x]));

  return questions.map((q, index) => {
    // The *native* local name is the clue (the translated one might give the answer away).
    const item = q.kind === 'tradition' ? t.get(q.refId) : d.get(q.refId);
    return {
      index,
      kind: q.kind,
      imageUrl: item?.imageUrl ?? null,
      /** The clue (native local name) is revealed on demand via /hint and costs points. */
      hasHint: Boolean(item?.localName),
      category: q.kind === 'tradition' ? t.get(q.refId)?.kind ?? null : d.get(q.refId)?.course ?? null,
      options: q.options.map((slug) => c.get(slug)!).filter(Boolean),
    };
  });
}

export async function startSession(userId: string | undefined) {
  const questions = await pickQuestions();
  const session = await prisma.gameSession.create({
    data: { userId: userId ?? null, questions: questions as unknown as Prisma.InputJsonValue },
    select: { id: true },
  });
  return { sessionId: session.id, rounds: questions.length, questions: await presentQuestions(questions) };
}

/** What gets revealed after answering: the story behind the photo. */
async function revealFor(q: StoredQuestion, locale: Locale) {
  if (q.kind === 'tradition') {
    const r = await prisma.tradition.findUniqueOrThrow({
      where: { id: q.refId },
      select: { slug: true, title: true, localName: true, summary: true, imageCredit: true, translations: true, country: { select: countryCard } },
    });
    const x = localize(r, locale);
    return { title: x.title, localName: x.localName, text: x.summary, credit: x.imageCredit, country: x.country, href: `/countries/${x.country.slug}#tradition-${x.slug}` };
  }
  const r = await prisma.dish.findUniqueOrThrow({
    where: { id: q.refId },
    select: { slug: true, name: true, localName: true, description: true, imageCredit: true, translations: true, country: { select: countryCard }, recipe: { select: { id: true } } },
  });
  const x = localize(r, locale);
  return {
    title: x.name,
    localName: x.localName,
    text: x.description,
    credit: x.imageCredit,
    country: x.country,
    href: x.recipe ? `/recipes/${x.recipe.id}` : `/countries/${x.country.slug}#food`,
  };
}

/** Reveals the clue for the current question; the hint is recorded server-side. */
export async function hint(sessionId: string, index: number, userId?: string) {
  return prisma.$transaction(async (tx) => {
    await tx.$queryRaw`SELECT id FROM "GameSession" WHERE id = ${sessionId} FOR UPDATE`;
    const session = await tx.gameSession.findUnique({ where: { id: sessionId } });
    if (!session) throw HttpError.notFound('Game');
    assertCanPlay(session, userId);
    const questions = session.questions as unknown as StoredQuestion[];
    const answers = session.answers as unknown as StoredAnswer[];
    if (session.finishedAt || index !== answers.length || !questions[index]) throw HttpError.badRequest('Hints are only for the current question');
    const q = questions[index];
    const item =
      q.kind === 'tradition'
        ? await tx.tradition.findUnique({ where: { id: q.refId }, select: { localName: true } })
        : await tx.dish.findUnique({ where: { id: q.refId }, select: { localName: true } });
    if (!item?.localName) throw HttpError.badRequest('No hint for this one');
    if (!q.hinted) {
      questions[index] = { ...q, hinted: true };
      await tx.gameSession.update({ where: { id: sessionId }, data: { questions: questions as unknown as Prisma.InputJsonValue } });
    }
    return { clue: item.localName, cost: HINT_COST };
  });
}

function assertCanPlay(session: { userId: string | null }, userId?: string) {
  if (session.userId && session.userId !== userId) throw HttpError.notFound('Game');
}

export async function answer(sessionId: string, index: number, choice: string, locale: Locale, userId?: string) {
  const result = await prisma.$transaction(async (tx) => {
    // Row lock: answers for one session are processed strictly one at a time.
    await tx.$queryRaw`SELECT id FROM "GameSession" WHERE id = ${sessionId} FOR UPDATE`;
    const session = await tx.gameSession.findUnique({ where: { id: sessionId } });
    if (!session) throw HttpError.notFound('Game');
    assertCanPlay(session, userId);
    if (session.finishedAt) throw HttpError.conflict('This game is already finished');

    const questions = session.questions as unknown as StoredQuestion[];
    const answers = session.answers as unknown as StoredAnswer[];
    if (index !== answers.length) throw HttpError.badRequest('Answer the questions in order');
    const q = questions[index];
    if (!q) throw HttpError.badRequest('No such question');
    if (!q.options.includes(choice)) throw HttpError.badRequest('Pick one of the options');

    const now = new Date();
    const askedAt = answers.length ? new Date(answers[answers.length - 1].at) : session.createdAt;
    const seconds = (now.getTime() - askedAt.getTime()) / 1000;
    const correct = choice === q.answer;
    const streak = correct ? session.streak + 1 : 0;
    const speedBonus = correct ? Math.max(0, Math.round(SPEED_BONUS_MAX - Math.max(0, seconds - 3) * 5)) : 0;
    const streakBonus = correct ? Math.min(STREAK_BONUS_MAX, STREAK_BONUS_STEP * (streak - 1)) : 0;
    const hintPenalty = correct && q.hinted ? HINT_COST : 0;
    const points = correct ? BASE_POINTS + speedBonus + streakBonus - hintPenalty : 0;
    const finished = index === questions.length - 1;

    const updated = await tx.gameSession.update({
      where: { id: sessionId },
      data: {
        answers: [...answers, { index, choice, correct, points, at: now.toISOString() }] as unknown as Prisma.InputJsonValue,
        score: { increment: points },
        correctCount: { increment: correct ? 1 : 0 },
        streak,
        bestStreak: Math.max(session.bestStreak, streak),
        finishedAt: finished ? now : null,
      },
      select: { score: true, correctCount: true, streak: true, bestStreak: true, finishedAt: true, userId: true },
    });
    return { q, correct, points, bonus: { speed: speedBonus, streak: streakBonus, hint: -hintPenalty }, updated };
  });

  return {
    correct: result.correct,
    points: result.points,
    bonus: result.bonus,
    answer: result.q.answer,
    score: result.updated.score,
    correctCount: result.updated.correctCount,
    streak: result.updated.streak,
    finished: Boolean(result.updated.finishedAt),
    reveal: await revealFor(result.q, locale),
    summary: result.updated.finishedAt ? await summary(sessionId) : null,
  };
}

/** Final result, with the player's weekly rank when signed in. */
async function summary(sessionId: string) {
  const s = await prisma.gameSession.findUniqueOrThrow({
    where: { id: sessionId },
    select: { score: true, correctCount: true, bestStreak: true, userId: true, questions: true, challengeId: true },
  });
  const rounds = (s.questions as unknown as StoredQuestion[]).length;
  // Daily attempts are compared with today's players only; regular games with regular games.
  const pool = { finishedAt: { not: null }, challengeId: s.challengeId };
  const better = await prisma.gameSession.count({ where: { ...pool, score: { gt: s.score } } });
  const total = await prisma.gameSession.count({ where: pool });
  return {
    score: s.score,
    correctCount: s.correctCount,
    rounds,
    bestStreak: s.bestStreak,
    /** Share of all finished games this score beats (0–100). */
    percentile: total > 1 ? Math.round(((total - 1 - better) / (total - 1)) * 100) : 100,
    saved: Boolean(s.userId),
    daily: Boolean(s.challengeId),
  };
}

/** Attach a finished guest game to the account that just signed in. */
export async function claim(sessionId: string, userId: string) {
  const { count } = await prisma.gameSession.updateMany({
    where: { id: sessionId, userId: null, challengeId: null, finishedAt: { not: null } },
    data: { userId },
  });
  if (!count) throw HttpError.notFound('Game');
  return { saved: true };
}

export async function leaderboard(period: 'week' | 'all', userId?: string) {
  const since = period === 'week' ? new Date(Date.now() - 7 * 24 * 3600 * 1000) : undefined;
  // Regular 10-round games only (daily challenges have their own board).
  const where: Prisma.GameSessionWhereInput = { userId: { not: null }, challengeId: null, finishedAt: since ? { gte: since } : { not: null } };
  const best = await prisma.gameSession.groupBy({
    by: ['userId'],
    where,
    _max: { score: true },
    _count: { _all: true },
    orderBy: { _max: { score: 'desc' } },
    take: 10,
  });
  const users = await prisma.user.findMany({
    where: { id: { in: best.map((b) => b.userId!) } },
    select: { ...publicUserSelect, country: { select: { iso2: true, name: true } } },
  });
  const byId = new Map(users.map((u) => [u.id, u]));
  const entries = best.map((b, i) => ({ rank: i + 1, user: byId.get(b.userId!)!, score: b._max.score ?? 0, games: b._count._all })).filter((e) => e.user);

  let me = null;
  if (userId) {
    const mine = await prisma.gameSession.aggregate({ where: { ...where, userId }, _max: { score: true } });
    me = mine._max.score != null ? { best: mine._max.score } : null;
  }
  return { period, entries, me };
}
