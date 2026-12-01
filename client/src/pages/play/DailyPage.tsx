import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { CalendarCheck2, Clock, Play, Share2, Users } from 'lucide-react';
import { dailyApi } from '@/api';
import { GUEST_PLAYED_KEY, emojiGrid, tileState, useCountdown, useDailyStats, useDailyToday } from '@/hooks/useDaily';
import { useIsAuthenticated } from '@/stores/auth';
import { toast } from '@/stores/toast';
import { Page } from '@/components/layout/Layout';
import { GameBoard, type RoundLog } from '@/components/play/GameBoard';
import { PlayHeroCards } from '@/components/play/PlayCards';
import { Confetti } from '@/components/play/Confetti';
import { RoundRecap } from './GuessGamePage';
import { Avatar } from '@/components/ui/Avatar';
import { Flag } from '@/components/ui/Flag';
import { Button } from '@/components/ui/Button';
import { ErrorState, Skeleton } from '@/components/ui/States';
import { t } from '@/i18n';
import { cn, formatDate } from '@/lib/format';
import type { DailyStart, DailyToday, GameAnswerResult } from '@/types/api';
import { Medal, ResultTile } from '@/components/ui/Ornaments';
import { TileLegend } from '@/components/play/TileLegend';

function StatsPanel({ highlight }: { highlight: number | null }) {
  const { data } = useDailyStats();
  if (!data) return <Skeleton className="h-64" />;
  const max = Math.max(1, ...data.distribution);
  return (
    <section className="card p-6">
      <h2 className="font-display text-2xl text-champagne">{t('daily.statsTitle')}</h2>
      <dl className="mt-4 grid grid-cols-4 gap-2 text-center">
        {[
          [data.played, t('daily.played')],
          [data.winRate, t('daily.winRate')],
          [data.currentStreak, t('daily.currentStreak')],
          [data.maxStreak, t('daily.maxStreak')],
        ].map(([v, label]) => (
          <div key={label as string}>
            <dd className="font-display text-4xl text-gold-200">{v}</dd>
            <dt className="text-[11px] leading-tight text-muted">{label}</dt>
          </div>
        ))}
      </dl>
      <h3 className="mb-2 mt-6 text-xs uppercase tracking-wider text-muted">{t('daily.distribution')}</h3>
      <div className="space-y-1.5">
        {[...data.distribution.keys()].reverse().map((n) => (
          <div key={n} className="flex items-center gap-2 text-sm">
            <span className="w-4 text-right text-muted">{n}</span>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${Math.max(7, (data.distribution[n] / max) * 100)}%` }}
              transition={{ duration: 0.7, delay: 0.1 * (5 - n) }}
              className={cn('flex h-6 items-center justify-end rounded-md px-2 text-xs font-semibold', n === highlight ? 'bg-pine-500 text-white' : 'bg-white/10 text-ink/80')}
            >
              {data.distribution[n]}
            </motion.div>
          </div>
        ))}
      </div>
      <p className="mt-3 text-[11px] text-muted/80">{t('daily.winHint')}</p>
    </section>
  );
}

function EveryonePanel({ today }: { today: DailyToday }) {
  const { players, averageCorrect } = today.everyone;
  return (
    <section className="card p-6">
      <h2 className="flex items-center gap-2 font-display text-2xl text-champagne">
        <Users className="size-5 text-gold-300" /> {t('daily.everyoneTitle')}
      </h2>
      <p className="mt-2 text-sm text-ink/80">{players ? t('daily.playersToday', { count: players }) : t('daily.beFirst')}</p>
      {averageCorrect != null && <p className="text-sm text-muted">{t('daily.average', { n: averageCorrect })}</p>}
      {today.top.length > 0 && (
        <>
          <h3 className="mb-2 mt-5 text-xs uppercase tracking-wider text-muted">{t('daily.topToday')}</h3>
          <ol className="space-y-1">
            {today.top.map((e) => (
              <li key={e.user.id} className="flex items-center gap-3 rounded-xl px-2 py-1.5">
                <span className="flex w-6 justify-center"><Medal rank={e.rank} /></span>
                <Link to={`/u/${e.user.username}`} className="flex min-w-0 flex-1 items-center gap-2 hover:text-gold-200">
                  <Avatar user={e.user} size={26} />
                  <span className="truncate text-sm">{e.user.displayName}</span>
                  {e.user.country && <Flag iso2={e.user.country.iso2} className="h-3 w-[18px]" />}
                </Link>
                <span className="text-xs text-muted">{e.correctCount}/5</span>
                <span className="w-12 text-right font-display text-lg text-champagne">{e.score}</span>
              </li>
            ))}
          </ol>
        </>
      )}
    </section>
  );
}

function ResultView({ today, log, celebrate }: { today: DailyToday; log: RoundLog[]; celebrate: boolean }) {
  const authed = useIsAuthenticated();
  const qc = useQueryClient();
  const { data: stats } = useDailyStats();
  const countdown = useCountdown(today.secondsUntilNext, () => qc.invalidateQueries({ queryKey: ['daily'] }));
  const attempt = today.attempt!;
  const grid = emojiGrid(attempt.progress);

  const share = async () => {
    const lines = [
      `${t('daily.shareTitle', { n: today.number })} 🎄`,
      `${grid} ${attempt.correctCount}/${today.rounds}`,
      stats?.currentStreak ? t('daily.streakLine', { n: stats.currentStreak }) : null,
      `${window.location.origin}/play/daily`,
    ].filter(Boolean);
    const text = lines.join('\n');
    if (typeof navigator.share === 'function') await navigator.share({ text }).catch(() => undefined);
    else {
      await navigator.clipboard.writeText(text);
      toast.success(t('daily.copied'));
    }
  };

  return (
    <div className="space-y-6">
      {celebrate && attempt.correctCount >= 4 && <Confetti />}
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-[2rem] border border-gold-400/25 bg-gradient-to-br from-night-800 via-night-850 to-pine-600/25 p-8 text-center sm:p-10"
      >
        <p className="eyebrow">{t('daily.eyebrow', { n: today.number })}</p>
        <h1 className="mt-2 font-display text-3xl text-champagne sm:text-4xl">{t('daily.doneTitle')}</h1>
        <div className="mt-6 flex justify-center gap-2 sm:gap-3">
          {attempt.progress.map((r, i) => (
            <motion.span
              key={i}
              initial={{ rotateX: 90, opacity: 0 }}
              animate={{ rotateX: 0, opacity: 1 }}
              transition={{ delay: 0.15 * i, duration: 0.4 }}
            >
              <ResultTile state={tileState(r)} size="lg" />
            </motion.span>
          ))}
        </div>
        <p className="mt-4 font-display text-2xl text-gold-200">
          {attempt.correctCount}/{today.rounds} · {t('daily.points', { n: attempt.score })}
        </p>
        <TileLegend className="mt-2 justify-center" />
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
          <Button size="lg" onClick={share} icon={<Share2 className="size-5" />}>
            {t('daily.share')}
          </Button>
          <span className="glass flex items-center gap-2 rounded-full px-4 py-2.5 text-sm">
            <Clock className="size-4 text-gold-300" /> {t('daily.next')} <span className="font-mono text-lg tabular-nums text-gold-200">{countdown}</span>
          </span>
        </div>
        {!authed && (
          <p className="mt-5 text-xs text-muted">
            {t('daily.guestNote')}{' '}
            <Link to="/login" state={{ from: '/play/daily' }} className="text-gold-300 hover:underline">
              {t('nav.login')}
            </Link>
          </p>
        )}
      </motion.section>

      <div className="grid gap-6 md:grid-cols-2">
        <StatsPanel highlight={attempt.correctCount} />
        <EveryonePanel today={today} />
      </div>

      <RoundRecap log={log} />

      <section>
        <h2 className="mb-4 font-display text-2xl text-champagne">{t('daily.meanwhile')}</h2>
        <PlayHeroCards />
      </section>
    </div>
  );
}

export default function DailyPage() {
  const authed = useIsAuthenticated();
  const qc = useQueryClient();
  const { data: today, isLoading, isError, error, refetch } = useDailyToday();
  const [game, setGame] = useState<DailyStart | null>(null);
  const [starting, setStarting] = useState(false);
  const [log, setLog] = useState<RoundLog[]>([]);
  const [justFinished, setJustFinished] = useState(false);

  const start = async () => {
    setStarting(true);
    try {
      const g = await dailyApi.start();
      g.questions.forEach((q) => q.imageUrl && (new Image().src = q.imageUrl));
      if (g.finished) {
        await refetch();
        return;
      }
      setGame(g);
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setStarting(false);
    }
  };

  const finish = async (_last: GameAnswerResult, rounds: RoundLog[]) => {
    setLog(rounds);
    setJustFinished(true);
    if (!authed) localStorage.setItem(GUEST_PLAYED_KEY, '1');
    await qc.invalidateQueries({ queryKey: ['daily'] });
    setGame(null);
  };

  if (game && !game.finished) {
    return (
      <Page className="max-w-5xl">
        <GameBoard
          key={game.sessionId}
          sessionId={game.sessionId}
          questions={game.questions}
          label={`#${game.number}`}
          initialLog={game.progress.map((p, i) => ({ ...p, imageUrl: game.questions[i]?.imageUrl ?? null }))}
          initialScore={game.score}
          initialStreak={game.streak}
          onFinished={finish}
        />
      </Page>
    );
  }

  if (isLoading)
    return (
      <Page>
        <Skeleton className="h-72" />
      </Page>
    );
  if (isError || !today)
    return (
      <Page>
        <ErrorState error={error} onRetry={() => refetch()} />
      </Page>
    );

  if (today.attempt?.finished) {
    return (
      <Page className="max-w-5xl">
        <ResultView today={today} log={log} celebrate={justFinished} />
      </Page>
    );
  }

  const inProgress = Boolean(today.attempt);
  return (
    <Page className="max-w-5xl">
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-[2rem] border border-gold-400/25 bg-gradient-to-br from-night-800 via-night-850 to-berry-600/25 p-8 sm:p-12"
      >
        <div aria-hidden className="absolute right-8 top-8 hidden rotate-6 gap-2 opacity-30 sm:flex">
          <ResultTile state="correct" size="lg" />
          <ResultTile state="hint" size="lg" />
          <ResultTile state="miss" size="lg" />
        </div>
        <p className="eyebrow flex items-center gap-2">
          <CalendarCheck2 className="size-4" /> {t('daily.eyebrow', { n: today.number })} · {formatDate(today.date)}
        </p>
        <h1 className="mt-3 max-w-2xl font-display text-4xl text-champagne sm:text-6xl">{t('daily.title')}</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink/80">{t('daily.intro')}</p>
        <div className="mt-6 flex flex-wrap gap-3 text-sm">
          <span className="glass flex items-center gap-2 rounded-full px-4 py-2">
            <Users className="size-4 text-gold-300" /> {today.everyone.players ? t('daily.playersToday', { count: today.everyone.players }) : t('daily.beFirst')}
          </span>
          <span className="glass rounded-full px-4 py-2"><TileLegend /></span>
        </div>
        <Button size="lg" className="mt-8" loading={starting} onClick={start} icon={<Play className="size-5" />}>
          {inProgress ? t('daily.resume') : t('daily.start')}
        </Button>
      </motion.section>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <StatsPanel highlight={null} />
        <EveryonePanel today={today} />
      </div>
    </Page>
  );
}
