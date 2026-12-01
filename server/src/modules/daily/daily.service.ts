import { Prisma } from '@prisma/client';
import { prisma } from '../../lib/prisma.js';
import { env } from '../../config/env.js';
import { HttpError } from '../../utils/http-error.js';
import { seededRng } from '../../utils/random.js';
import { publicUserSelect } from '../users/user.select.js';
import { pickQuestions, presentQuestions, type StoredAnswer, type StoredQuestion } from '../game/game.service.js';

export const DAILY_ROUNDS = 5;
/** A daily is "won" with at least this many correct answers (for the win-rate stat). */
export const WIN_THRESHOLD = 3;
/** Challenge #1 is on this date. */
const LAUNCH = Date.UTC(2026, 11, 1);
const DAY_MS = 86_400_000;

export interface Player {
  userId?: string;
  guestId?: string;
}

/** The visitor's local calendar day (tz = minutes east of UTC) and seconds until the next one. */
export function localDay(tzOffsetMinutes: number, now = new Date()) {
  const offset = Math.max(-720, Math.min(840, Math.trunc(tzOffsetMinutes) || 0));
  const local = env.ADVENT_DATE ? new Date(`${env.ADVENT_DATE}T12:00:00Z`) : new Date(now.getTime() + offset * 60_000);
  const dayStart = Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate());
  const number = Math.max(1, Math.floor((dayStart - LAUNCH) / DAY_MS) + 1);
  return {
    date: new Date(dayStart),
    iso: new Date(dayStart).toISOString().slice(0, 10),
    number,
    secondsUntilNext: Math.max(1, Math.round((dayStart + DAY_MS - local.getTime()) / 1000)),
  };
}

/** Today's puzzle — generated deterministically from the date, then frozen in the database. */
async function challengeFor(day: ReturnType<typeof localDay>) {
  const existing = await prisma.dailyChallenge.findUnique({ where: { date: day.date } });
  if (existing) return existing;
  const questions = await pickQuestions(DAILY_ROUNDS, seededRng(`daily:${day.iso}`));
  try {
    return await prisma.dailyChallenge.create({
      data: { date: day.date, number: day.number, questions: questions as unknown as Prisma.InputJsonValue },
    });
  } catch (err) {
    // Someone else created it at the same moment — use theirs (identical anyway).
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2002') {
      return prisma.dailyChallenge.findUniqueOrThrow({ where: { date: day.date } });
    }
    throw err;
  }
}

function playerWhere(player: Player): Prisma.GameSessionWhereInput {
  if (player.userId) return { userId: player.userId };
  if (player.guestId) return { guestId: player.guestId, userId: null };
  throw HttpError.badRequest('Missing player id');
}

/** Per-round outcome for the emoji grid: 🟩 correct, 🟨 correct with hint, 🟥 wrong. */
function progressOf(questions: StoredQuestion[], answers: StoredAnswer[]) {
  return answers.map((a) => ({ correct: a.correct, hinted: Boolean(questions[a.index]?.hinted) }));
}

async function findAttempt(challengeId: string, player: Player) {
  return prisma.gameSession.findFirst({ where: { challengeId, ...playerWhere(player) } });
}

