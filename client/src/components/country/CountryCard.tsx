import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, MessageCircle, UtensilsCrossed } from 'lucide-react';
import type { CountryCard as CountryCardType } from '@/types/api';
import { Img } from '@/components/ui/Img';
import { Flag } from '@/components/ui/Flag';
import { continentLabel } from '@/lib/format';
import { countryName } from '@/lib/format';

export function CountryCard({ country, index = 0 }: { country: CountryCardType; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: Math.min(index, 8) * 0.05 }}
    >
      <Link
        to={`/countries/${country.slug}`}
        className="group card relative block overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-gold-400/30 hover:shadow-glow"
      >
        <Img
          src={country.coverImageUrl}
          alt={country.coverImageAlt ?? country.name}
          wrapperClassName="aspect-[4/3]"
          className="transition-transform duration-[1.2s] group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-night-950 via-night-950/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-5">
          <div className="flex items-center gap-2 text-xs text-gold-300/90">
            <Flag iso2={country.iso2} title={countryName(country)} />
            <span className="uppercase tracking-[0.18em]">{continentLabel(country.continent)}</span>
          </div>
          <h3 className="mt-2 font-display text-3xl text-champagne">{countryName(country)}</h3>
          {country.tagline && <p className="mt-1 line-clamp-2 text-sm text-ink/75">{country.tagline}</p>}
          <div className="mt-3 flex gap-4 text-xs text-muted">
            <span className="flex items-center gap-1.5">
              <BookOpen className="size-3.5" /> {country.counts.traditions}
            </span>
            <span className="flex items-center gap-1.5">
              <UtensilsCrossed className="size-3.5" /> {country.counts.dishes}
            </span>
            <span className="flex items-center gap-1.5">
              <MessageCircle className="size-3.5" /> {country.counts.posts}
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

/** Compact row for directories of countries without editorial profiles. */
export function CountryRow({ country }: { country: CountryCardType }) {
  return (
    <Link
      to={`/countries/${country.slug}`}
      className="flex items-center gap-3 rounded-xl border border-white/5 bg-night-850/60 px-4 py-3 transition hover:border-gold-400/30 hover:bg-night-800"
    >
      <Flag iso2={country.iso2} title={countryName(country)} />
      <span className="flex-1 truncate text-sm text-ink/90">{countryName(country)}</span>
      {country.counts.posts > 0 && (
        <span className="flex items-center gap-1 text-xs text-pine-400">
          <MessageCircle className="size-3.5" /> {country.counts.posts}
        </span>
      )}
    </Link>
  );
}
