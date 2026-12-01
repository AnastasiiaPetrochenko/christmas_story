import { useSearchParams } from 'react-router-dom';
import { ChefHat, Search, X } from 'lucide-react';
import { Page, PageHeader } from '@/components/layout/Layout';
import { RecipeCard } from '@/components/recipes/RecipeCard';
import { Select } from '@/components/ui/Select';
import { Button, ButtonLink } from '@/components/ui/Button';
import { CardGridSkeleton, EmptyState, ErrorState, LoadMore } from '@/components/ui/States';
import { useCountries, useRecipes } from '@/hooks/queries';
import { useDebounce } from '@/hooks/useDebounce';
import { continents, courses, difficulties, cn } from '@/lib/format';
import type { RecipeFilters } from '@/api';
import type { Continent, Difficulty, DishCourse } from '@/types/api';
import { t } from '@/i18n';
import { countryName } from '@/lib/format';

const SOURCES = () =>
  [
    { value: 'all', label: t('recipes.all') },
    { value: 'curated', label: t('recipes.curated') },
    { value: 'community', label: t('recipes.community') },
  ] as const;

const TIMES = () => [
  { value: '60', label: t('recipes.under1') },
  { value: '120', label: t('recipes.under2') },
  { value: '240', label: t('recipes.under4') },
];

export default function RecipesPage() {
  const [params, setParams] = useSearchParams();
  const get = (k: string) => params.get(k) ?? '';
  const set = (k: string, v: string) => {
    const next = new URLSearchParams(params);
    if (v) next.set(k, v);
    else next.delete(k);
    setParams(next, { replace: true });
  };

  const q = useDebounce(get('q'), 250);
  const filters: RecipeFilters = {
    q: q || undefined,
    continent: (get('continent') || undefined) as Continent | undefined,
    country: get('country') || undefined,
    course: (get('course') || undefined) as DishCourse | undefined,
    difficulty: (get('difficulty') || undefined) as Difficulty | undefined,
    source: (get('source') || 'all') as RecipeFilters['source'],
    maxMinutes: get('maxMinutes') ? Number(get('maxMinutes')) : undefined,
    limit: 12,
  };
  const query = useRecipes(filters);
  const { data: countries = [] } = useCountries();
  const recipeCountries = countries.filter((c) => c.hasProfile || c.counts.posts > 0);
  const recipes = query.data?.pages.flatMap((p) => p.items) ?? [];
  const total = query.data?.pages[0]?.total ?? 0;
  const hasFilters = ['q', 'continent', 'country', 'course', 'difficulty', 'maxMinutes'].some((k) => params.get(k)) || filters.source !== 'all';

  return (
    <Page>
      <PageHeader
        eyebrow={t('recipes.eyebrow')}
        title={t('recipes.title')}
        description={t('recipes.description')}
        actions={
          <ButtonLink to="/community/new?category=food" variant="outline" icon={<ChefHat className="size-4" />}>
            {t('recipes.shareFamily')}
          </ButtonLink>
        }
      />

      <div className="mb-6 flex gap-2">
        {SOURCES().map((s) => (
          <button
            key={s.value}
            onClick={() => set('source', s.value === 'all' ? '' : s.value)}
            className={cn(
              'rounded-full px-4 py-2 text-sm transition',
              filters.source === s.value ? 'bg-gold-400 font-medium text-night-950' : 'glass text-ink/80 hover:text-gold-200',
            )}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="mb-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-[2fr_repeat(5,1fr)]">
        <label className="glass flex h-11 items-center gap-3 rounded-full px-5">
          <Search className="size-4 text-gold-300" />
          <input
            value={get('q')}
            onChange={(e) => set('q', e.target.value)}
            placeholder={t('recipes.search')}
            aria-label={t('recipes.search')}
            className="w-full bg-transparent text-sm placeholder:text-muted/70 focus:outline-none"
          />
        </label>
        <Select label={t('common.anyContinent')} value={get('continent')} onChange={(v) => set('continent', v)} placeholder={t('common.anyContinent')} options={continents()} />
        <Select
          label={t('common.anyCountry')}
          value={get('country')}
          onChange={(v) => set('country', v)}
          placeholder={t('common.anyCountry')}
          options={recipeCountries.map((c) => ({ value: c.slug, label: countryName(c) })).sort((a, b) => a.label.localeCompare(b.label))}
        />
        <Select label={t('recipes.anyCourse')} value={get('course')} onChange={(v) => set('course', v)} placeholder={t('recipes.anyCourse')} options={courses()} />
        <Select label={t('recipes.anyLevel')} value={get('difficulty')} onChange={(v) => set('difficulty', v)} placeholder={t('recipes.anyLevel')} options={difficulties()} />
        <Select label={t('recipes.anyTime')} value={get('maxMinutes')} onChange={(v) => set('maxMinutes', v)} placeholder={t('recipes.anyTime')} options={TIMES()} />
      </div>

      <div className="mb-6 flex items-center justify-between text-sm text-muted">
        <span>{query.isLoading ? t('recipes.loading') : t('counts.recipes', { count: total })}</span>
        {hasFilters && (
          <Button variant="ghost" size="sm" icon={<X className="size-4" />} onClick={() => setParams({}, { replace: true })}>
            {t('common.clearFilters')}
          </Button>
        )}
      </div>

      {query.isLoading ? (
        <CardGridSkeleton count={6} />
      ) : query.isError ? (
        <ErrorState error={query.error} onRetry={() => query.refetch()} />
      ) : recipes.length === 0 ? (
        <EmptyState icon={<ChefHat className="size-6" />} title={t('recipes.none')} description={t('recipes.noneText')} />
      ) : (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" style={{ opacity: query.isPlaceholderData ? 0.6 : 1 }}>
            {recipes.map((r, i) => (
              <RecipeCard key={r.id} recipe={r} index={i} />
            ))}
          </div>
          <LoadMore hasMore={query.hasNextPage} loading={query.isFetchingNextPage} onClick={() => query.fetchNextPage()} />
        </>
      )}
    </Page>
  );
}
