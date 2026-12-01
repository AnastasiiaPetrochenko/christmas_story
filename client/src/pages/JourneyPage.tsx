import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Polyline } from 'react-leaflet';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Moon, Pause, Play, RotateCcw } from 'lucide-react';
import { useJourney } from '@/hooks/queries';
import { WorldMap } from '@/components/map/WorldMap';
import { Flag } from '@/components/ui/Flag';
import { Img } from '@/components/ui/Img';
import { Button, ButtonLink } from '@/components/ui/Button';
import { ErrorState, Spinner } from '@/components/ui/States';
import { cn } from '@/lib/format';
import type { JourneyStop } from '@/types/api';
import { t } from '@/i18n';
import { countryName } from '@/lib/format';

const AUTOPLAY_MS = 9000;

/** Approximate local time offset from a longitude (15° per hour) — used for narrative only. */
function hoursAheadOfGreenwich(lng: number) {
  return Math.round(lng / 15);
}

function StopCard({ stop, index, total }: { stop: JourneyStop; index: number; total: number }) {
  const offset = hoursAheadOfGreenwich(stop.longitude);
  return (
    <motion.div
      key={stop.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.45 }}
      className="glass overflow-hidden rounded-3xl shadow-2xl"
    >
      <Img src={stop.coverImageUrl} alt={stop.coverImageAlt ?? stop.name} wrapperClassName="h-36 sm:h-44" />
      <div className="p-6">
        <p className="eyebrow">
          {t('journey.stop', { n: index + 1, total })}
        </p>
        <h2 className="mt-2 flex items-center gap-3 font-display text-4xl text-champagne">
          <Flag iso2={stop.iso2} className="h-6 w-9" /> {countryName(stop)}
        </h2>
        <p className="mt-2 flex items-center gap-2 text-xs text-muted">
          <Moon className="size-3.5 text-gold-300" />
          {offset === 0 ? t('journey.midnightGreenwich') : t(offset > 0 ? 'journey.midnightBefore' : 'journey.midnightAfter', { h: Math.abs(offset) })}
          {stop.celebrationDates && <> · {stop.celebrationDates}</>}
        </p>
        {stop.tagline && <p className="mt-3 font-display text-xl italic text-ink/85">{stop.tagline}</p>}

        {stop.greeting && (
          <div className="mt-4 rounded-2xl bg-night-950/40 px-4 py-3">
            <p className="font-display text-2xl text-gold-200">{stop.greeting.phrase}</p>
            <p className="text-xs text-muted">
              {stop.greeting.language} · “{stop.greeting.translation}”
            </p>
          </div>
        )}

        {stop.traditions.length > 0 && (
          <ul className="mt-4 space-y-2">
            {stop.traditions.map((t) => (
              <li key={t.slug} className="text-sm">
                <Link to={`/countries/${stop.slug}#tradition-${t.slug}`} className="font-medium text-champagne hover:text-gold-200">
                  {t.title}
                </Link>
                <span className="text-ink/65"> — {t.summary}</span>
              </li>
            ))}
          </ul>
        )}

        {stop.dishes.length > 0 && (
          <div className="mt-4 flex gap-3">
            {stop.dishes.map((d) => (
              <Link key={d.slug} to={`/countries/${stop.slug}#food`} className="group flex-1">
                <Img src={d.imageUrl} alt={d.imageAlt ?? d.name} wrapperClassName="aspect-[4/3] rounded-xl" className="transition duration-700 group-hover:scale-105" />
                <p className="mt-1 truncate text-xs text-ink/75 group-hover:text-gold-200">{d.name}</p>
              </Link>
            ))}
          </div>
        )}

        <ButtonLink to={`/countries/${stop.slug}`} variant="outline" size="sm" className="mt-5">
          {t('journey.open', { name: countryName(stop) })} <ArrowRight className="size-4" />
        </ButtonLink>
      </div>
    </motion.div>
  );
}

