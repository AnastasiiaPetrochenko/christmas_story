import { Link, useSearchParams } from 'react-router-dom';
import { BookOpen, MessageCircle, Search, UtensilsCrossed } from 'lucide-react';
import { Page, PageHeader } from '@/components/layout/Layout';
import { Flag } from '@/components/ui/Flag';
import { Img } from '@/components/ui/Img';
import { Badge } from '@/components/ui/Badge';
import { EmptyState, ErrorState, Spinner } from '@/components/ui/States';
import { useSearch } from '@/hooks/queries';
import { useDebounce } from '@/hooks/useDebounce';
import { kindLabel, timeAgo } from '@/lib/format';
import { t } from '@/i18n';
import { categoryLabel, countryName } from '@/lib/format';

function Group({ title, icon, count, children }: { title: string; icon: React.ReactNode; count: number; children: React.ReactNode }) {
  if (count === 0) return null;
  return (
    <section className="mb-12">
      <h2 className="mb-5 flex items-center gap-3 font-display text-3xl text-champagne">
        {icon} {title} <span className="text-lg text-muted">· {count}</span>
      </h2>
      {children}
    </section>
  );
}

export default function SearchPage() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const debounced = useDebounce(q.trim(), 250);
  const { data, isFetching, isError, error, refetch } = useSearch(debounced);

  return (
    <Page className="max-w-5xl">
      <PageHeader eyebrow={t('search.pageEyebrow')} title={t('search.pageTitle')} />
      <label className="glass mb-12 flex h-14 items-center gap-3 rounded-full px-6 focus-within:shadow-glow">
        <Search className="size-5 text-gold-300" />
        <input
          autoFocus
          value={q}
          onChange={(e) => setParams(e.target.value ? { q: e.target.value } : {}, { replace: true })}
          placeholder={t('search.pagePlaceholder')}
          aria-label={t('nav.search')}
          className="w-full bg-transparent text-lg placeholder:text-muted/60 focus:outline-none"
        />
      </label>

      {debounced.length < 2 ? (
        <EmptyState icon={<Search className="size-6" />} title={t('search.emptyTitle')} description={t('search.emptyText')} />
      ) : isError ? (
        <ErrorState error={error} onRetry={() => refetch()} />
      ) : !data ? (
        <Spinner />
      ) : data.total === 0 ? (
        <EmptyState title={t('search.nothingFound', { q: debounced })} description={t('search.nothingFoundText')} />
      ) : (
        <div style={{ opacity: isFetching ? 0.6 : 1 }}>
          <Group title={t('search.countries')} icon={<span className="text-gold-300">◎</span>} count={data.countries.length}>
            <div className="grid gap-3 sm:grid-cols-2">
              {data.countries.map((c) => (
                <Link key={c.id} to={`/countries/${c.slug}`} className="card flex items-center gap-4 p-4 transition hover:border-gold-400/30">
                  <Flag iso2={c.iso2} className="h-6 w-9" />
                  <span className="min-w-0">
                    <span className="block font-display text-xl text-champagne">{countryName(c)}</span>
                    <span className="block truncate text-xs text-muted">{c.hasProfile ? c.tagline : t('search.communityStories')}</span>
                  </span>
                </Link>
              ))}
            </div>
          </Group>

          <Group title={t('search.dishes')} icon={<UtensilsCrossed className="size-6 text-gold-300" />} count={data.dishes.length}>
            <div className="grid gap-4 sm:grid-cols-2">
              {data.dishes.map((d) => (
                <Link
                  key={d.id}
                  to={d.recipe ? `/recipes/${d.recipe.id}` : `/countries/${d.country.slug}#food`}
                  className="card flex gap-4 overflow-hidden transition hover:border-gold-400/30"
                >
                  <Img src={d.imageUrl} alt={d.imageAlt ?? d.name} wrapperClassName="w-32 shrink-0" />
                  <span className="py-4 pr-4">
                    <span className="block font-display text-xl text-champagne">{d.name}</span>
                    <span className="flex items-center gap-1.5 text-xs text-muted">
                      <Flag iso2={d.country.iso2} className="h-3 w-[18px]" /> {countryName(d.country)}
                    </span>
                    <span className="mt-1 line-clamp-2 block text-sm text-ink/70">{d.description}</span>
                  </span>
                </Link>
              ))}
            </div>
          </Group>

          <Group title={t('search.traditions')} icon={<BookOpen className="size-6 text-pine-400" />} count={data.traditions.length}>
            <div className="space-y-3">
              {data.traditions.map((tr) => (
                <Link key={tr.id} to={`/countries/${tr.country.slug}#tradition-${tr.slug}`} className="card block p-5 transition hover:border-gold-400/30">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone="gold">{kindLabel(tr.kind)}</Badge>
                    <span className="flex items-center gap-1.5 text-xs text-muted">
                      <Flag iso2={tr.country.iso2} className="h-3 w-[18px]" /> {countryName(tr.country)}
                    </span>
                  </div>
                  <p className="mt-2 font-display text-2xl text-champagne">
                    {tr.title} {tr.localName && <span className="text-lg italic text-gold-300/80">· {tr.localName}</span>}
                  </p>
                  <p className="mt-1 text-sm text-ink/70">{tr.summary}</p>
                </Link>
              ))}
            </div>
          </Group>

          <Group title={t('search.posts')} icon={<MessageCircle className="size-6 text-berry-400" />} count={data.posts.length}>
            <div className="space-y-3">
              {data.posts.map((p) => (
                <Link key={p.id} to={`/community/${p.id}`} className="card flex items-center gap-4 p-4 transition hover:border-gold-400/30">
                  {p.images[0] && <Img src={p.images[0].url} alt="" wrapperClassName="size-16 shrink-0 rounded-xl" />}
                  <span className="min-w-0">
                    <span className="block truncate font-display text-xl text-champagne">{p.title}</span>
                    <span className="flex items-center gap-1.5 text-xs text-muted">
                      {categoryLabel(p.category.slug, p.category.name)} · {p.author.displayName} · <Flag iso2={p.country.iso2} className="h-3 w-[18px]" /> {countryName(p.country)} · {timeAgo(p.createdAt)}
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </Group>
        </div>
      )}
    </Page>
  );
}
