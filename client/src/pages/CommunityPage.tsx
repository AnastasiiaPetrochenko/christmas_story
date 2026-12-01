import { useSearchParams } from 'react-router-dom';
import { MessageCircle, PenLine, Search, X } from 'lucide-react';
import { Page, PageHeader } from '@/components/layout/Layout';
import { PostFeed } from '@/components/posts/PostFeed';
import { Select } from '@/components/ui/Select';
import { Button, ButtonLink } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/States';
import { useCategories, useCountries, usePostsFeed } from '@/hooks/queries';
import { useDebounce } from '@/hooks/useDebounce';
import { continents, cn } from '@/lib/format';
import type { Continent } from '@/types/api';
import { t } from '@/i18n';
import { categoryLabel, countryName } from '@/lib/format';

export default function CommunityPage() {
  const [params, setParams] = useSearchParams();
  const get = (k: string) => params.get(k) ?? '';
  const set = (k: string, v: string) => {
    const next = new URLSearchParams(params);
    if (v) next.set(k, v);
    else next.delete(k);
    setParams(next, { replace: true });
  };

  const q = useDebounce(get('q'), 250);
  const query = usePostsFeed({
    q: q || undefined,
    category: get('category') || undefined,
    country: get('country') || undefined,
    continent: (get('continent') || undefined) as Continent | undefined,
    sort: (get('sort') || 'newest') as 'newest' | 'popular',
    limit: 12,
  });
  const { data: categories = [] } = useCategories();
  const { data: countries = [] } = useCountries();
  const hasFilters = ['q', 'category', 'country', 'continent'].some((k) => params.get(k));

  return (
    <Page>
      <PageHeader
        eyebrow={t('community.eyebrow')}
        title={t('community.title')}
        description={t('community.description')}
        actions={
          <ButtonLink to="/community/new" icon={<PenLine className="size-4" />}>
            {t('community.shareYours')}
          </ButtonLink>
        }
      />

      <div className="mb-5 flex gap-2 overflow-x-auto pb-1">
        <button
          onClick={() => set('category', '')}
          className={cn('shrink-0 rounded-full px-4 py-2 text-sm', !get('category') ? 'bg-gold-400 font-medium text-night-950' : 'glass text-ink/80 hover:text-gold-200')}
        >
          {t('community.allStories')}
        </button>
        {categories.map((c) => (
          <button
            key={c.slug}
            onClick={() => set('category', c.slug)}
            className={cn(
              'shrink-0 rounded-full px-4 py-2 text-sm',
              get('category') === c.slug ? 'bg-gold-400 font-medium text-night-950' : 'glass text-ink/80 hover:text-gold-200',
            )}
          >
            {categoryLabel(c.slug, c.name)}
            {c.postCount != null && <span className="ml-1.5 opacity-60">{c.postCount}</span>}
          </button>
        ))}
      </div>

      <div className="mb-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <label className="glass flex h-11 items-center gap-3 rounded-full px-5">
          <Search className="size-4 text-gold-300" />
          <input
            value={get('q')}
            onChange={(e) => set('q', e.target.value)}
            placeholder={t('community.search')}
            aria-label={t('community.search')}
            className="w-full bg-transparent text-sm placeholder:text-muted/70 focus:outline-none"
          />
        </label>
        <Select label={t('common.anyContinent')} value={get('continent')} onChange={(v) => set('continent', v)} placeholder={t('common.anyContinent')} options={continents()} />
        <Select
          label={t('common.anyCountry')}
          value={get('country')}
          onChange={(v) => set('country', v)}
          placeholder={t('common.anyCountry')}
          options={countries.map((c) => ({ value: c.slug, label: countryName(c) })).sort((a, b) => a.label.localeCompare(b.label))}
        />
        <Select
          label={t('community.sort')}
          value={get('sort') || 'newest'}
          onChange={(v) => set('sort', v === 'newest' ? '' : v)}
          options={[
            { value: 'newest', label: t('common.newest') },
            { value: 'popular', label: t('common.popular') },
          ]}
        />
      </div>

      {hasFilters && (
        <div className="-mt-4 mb-6 flex justify-end">
          <Button variant="ghost" size="sm" icon={<X className="size-4" />} onClick={() => setParams({}, { replace: true })}>
            {t('common.clearFilters')}
          </Button>
        </div>
      )}

      <PostFeed
        query={query}
        empty={
          <EmptyState
            icon={<MessageCircle className="size-6" />}
            title={hasFilters ? t('community.noMatch') : t('community.none')}
            description={hasFilters ? t('community.noMatchText') : t('community.noneText')}
            action={
              <ButtonLink to="/community/new" icon={<PenLine className="size-4" />}>
                {t('community.share')}
              </ButtonLink>
            }
          />
        }
      />
    </Page>
  );
}
