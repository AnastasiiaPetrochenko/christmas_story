import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../../lib/prisma.js';
import { localize, type Locale } from '../../lib/localize.js';
import { parse } from '../../middleware/validate.js';
import { HttpError } from '../../utils/http-error.js';
import { shuffle } from '../../utils/random.js';
import { QUIZ, RESULT_TEXT } from './quiz.data.js';

const answerIndex = new Map(QUIZ.flatMap((q) => q.answers.map((a) => [a.id, { question: q.id, weights: a.weights }])));

async function countryResult(slug: string, locale: Locale) {
  const country = await prisma.country.findUnique({
    where: { slug },
    select: {
      slug: true,
      name: true,
      iso2: true,
      tagline: true,
      coverImageUrl: true,
      coverImageAlt: true,
      translations: true,
      dishes: { where: { featured: true }, take: 1, select: { name: true, translations: true, imageUrl: true, recipe: { select: { id: true } } } },
    },
  });
  const text = RESULT_TEXT[slug];
  if (!country || !text) throw HttpError.notFound('Result');
  const { dishes, ...rest } = country;
  return { ...localize(rest, locale), why: text[locale], dish: dishes[0] ? localize(dishes[0], locale) : null };
}

export const quizRouter = Router();

/** Questions in the visitor's language (weights stay on the server). */
quizRouter.get('/', (req, res) => {
  res.json({
    questions: QUIZ.map((q) => ({
      id: q.id,
      text: q.text[req.locale],
      answers: q.answers.map((a) => ({ id: a.id, icon: a.icon, text: a.text[req.locale] })),
    })),
  });
});

/** Scores a set of answers: one per question. Ties are broken randomly. */
quizRouter.post('/result', async (req, res) => {
  const { answers } = parse(z.object({ answers: z.array(z.string().max(40)).length(QUIZ.length) }), req.body ?? {});
  const seen = new Set<string>();
  const totals = new Map<string, number>();
  for (const id of answers) {
    const a = answerIndex.get(id);
    if (!a || seen.has(a.question)) throw HttpError.badRequest('Answer each question once');
    seen.add(a.question);
    for (const [slug, w] of Object.entries(a.weights)) totals.set(slug, (totals.get(slug) ?? 0) + w);
  }
  const ranked = shuffle([...totals.entries()]).sort((x, y) => y[1] - x[1]);
  const max = ranked[0][1];
  const [winner, ...runners] = ranked.slice(0, 3);
  res.json({
    result: await countryResult(winner[0], req.locale),
    match: 100,
    runnersUp: await Promise.all(
      runners.map(async ([slug, points]) => ({ ...(await countryResult(slug, req.locale)), match: Math.round((points / max) * 100) })),
    ),
  });
});

/** Shareable result page data. */
quizRouter.get('/results/:slug', async (req, res) => {
  const { slug } = parse(z.object({ slug: z.string().min(1).max(80) }), req.params);
  res.json({ result: await countryResult(slug, req.locale) });
});