export default function JourneyPage() {
  const { data: stops = [], isLoading, isError, error, refetch } = useJourney();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const stop = stops[index];

  useEffect(() => {
    if (!playing || stops.length === 0) return;
    const t = setTimeout(() => {
      if (index >= stops.length - 1) setPlaying(false);
      else setIndex((i) => i + 1);
    }, AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [playing, index, stops.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).tagName === 'INPUT') return;
      if (e.key === 'ArrowRight') setIndex((i) => Math.min(i + 1, stops.length - 1));
      if (e.key === 'ArrowLeft') setIndex((i) => Math.max(i - 1, 0));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [stops.length]);

  const route = useMemo(() => stops.slice(0, index + 1).map((s) => [s.latitude, s.longitude] as [number, number]), [stops, index]);

  if (isLoading) return <Spinner className="pt-40" label={t('journey.loading')} />;
  if (isError)
    return (
      <div className="mx-auto max-w-3xl px-4 pt-32">
        <ErrorState error={error} onRetry={() => refetch()} />
      </div>
    );
  if (!stop) return null;

  return (
    <div className="relative pt-[5.75rem]">
      <div className="relative h-[calc(100vh-5.75rem)] min-h-[640px]">
        <WorldMap
          countries={stops}
          selected={stop}
          onSelect={(c) => {
            const i = stops.findIndex((s) => s.id === c?.id);
            if (i >= 0) setIndex(i);
          }}
          className="h-full"
          flyZoom={3.5}
          scrollWheelZoom
        >
          <Polyline positions={route} pathOptions={{ color: '#e5c482', weight: 1.5, opacity: 0.7, dashArray: '4 8' }} />
        </WorldMap>

        {/* Intro */}
        <div className="pointer-events-none absolute left-1/2 top-6 z-[600] w-[min(40rem,calc(100%-2rem))] -translate-x-1/2 text-center">
          <p className="eyebrow">{t('journey.eyebrow')}</p>
          <h1 className="mt-1 font-display text-3xl text-champagne drop-shadow-lg sm:text-4xl">{t('journey.title')}</h1>
          <p className="mt-1 hidden text-sm text-ink/70 sm:block">{t('journey.subtitle')}</p>
        </div>

        {/* Stop card */}
        <div className="absolute bottom-28 left-4 top-36 z-[650] flex w-[min(26rem,calc(100%-2rem))] items-end sm:left-8">
          <div className="max-h-full w-full overflow-y-auto rounded-3xl">
            <AnimatePresence mode="wait">
              <StopCard key={stop.id} stop={stop} index={index} total={stops.length} />
            </AnimatePresence>
          </div>
        </div>

        {/* Controls + progress */}
        <div className="absolute inset-x-0 bottom-4 z-[650] px-4">
          <div className="glass mx-auto flex max-w-4xl items-center gap-3 rounded-full px-3 py-2">
            <Button variant="ghost" size="sm" className="px-2" onClick={() => setIndex((i) => Math.max(i - 1, 0))} disabled={index === 0} aria-label={t('journey.previous')}>
              <ChevronLeft className="size-5" />
            </Button>
            {index === stops.length - 1 && !playing ? (
              <Button size="sm" icon={<RotateCcw className="size-4" />} onClick={() => setIndex(0)}>
                {t('journey.restart')}
              </Button>
            ) : (
              <Button size="sm" icon={playing ? <Pause className="size-4" /> : <Play className="size-4" />} onClick={() => setPlaying((p) => !p)}>
                {playing ? t('journey.pause') : t('journey.autoplay')}
              </Button>
            )}
            <Button variant="ghost" size="sm" className="px-2" onClick={() => setIndex((i) => Math.min(i + 1, stops.length - 1))} disabled={index === stops.length - 1} aria-label={t('journey.next')}>
              <ChevronRight className="size-5" />
            </Button>
            <ol className="flex flex-1 items-center gap-1.5 overflow-x-auto px-2 py-1">
              {stops.map((s, i) => (
                <li key={s.id}>
                  <button
                    onClick={() => setIndex(i)}
                    title={countryName(s)}
                    aria-label={t('journey.goTo', { name: countryName(s) })}
                    aria-current={i === index}
                    className={cn('block rounded-md p-0.5 transition', i === index ? 'bg-gold-400/30 ring-1 ring-gold-300' : i < index ? 'opacity-80' : 'opacity-40 hover:opacity-90')}
                  >
                    <Flag iso2={s.iso2} />
                  </button>
                </li>
              ))}
            </ol>
          </div>
          {playing && (
            <motion.div key={`${index}-bar`} className="mx-auto mt-2 h-0.5 max-w-4xl origin-left rounded bg-gold-400/70" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: AUTOPLAY_MS / 1000, ease: 'linear' }} />
          )}
        </div>
      </div>
    </div>
  );
}
