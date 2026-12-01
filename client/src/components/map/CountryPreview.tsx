import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, CalendarDays, MessageCircle, PenLine, UtensilsCrossed, X } from 'lucide-react';
import type { CountryCard } from '@/types/api';
import { Img } from '@/components/ui/Img';
import { Flag } from '@/components/ui/Flag';
import { ButtonLink } from '@/components/ui/Button';
import { continentLabel } from '@/lib/format';
import { t } from '@/i18n';
import { countryName } from '@/lib/format';

/** Floating panel describing the country selected on the map. */
export function CountryPreview({ country, onClose }: { country: CountryCard; onClose: () => void }) {
  return (
    <motion.aside
      key={country.id}
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 24 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="glass w-full overflow-hidden rounded-3xl shadow-2xl"
      aria-label={countryName(country)}
    >
      <div className="relative">
        {country.hasProfile ? (
          <Img src={country.coverImageUrl} alt={country.coverImageAlt ?? country.name} wrapperClassName="h-40" />
        ) : (
          <div className="h-24 bg-[radial-gradient(circle_at_20%_0%,rgba(229,196,130,0.18),transparent_60%),linear-gradient(135deg,#16234a,#0a1228)]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-night-900 to-transparent" />
        <button
          onClick={onClose}
          className="absolute right-3 top-3 rounded-full bg-night-950/60 p-1.5 text-ink/80 backdrop-blur hover:text-white"
          aria-label={t('map.closePreview')}
        >
          <X className="size-4" />
        </button>
      </div>
      <div className="-mt-8 relative px-6 pb-6">
        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-gold-300/90">
          <Flag iso2={country.iso2} /> {continentLabel(country.continent)}
        </div>
        <h3 className="mt-2 font-display text-3xl text-champagne">{countryName(country)}</h3>
        {country.hasProfile ? (
          <>
            {country.tagline && <p className="mt-2 text-sm leading-relaxed text-ink/80">{country.tagline}</p>}
            {country.celebrationDates && (
              <p className="mt-3 flex items-center gap-2 text-xs text-muted">
                <CalendarDays className="size-3.5 text-gold-400" /> {country.celebrationDates}
              </p>
            )}
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              {[
                { icon: BookOpen, n: country.counts.traditions, label: t('labels.traditions') },
                { icon: UtensilsCrossed, n: country.counts.dishes, label: t('labels.dishes') },
                { icon: MessageCircle, n: country.counts.posts, label: t('labels.stories') },
              ].map(({ icon: Icon, n, label }) => (
                <div key={label} className="rounded-xl bg-night-950/40 py-2.5">
                  <Icon className="mx-auto size-4 text-gold-400" />
                  <p className="mt-1 font-display text-xl text-champagne">{n}</p>
                  <p className="text-[10px] uppercase tracking-wider text-muted">{label}</p>
                </div>
              ))}
            </div>
            <ButtonLink to={`/countries/${country.slug}`} className="mt-5 w-full">
              {t('map.exploreCountry', { name: countryName(country) })} <ArrowRight className="size-4" />
            </ButtonLink>
          </>
        ) : (
          <>
            <p className="mt-2 text-sm leading-relaxed text-ink/75">
              {t('map.noProfile', { name: countryName(country) })}{' '}
              {country.counts.posts > 0 ? t('map.readStories', { count: country.counts.posts }) : t('map.beFirst')}
            </p>
            <div className="mt-5 flex flex-col gap-2">
              {country.counts.posts > 0 && (
                <ButtonLink to={`/countries/${country.slug}`} variant="secondary" className="w-full">
                  {t('map.readCommunity')}
                </ButtonLink>
              )}
              <ButtonLink to={`/community/new?country=${country.slug}`} className="w-full" icon={<PenLine className="size-4" />}>
                {t('map.shareFrom', { name: countryName(country) })}
              </ButtonLink>
            </div>
          </>
        )}
      </div>
    </motion.aside>
  );
}
