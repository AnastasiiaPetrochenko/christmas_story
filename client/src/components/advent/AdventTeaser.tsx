import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CalendarHeart } from 'lucide-react';
import { useAdventCalendar } from '@/hooks/useAdvent';
import { Img } from '@/components/ui/Img';
import { Flag } from '@/components/ui/Flag';
import { ButtonLink } from '@/components/ui/Button';
import { t } from '@/i18n';
import { countryName } from '@/lib/format';

/** Homepage banner pointing to today's Advent door (hidden outside the season). */
export function AdventTeaser() {
  const { data } = useAdventCalendar();
  if (!data || data.status === 'after' || (data.status === 'before' && data.daysUntilStart > 30)) return null;
  const door = data.today ? data.doors[data.today - 1] : null;

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="mx-auto mt-20 max-w-7xl px-4 sm:px-6 lg:px-8"
    >
      <div className="grid overflow-hidden rounded-[2rem] border border-gold-400/20 bg-gradient-to-br from-berry-600/25 via-night-850 to-night-850 md:grid-cols-[1fr_1.2fr]">
        <div className="flex flex-col justify-center p-8 sm:p-10">
          <p className="eyebrow flex items-center gap-2">
            <CalendarHeart className="size-4" /> {t('advent.homeEyebrow')}
          </p>
          <h2 className="mt-3 font-display text-4xl text-champagne">
            {door ? t('advent.homeToday', { n: door.day }) : t('advent.homeBefore', { count: data.daysUntilStart })}
          </h2>
          {door?.tradition && (
            <p className="mt-3 flex items-center gap-2 text-ink/80">
              <Flag iso2={door.tradition.country.iso2} /> {countryName(door.tradition.country)}
            </p>
          )}
          <div className="mt-7 flex flex-wrap gap-3">
            {door ? (
              <ButtonLink to={`/advent?door=${door.day}`}>
                {t('advent.homeCta')} <ArrowRight className="size-4" />
              </ButtonLink>
            ) : null}
            <ButtonLink to="/advent" variant="secondary">
              {t('advent.homeAll')}
            </ButtonLink>
          </div>
        </div>
        <Link to={door ? `/advent?door=${door.day}` : '/advent'} className="group relative min-h-56 overflow-hidden">
          {door?.tradition ? (
            <>
              <Img src={door.tradition.imageUrl} alt={door.tradition.imageAlt ?? ''} wrapperClassName="absolute inset-0" className="transition duration-[1.5s] group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-r from-night-850 via-transparent to-transparent" />
              <span className="absolute bottom-5 right-6 font-display text-[7rem] leading-none text-gold-200/90 drop-shadow-[0_4px_30px_rgba(0,0,0,0.6)]">
                {door.day}
              </span>
            </>
          ) : (
            <div className="absolute inset-0 grid grid-cols-6 gap-2 p-6 opacity-60">
              {Array.from({ length: 24 }).map((_, i) => (
                <span key={i} className="flex items-center justify-center rounded-lg border border-gold-400/20 bg-night-800 font-display text-gold-300/70">
                  {i + 1}
                </span>
              ))}
            </div>
          )}
        </Link>
      </div>
    </motion.section>
  );
}
