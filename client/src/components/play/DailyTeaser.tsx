import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CalendarCheck2 } from 'lucide-react';
import { tileState, useCountdown, useDailyToday } from '@/hooks/useDaily';
import { t } from '@/i18n';
import { cn } from '@/lib/format';
import { ResultTile } from '@/components/ui/Ornaments';

/** Compact daily-challenge status card: invites to play, or shows today's grid and the countdown. */
export function DailyTeaser({ className }: { className?: string }) {
  const { data, refetch } = useDailyToday();
  const countdown = useCountdown(data?.secondsUntilNext, () => refetch());
  if (!data) return null;
  const done = data.attempt?.finished;

  return (
    <motion.div whileHover={{ y: -3 }} transition={{ type: 'spring', stiffness: 300, damping: 22 }} className={className}>
      <Link
        to="/play/daily"
        className={cn(
          'group flex flex-col gap-4 overflow-hidden rounded-[1.75rem] border p-5 sm:flex-row sm:items-center sm:p-6',
          done ? 'border-pine-400/30 bg-pine-500/10' : 'border-gold-400/40 bg-gradient-to-r from-gold-400/15 via-night-850 to-night-850 shadow-glow',
        )}
      >
        <span className={cn('flex size-14 shrink-0 items-center justify-center rounded-2xl', done ? 'bg-pine-500/20 text-pine-400' : 'bg-gold-400/20 text-gold-200')}>
          <CalendarCheck2 className="size-7" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-display text-2xl text-champagne">{t('daily.teaserTitle', { n: data.number })}</p>
          {done ? (
            <p className="mt-1 text-sm text-ink/80">
              <span className="mr-2 inline-flex translate-y-0.5 gap-1">{data.attempt!.progress.map((r, i) => <ResultTile key={i} state={tileState(r)} size="xs" />)}</span>
              {data.attempt!.correctCount}/{data.rounds} · {t('daily.next')} <span className="font-mono tabular-nums text-gold-200">{countdown}</span>
            </p>
          ) : (
            <p className="mt-1 text-sm text-ink/75">
              {t('daily.teaserNew')}
              {data.everyone.players > 0 && <> · {t('daily.playersToday', { count: data.everyone.players })}</>}
            </p>
          )}
        </div>
        <span
          className={cn(
            'inline-flex shrink-0 items-center gap-2 self-start rounded-full px-5 py-2.5 text-sm font-medium sm:self-center',
            done ? 'border border-pine-400/40 text-pine-400' : 'bg-gradient-to-b from-gold-300 to-gold-500 text-night-950',
          )}
        >
          {done ? t('daily.teaserView') : data.attempt ? t('daily.resume') : t('daily.teaserCta')}
          <ArrowRight className="size-4 transition group-hover:translate-x-1" />
        </span>
      </Link>
    </motion.div>
  );
}
