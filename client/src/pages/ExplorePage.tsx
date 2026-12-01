import { useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { MessageCircle, Search, Sparkles } from 'lucide-react';
import { WorldMap, MapLegend } from '@/components/map/WorldMap';
import { LazyGlobe } from '@/components/globe/LazyGlobe';
import { Globe2, Map as MapIcon } from 'lucide-react';
import { CountryPreview } from '@/components/map/CountryPreview';
import { Flag } from '@/components/ui/Flag';
import { ErrorState, Skeleton } from '@/components/ui/States';
import { useCountries } from '@/hooks/queries';
import { continents, cn } from '@/lib/format';
import type { Continent, CountryCard } from '@/types/api';
import { t } from '@/i18n';
import { countryName } from '@/lib/format';

export default function ExplorePage() {
  const { data: countries = [], isLoading, isError, error, refetch } = useCountries({ sort: 'popular' });
  const [continent, setContinent] = useState<Continent | null>(null);
  const [filter, setFilter] = useState('');
  const [profilesOnly, setProfilesOnly] = useState(false);
  const [selected, setSelected] = useState<CountryCard | null>(null);
  const [view, setView] = useState<'globe' | 'map'>('globe');

  const visible = useMemo(() => {
    const q = filter.trim().toLowerCase();
    return countries.filter(
      (c) =>
        (!continent || c.continent === continent) &&
        (!profilesOnly || c.hasProfile) &&
        (!q || countryName(c).toLowerCase().includes(q) || c.name.toLowerCase().includes(q)),
    );
  }, [countries, continent, filter, profilesOnly]);

  const profileCount = visible.filter((c) => c.hasProfile).length;

  return (
    <div className="pt-[5.75rem]">
      <div className="flex h-[calc(100vh-5.75rem)] flex-col-reverse lg:flex-row">
        {/* Sidebar */}
        <aside className="flex h-[45vh] w-full flex-col border-t border-gold-400/10 bg-night-950/80 backdrop-blur-xl lg:h-full lg:w-96 lg:border-r lg:border-t-0">
          <div className="space-y-4 border-b border-white/5 p-5">
            <div>
              <p className="eyebrow">{t('explore.eyebrow')}</p>
              <h1 className="mt-1 font-display text-3xl text-champagne">{t('explore.title')}</h1>
            </div>
            <label className="glass flex h-10 items-center gap-2 rounded-full px-4">
              <Search className="size-4 text-gold-300" />
              <input
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                placeholder={t('explore.filter')}
                aria-label={t('explore.filter')}
                className="w-full bg-transparent text-sm placeholder:text-muted/70 focus:outline-none"
              />
            </label>
            <div className="flex flex-wrap gap-1.5">
              {[{ value: null, label: t('common.all') }, ...continents()].map((c) => (
                <button
                  key={c.label}
                  onClick={() => setContinent(c.value as Continent | null)}
                  className={cn(
                    'rounded-full px-3 py-1 text-xs transition',
                    continent === c.value ? 'bg-gold-400 text-night-950' : 'bg-white/5 text-ink/75 hover:text-gold-200',
                  )}
                >
                  {c.label}
                </button>
              ))}
            </div>
            <label className="flex cursor-pointer items-center gap-2 text-xs text-muted">
              <input type="checkbox" checked={profilesOnly} onChange={(e) => setProfilesOnly(e.target.checked)} className="accent-[#d4a957]" />
              {t('explore.profilesOnly')}
            </label>
            <p className="text-xs text-muted">
              {t('counts.countries', { count: visible.length })} · <span className="text-gold-300">{t('counts.profiles', { count: profileCount })}</span>
            </p>
          </div>

          <ul className="flex-1 space-y-1 overflow-y-auto p-3">
            {isLoading &&
              Array.from({ length: 8 }).map((_, i) => (
                <li key={i}>
                  <Skeleton className="h-12" />
                </li>
              ))}
            {isError && <ErrorState error={error} onRetry={() => refetch()} />}
            {visible.map((c) => (
              <li key={c.id}>
                <button
                  onClick={() => setSelected(c)}
                  className={cn(
                    'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition',
                    selected?.id === c.id ? 'bg-gold-400/10 ring-1 ring-gold-400/30' : 'hover:bg-white/5',
                  )}
                >
                  <Flag iso2={c.iso2} />
                  <span className="min-w-0 flex-1">
                    <span className={cn('block truncate text-sm', c.hasProfile ? 'text-champagne' : 'text-ink/75')}>{countryName(c)}</span>
                    {c.hasProfile && (
                      <span className="block truncate text-[11px] text-muted">
                        {t('counts.traditions', { count: c.counts.traditions })} · {t('counts.dishes', { count: c.counts.dishes })}
                      </span>
                    )}
                  </span>
                  {c.hasProfile && <Sparkles className="size-3.5 text-gold-400" aria-label={t('explore.fullProfile')} />}
                  {c.counts.posts > 0 && (
                    <span className="flex items-center gap-1 text-[11px] text-pine-400">
                      <MessageCircle className="size-3" /> {c.counts.posts}
                    </span>
                  )}
                </button>
              </li>
            ))}
            {!isLoading && visible.length === 0 && <li className="px-3 py-10 text-center text-sm text-muted">{t('explore.noMatch')}</li>}
          </ul>
        </aside>

        {/* Map */}
        <div className="relative flex-1 bg-[radial-gradient(ellipse_at_center,rgba(30,48,98,0.35),transparent_70%)]">
          {view === 'globe' ? (
            <LazyGlobe
              countries={countries}
              selected={selected}
              continent={continent}
              onSelect={setSelected}
              allowZoom
              className="h-full w-full"
              fallback={<WorldMap countries={countries} selected={selected} continent={continent} onSelect={(c) => c && setSelected(c)} className="h-full" scrollWheelZoom flyZoom={4.5} />}
            />
          ) : (
            <WorldMap
              countries={countries}
              selected={selected}
              continent={continent}
              onSelect={(c) => c && setSelected(c)}
              className="h-full"
              scrollWheelZoom
              flyZoom={4.5}
            />
          )}
          <div className="absolute left-4 top-4 z-[650] flex rounded-full bg-night-950/80 p-1 ring-1 ring-white/10">
            {(['globe', 'map'] as const).map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={cn('flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs transition', view === v ? 'bg-gold-400 font-semibold text-night-950' : 'text-ink/75 hover:text-gold-200')}
              >
                {v === 'globe' ? <Globe2 className="size-3.5" /> : <MapIcon className="size-3.5" />} {v === 'globe' ? t('explore.globe') : t('explore.map')}
              </button>
            ))}
          </div>
          <div className="absolute bottom-4 left-4 z-[600]">
            <div className="glass rounded-full px-4 py-2">
              <MapLegend />
            </div>
          </div>
          <div className="absolute right-4 top-4 z-[650] w-[min(24rem,calc(100%-2rem))]">
            <AnimatePresence mode="wait">
              {selected && <CountryPreview key={selected.id} country={selected} onClose={() => setSelected(null)} />}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
