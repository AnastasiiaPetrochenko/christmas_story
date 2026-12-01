import { useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CalendarHeart, Gift } from 'lucide-react';
import { useAdventCalendar, useAdventProgress } from '@/hooks/useAdvent';
import { AdventDoorTile } from '@/components/advent/AdventDoorTile';
import { AdventDoorModal } from '@/components/advent/AdventDoorModal';
import { Page } from '@/components/layout/Layout';
import { ErrorState, Skeleton } from '@/components/ui/States';
import { t } from '@/i18n';

export default function AdventPage() {
  const { data: calendar, isLoading, isError, error, refetch } = useAdventCalendar();
  const { opened, markOpened } = useAdventProgress(calendar);
  const [params, setParams] = useSearchParams();

  const requested = Number(params.get('door'));
  const activeDoor =
    calendar && Number.isInteger(requested) && requested >= 1 && requested <= calendar.unlockedThrough ? requested : null;

  const showDoor = useCallback(
    (day: number | null) => setParams(day ? { door: String(day) } : {}, { replace: day != null && activeDoor != null }),
    [setParams, activeDoor],
  );

  const handleOpen = (day: number) => {
    markOpened(day);
    showDoor(day);
  };

  const available = calendar?.unlockedThrough ?? 0;
  const openedAvailable = [...opened].filter((d) => d <= available).length;
  const pct = available ? Math.round((openedAvailable / available) * 100) : 0;

  return (
    <Page>
      <header className="relative mb-10 overflow-hidden rounded-[2rem] border border-gold-400/15 bg-gradient-to-br from-night-800 via-night-850 to-berry-600/20 px-6 py-10 sm:px-12">
        <div aria-hidden className="absolute -right-16 -top-16 size-64 rounded-full bg-gold-400/10 blur-3xl" />
        <div aria-hidden className="absolute -bottom-20 left-10 size-56 rounded-full bg-pine-500/15 blur-3xl" />
        <div className="relative grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-end">
          <div>
            <p className="eyebrow">{t('advent.eyebrow', { year: calendar?.year ?? new Date().getFullYear() })}</p>
            <h1 className="mt-3 font-display text-4xl text-champagne sm:text-6xl">{t('advent.title')}</h1>
            <p className="mt-4 max-w-2xl leading-relaxed text-ink/75">{t('advent.description')}</p>
          </div>

          {calendar && calendar.status !== 'before' && (
            <div className="rounded-2xl bg-night-950/40 p-5 ring-1 ring-white/5">
              <p className="flex items-center gap-2 text-sm text-ink/85">
                <Gift className="size-4 text-gold-300" />
                {t('advent.progress', { opened: openedAvailable, available })}
              </p>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/5" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
                <motion.div className="h-full rounded-full bg-gradient-to-r from-gold-500 to-gold-200" initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.8 }} />
              </div>
              <p className="mt-3 text-xs text-muted">
                {openedAvailable >= available && calendar.status === 'active' ? t('advent.allOpened') : !calendar.signedIn ? (
                  <>
                    {t('advent.progressGuest')}{' '}
                    <Link to="/login" state={{ from: '/advent' }} className="text-gold-300 hover:underline">
                      {t('nav.login')}
                    </Link>
                  </>
                ) : null}
              </p>
            </div>
          )}
        </div>

        {calendar?.status === 'before' && (
          <div className="relative mt-8 flex items-center gap-4 rounded-2xl bg-night-950/40 p-5 ring-1 ring-gold-400/20">
            <CalendarHeart className="size-8 shrink-0 text-gold-300" />
            <div>
              <p className="font-display text-2xl text-champagne">{t('advent.beforeTitle', { count: calendar.daysUntilStart })}</p>
              <p className="text-sm text-muted">{t('advent.beforeText')}</p>
            </div>
          </div>
        )}
        {calendar?.status === 'after' && <p className="relative mt-6 text-sm text-gold-200/90">{t('advent.afterText')}</p>}
      </header>

      {isLoading ? (
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-4 lg:grid-cols-6">
          {Array.from({ length: 24 }).map((_, i) => (
            <Skeleton key={i} className="aspect-[3/4]" />
          ))}
        </div>
      ) : isError ? (
        <ErrorState error={error} onRetry={() => refetch()} />
      ) : (
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-4 lg:grid-cols-6">
          {calendar!.doors.map((door, i) => (
            <AdventDoorTile key={door.day} door={door} today={calendar!.today} opened={opened.has(door.day)} index={i} onOpen={handleOpen} />
          ))}
        </div>
      )}

      {calendar && (
        <AdventDoorModal
          day={activeDoor}
          year={calendar.year}
          maxDay={calendar.unlockedThrough}
          onClose={() => showDoor(null)}
          onNavigate={(d) => {
            markOpened(d);
            showDoor(d);
          }}
        />
      )}
    </Page>
  );
}
