import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChefHat, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useAdventDoor } from '@/hooks/useAdvent';
import { Img } from '@/components/ui/Img';
import { Flag } from '@/components/ui/Flag';
import { Badge } from '@/components/ui/Badge';
import { ButtonLink } from '@/components/ui/Button';
import { ErrorState, Skeleton } from '@/components/ui/States';
import { t } from '@/i18n';
import { countryName, formatDayMonth, kindLabel, prevalenceInfo } from '@/lib/format';

interface Props {
  day: number | null;
  year: number;
  maxDay: number;
  onClose: () => void;
  onNavigate: (day: number) => void;
}

export function AdventDoorModal({ day, year, maxDay, onClose, onNavigate }: Props) {
  const { data, isLoading, isError, error, refetch } = useAdventDoor(day);

  useEffect(() => {
    if (day == null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && day > 1) onNavigate(day - 1);
      if (e.key === 'ArrowRight' && day < maxDay) onNavigate(day + 1);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [day, maxDay, onClose, onNavigate]);

  return createPortal(
    <AnimatePresence>
      {day != null && (
        <motion.div
          className="fixed inset-0 z-[1100] flex items-end justify-center bg-night-950/80 backdrop-blur-sm sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.article
            role="dialog"
            aria-modal="true"
            aria-label={t('advent.door', { n: day })}
            initial={{ y: 40, scale: 0.97, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 30, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="glass relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-[2rem] sm:rounded-[2rem]"
          >
            <button onClick={onClose} className="absolute right-4 top-4 z-10 rounded-full bg-night-950/70 p-2 text-ink/85 backdrop-blur hover:text-white" aria-label={t('common.close')}>
              <X className="size-5" />
            </button>

            {isLoading || !data ? (
              isError ? (
                <div className="p-8">
                  <ErrorState error={error} onRetry={() => refetch()} />
                </div>
              ) : (
                <div className="space-y-4 p-6">
                  <Skeleton className="h-64" />
                  <Skeleton className="h-8 w-2/3" />
                  <Skeleton className="h-4 w-full" />
                </div>
              )
            ) : (
              <>
                <div className="relative">
                  <Img src={data.tradition.imageUrl} alt={data.tradition.imageAlt ?? data.tradition.title} credit={data.tradition.imageCredit} wrapperClassName="h-64 sm:h-80" />
                  <div className="absolute inset-0 bg-gradient-to-t from-night-900 via-night-900/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-6 sm:p-8">
                    <p className="eyebrow">{t('advent.dayOf', { n: data.day, date: formatDayMonth(year, 11, data.day) })}</p>
                    <Link to={`/countries/${data.country.slug}`} onClick={onClose} className="mt-2 flex items-center gap-2 text-sm text-ink/85 hover:text-gold-200">
                      <Flag iso2={data.country.iso2} /> {countryName(data.country)}
                    </Link>
                  </div>
                </div>

                <div className="space-y-8 p-6 sm:p-8">
                  <header>
                    <div className="flex flex-wrap gap-2">
                      <Badge tone="gold">{kindLabel(data.tradition.kind)}</Badge>
                      <Badge tone={data.tradition.prevalence === 'NATIONAL' ? 'green' : 'slate'} title={prevalenceInfo(data.tradition.prevalence).hint}>
                        {prevalenceInfo(data.tradition.prevalence).label}
                      </Badge>
                    </div>
                    <h2 className="mt-3 font-display text-4xl leading-tight text-champagne sm:text-5xl">{data.tradition.title}</h2>
                    {data.tradition.localName && <p className="mt-1 font-display text-xl italic text-gold-300/90">{data.tradition.localName}</p>}
                    <p className="mt-4 text-lg leading-relaxed text-ink/90">{data.tradition.summary}</p>
                    <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-ink/70">
                      {data.tradition.description.split(/\n\n+/).map((p, i) => (
                        <p key={i}>{p}</p>
                      ))}
                    </div>
                  </header>

                  <div className="grid gap-4 sm:grid-cols-2">
                    {data.dish && (
                      <Link
                        to={data.dish.recipe ? `/recipes/${data.dish.recipe.id}` : `/countries/${data.country.slug}#food`}
                        onClick={onClose}
                        className="group card flex gap-4 overflow-hidden p-3 transition hover:border-gold-400/30"
                      >
                        <Img src={data.dish.imageUrl} alt={data.dish.imageAlt ?? data.dish.name} wrapperClassName="size-24 shrink-0 rounded-xl" />
                        <div className="min-w-0 py-1">
                          <p className="eyebrow flex items-center gap-1.5">
                            <ChefHat className="size-3.5" /> {t('advent.tasteOfDay')}
                          </p>
                          <p className="mt-1.5 font-display text-xl leading-tight text-champagne group-hover:text-gold-200">{data.dish.name}</p>
                          {data.dish.recipe && <p className="mt-1 text-xs text-gold-300/90">{t('advent.viewRecipe')} →</p>}
                        </div>
                      </Link>
                    )}
                    {data.greeting && (
                      <div className="card p-4">
                        <p className="eyebrow">{t('advent.sayIt')}</p>
                        <p className="mt-2 font-display text-2xl leading-tight text-gold-200">{data.greeting.phrase}</p>
                        {data.greeting.transliteration && <p className="text-xs italic text-ink/60">{data.greeting.transliteration}</p>}
                        <p className="mt-1 text-xs text-muted">
                          {data.greeting.language} · “{data.greeting.translation}”
                        </p>
                      </div>
                    )}
                  </div>

                  <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-white/5 pt-6">
                    <ButtonLink to={`/countries/${data.country.slug}`} variant="outline" size="sm" onClick={onClose}>
                      {t('advent.exploreCountry', { name: countryName(data.country) })} <ArrowRight className="size-4" />
                    </ButtonLink>
                    <div className="flex gap-2">
                      <button
                        onClick={() => onNavigate(day - 1)}
                        disabled={day <= 1}
                        className="rounded-full p-2.5 text-ink/80 ring-1 ring-white/10 transition hover:text-gold-200 disabled:opacity-30"
                        aria-label={t('advent.prev')}
                      >
                        <ChevronLeft className="size-5" />
                      </button>
                      <button
                        onClick={() => onNavigate(day + 1)}
                        disabled={day >= maxDay}
                        className="rounded-full p-2.5 text-ink/80 ring-1 ring-white/10 transition hover:text-gold-200 disabled:opacity-30"
                        aria-label={t('advent.next')}
                      >
                        <ChevronRight className="size-5" />
                      </button>
                    </div>
                  </footer>
                </div>
              </>
            )}
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
