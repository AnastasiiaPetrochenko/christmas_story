import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trophy } from 'lucide-react';
import { useLeaderboard } from '@/hooks/useGame';
import { Avatar } from '@/components/ui/Avatar';
import { Flag } from '@/components/ui/Flag';
import { Skeleton } from '@/components/ui/States';
import { t } from '@/i18n';
import { cn } from '@/lib/format';
import { Medal } from '@/components/ui/Ornaments';


export function Leaderboard({ className }: { className?: string }) {
  const [period, setPeriod] = useState<'week' | 'all'>('week');
  const { data, isLoading } = useLeaderboard(period);

  return (
    <section className={cn('card p-5', className)}>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 font-display text-2xl text-champagne">
          <Trophy className="size-5 text-gold-300" /> {t('game.leaderboard')}
        </h2>
        <div className="flex rounded-full bg-white/5 p-0.5 text-xs">
          {(['week', 'all'] as const).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={cn('rounded-full px-2.5 py-1 transition', period === p ? 'bg-gold-400 font-semibold text-night-950' : 'text-ink/70 hover:text-gold-200')}
            >
              {p === 'week' ? t('game.week') : t('game.allTime')}
            </button>
          ))}
        </div>
      </div>
      {isLoading ? (
        <div className="space-y-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-10" />
          ))}
        </div>
      ) : !data?.entries.length ? (
        <p className="py-6 text-center text-sm text-muted">{t('game.noScores')}</p>
      ) : (
        <ol className="space-y-1">
          {data.entries.map((e) => (
            <li key={e.user.id} className="flex items-center gap-3 rounded-xl px-2 py-1.5 hover:bg-white/[0.03]">
              <span className="flex w-6 justify-center"><Medal rank={e.rank} /></span>
              <Link to={`/u/${e.user.username}`} className="flex min-w-0 flex-1 items-center gap-2 hover:text-gold-200">
                <Avatar user={e.user} size={28} />
                <span className="truncate text-sm">{e.user.displayName}</span>
                {e.user.country && <Flag iso2={e.user.country.iso2} className="h-3 w-[18px]" />}
              </Link>
              <span className="text-xs text-muted">{t('game.games', { count: e.games })}</span>
              <span className="w-14 text-right font-display text-lg text-champagne">{e.score}</span>
            </li>
          ))}
        </ol>
      )}
      {data?.me && <p className="mt-3 border-t border-white/5 pt-3 text-xs text-muted">{t('game.yourBest', { n: data.me.best })}</p>}
    </section>
  );
}
