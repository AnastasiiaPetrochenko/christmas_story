import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { Page, PageHeader } from '@/components/layout/Layout';
import { CountryCard, CountryRow } from '@/components/country/CountryCard';
import { CardGridSkeleton, EmptyState, ErrorState } from '@/components/ui/States';
import { useCountries } from '@/hooks/queries';
import { useDebounce } from '@/hooks/useDebounce';
import { continents, cn } from '@/lib/format';
import type { Continent } from '@/types/api';
import { t } from '@/i18n';
import { byCountryName } from '@/lib/format';
import { countryName } from '@/lib/format';

export default function CountriesPage() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const continent = (params.get('continent') as Continent | null) ?? undefined;
  const debouncedQ = useDebounce(q, 250);
  const { data: all, isLoading, isError, error, refetch } = useCountries({ continent, sort: 'popular' });
  // Filter locally so both English and localized names match.
  const needle = debouncedQ.trim().toLowerCase();
  const data = all?.filter((c) => !needle || c.name.toLowerCase().includes(needle) || countryName(c).toLowerCase().includes(needle));

  const update = (key: string, value: string | null) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const profiles = data?.filter((c) => c.hasProfile) ?? [];
  const others = (data?.filter((c) => !c.hasProfile) ?? []).sort((a, b) => b.counts.posts - a.counts.posts || byCountryName(a, b));

  return (
    <Page>
      <PageHeader
        eyebrow={t('countries.eyebrow')}
        title={t('countries.title')}
        description={t('countries.description')}
      />

      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center">
        <label className="glass flex h-11 flex-1 items-center gap-3 rounded-full px-5 md:max-w-md">
          <Search className="size-4 text-gold-300" />
          <input
            value={q}
            onChange={(e) => update('q', e.target.value)}
            placeholder={t('countries.search')}
            aria-label={t('countries.search')}
            className="w-full bg-transparent text-sm placeholder:text-muted/70 focus:outline-none"
          />
        </label>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => update('continent', null)}
            className={cn('rounded-full px-3.5 py-1.5 text-xs font-medium', !continent ? 'bg-gold-400 text-night-950' : 'glass text-ink/80')}
          >
            {t('common.all')}
          </button>
          {continents().map((c) => (
            <button
              key={c.value}
              onClick={() => update('continent', c.value)}
              className={cn('rounded-full px-3.5 py-1.5 text-xs font-medium', continent === c.value ? 'bg-gold-400 text-night-950' : 'glass text-ink/80 hover:text-gold-200')}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <CardGridSkeleton />
      ) : isError ? (
        <ErrorState error={error} onRetry={() => refetch()} />
      ) : data!.length === 0 ? (
        <EmptyState title={t('countries.notFound')} description={t('countries.notFoundText')} />
      ) : (
        <>
          {profiles.length > 0 && (
            <section>
              <div className="divider-ornament mb-8 text-xs uppercase tracking-[0.2em]">
                <span>{t('countries.profilesHeading', { count: profiles.length })}</span>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {profiles.map((c, i) => (
                  <CountryCard key={c.id} country={c} index={i} />
                ))}
              </div>
            </section>
          )}
          {others.length > 0 && (
            <section className="mt-16">
              <div className="divider-ornament mb-8 text-xs uppercase tracking-[0.2em]">
                <span>{t('countries.othersHeading')}</span>
              </div>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                {others.map((c) => (
                  <CountryRow key={c.id} country={c} />
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </Page>
  );
}