/** Today's challenge, this player's attempt (if any) and how everyone else did. */
export async function today(tz: number, player: Player) {
  const day = localDay(tz);
  const challenge = await challengeFor(day);
  const attempt = player.userId || player.guestId ? await findAttempt(challenge.id, player) : null;

  const finished = await prisma.gameSession.findMany({
    where: { challengeId: challenge.id, finishedAt: { not: null } },
    select: { correctCount: true },
  });
  const distribution = Array.from({ length: DAILY_ROUNDS + 1 }, (_, n) => finished.filter((f) => f.correctCount === n).length);
  const top = await prisma.gameSession.findMany({
    where: { challengeId: challenge.id, finishedAt: { not: null }, userId: { not: null } },
    orderBy: [{ score: 'desc' }, { finishedAt: 'asc' }],
    take: 5,
    select: { score: true, correctCount: true, user: { select: { ...publicUserSelect, country: { select: { iso2: true } } } } },
  });

  return {
    number: challenge.number,
    date: day.iso,
    rounds: DAILY_ROUNDS,
    secondsUntilNext: day.secondsUntilNext,
    attempt: attempt
      ? {
          sessionId: attempt.id,
          finished: Boolean(attempt.finishedAt),
          score: attempt.score,
          correctCount: attempt.correctCount,
          progress: progressOf(attempt.questions as unknown as StoredQuestion[], attempt.answers as unknown as StoredAnswer[]),
        }
      : null,
    everyone: {
      players: finished.length,
      averageCorrect: finished.length ? +(finished.reduce((s, f) => s + f.correctCount, 0) / finished.length).toFixed(1) : null,
      distribution,
    },
    top: top.map((t, i) => ({ rank: i + 1, score: t.score, correctCount: t.correctCount, user: t.user! })),
  };
}

/** Starts (or resumes) today's attempt. One attempt per player per day. */
export async function start(tz: number, player: Player) {
  const day = localDay(tz);
  const challenge = await challengeFor(day);
  const stored = challenge.questions as unknown as StoredQuestion[];

  let attempt = await findAttempt(challenge.id, player);
  if (!attempt) {
    try {
      attempt = await prisma.gameSession.create({
        data: {
          challengeId: challenge.id,
          userId: player.userId ?? null,
          guestId: player.userId ? null : player.guestId,
          questions: stored as unknown as Prisma.InputJsonValue,
        },
      });
    } catch (err) {
      if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2002') attempt = await findAttempt(challenge.id, player);
      else throw err;
    }
  }
  if (!attempt) throw HttpError.conflict('Could not start today’s challenge');

  const questions = attempt.questions as unknown as StoredQuestion[];
  const answers = attempt.answers as unknown as StoredAnswer[];
  return {
    sessionId: attempt.id,
    number: challenge.number,
    rounds: questions.length,
    questions: await presentQuestions(questions),
    progress: progressOf(questions, answers),
    score: attempt.score,
    streak: attempt.streak,
    finished: Boolean(attempt.finishedAt),
  };
}

/** Wordle-style personal stats: played, win rate, streaks and the correct-answers histogram. */
export async function stats(tz: number, player: Player) {
  const day = localDay(tz);
  const sessions = await prisma.gameSession.findMany({
    where: { ...playerWhere(player), challengeId: { not: null }, finishedAt: { not: null } },
    select: { correctCount: true, challenge: { select: { number: true } } },
    orderBy: { challenge: { number: 'asc' } },
  });
  const numbers = sessions.map((s) => s.challenge!.number);
  let maxStreak = 0;
  let run = 0;
  numbers.forEach((n, i) => {
    run = i > 0 && n === numbers[i - 1] + 1 ? run + 1 : 1;
    maxStreak = Math.max(maxStreak, run);
  });
  // The current streak survives until the end of the day after the last play.
  const last = numbers[numbers.length - 1];
  const currentStreak = last != null && day.number - last <= 1 ? run : 0;
  const wins = sessions.filter((s) => s.correctCount >= WIN_THRESHOLD).length;

  return {
    played: sessions.length,
    winRate: sessions.length ? Math.round((wins / sessions.length) * 100) : 0,
    currentStreak,
    maxStreak,
    distribution: Array.from({ length: DAILY_ROUNDS + 1 }, (_, n) => sessions.filter((s) => s.correctCount === n).length),
  };
}

/** After logging in, move the guest's daily history onto the account (skipping days already played). */
export async function claimGuest(guestId: string, userId: string) {
  const owned = await prisma.gameSession.findMany({ where: { userId, challengeId: { not: null } }, select: { challengeId: true } });
  const { count } = await prisma.gameSession.updateMany({
    where: { guestId, userId: null, challengeId: { notIn: owned.map((o) => o.challengeId!) } },
    data: { userId, guestId: null },
  });
  return { moved: count };
}
