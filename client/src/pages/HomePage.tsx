import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, animate, motion, useInView, useScroll, useTransform } from 'framer-motion';
import { ArrowLeft, ArrowRight, BookOpen, Dices, Map, MessageCircle, PenLine, UtensilsCrossed } from 'lucide-react';
import { LazyGlobe } from '@/components/globe/LazyGlobe';
import { WorldMap, MapLegend } from '@/components/map/WorldMap';
import { AdventTeaser } from '@/components/advent/AdventTeaser';
import { PlayHeroCards } from '@/components/play/PlayCards';
import { DailyTeaser } from '@/components/play/DailyTeaser';
import { CountryPreview } from '@/components/map/CountryPreview';
import { SearchBox } from '@/components/layout/SearchBox';
import { DishCard } from '@/components/recipes/RecipeCard';
import { PostCard } from '@/components/posts/PostCard';
import { Img } from '@/components/ui/Img';
import { Flag } from '@/components/ui/Flag';
import { RevealText } from '@/components/ui/RevealText';
import { Button, ButtonLink } from '@/components/ui/Button';
import { EmptyState, ErrorState, Skeleton, CardGridSkeleton } from '@/components/ui/States';
import { useCountries, useFeaturedCountries, usePostsFeed, useStats, useTrendingDishes } from '@/hooks/queries';
import { useRandomCountry } from '@/hooks/useRandomCountry';
import { continentLabel, continents, cn, countryName } from '@/lib/format';
import type { Continent, CountryCard as CountryCardType } from '@/types/api';
import { t } from '@/i18n';

function SectionHeader({ eyebrow, title, link, linkLabel }: { eyebrow: string; title: string; link?: string; linkLabel?: string }) {
  return (
    <div className="mb-10 flex items-end justify-between gap-6">
      <div>
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="eyebrow mb-3">
          {eyebrow}
        </motion.p>
        <h2 className="font-display text-4xl text-champagne sm:text-6xl">
          <RevealText text={title} />
        </h2>
      </div>
      {link && (
        <ButtonLink to={link} variant="ghost" size="sm" className="hidden sm:inline-flex">
          {linkLabel} <ArrowRight className="size-4" />
        </ButtonLink>
      )}
    </div>
  );
}

/** Number that counts up when it scrolls into view. */
function CountUp({ value }: { value: number | undefined }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (!inView || value == null) return;
    const controls = animate(0, value, { duration: 1.6, ease: 'easeOut', onUpdate: (v) => setShown(Math.round(v)) });
    return () => controls.stop();
  }, [inView, value]);
  return <span ref={ref}>{value == null ? '—' : shown}</span>;
}

// ───────────────────────────── Hero: the globe ─────────────────────────────

function GlobeHero() {
  const { data: stats } = useStats();
  const { data: countries = [] } = useCountries();
  const [selected, setSelected] = useState<CountryCardType | null>(null);
  const [continent, setContinent] = useState<Continent | null>(null);
  const random = useRandomCountry();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const globeY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const globeScale = useTransform(scrollYProgress, [0, 1], [1, 0.88]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const statItems = [
    { label: t('home.statCountries'), value: stats?.countries },
    { label: t('home.statTraditions'), value: stats?.traditions },
    { label: t('home.statRecipes'), value: stats?.recipes },
    { label: t('home.statStories'), value: stats?.posts },
  ];

  return (
    <section ref={ref} className="relative min-h-[100svh] overflow-hidden">
      <div className="mx-auto grid min-h-[100svh] max-w-[96rem] items-center gap-4 px-4 pt-24 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:pt-16">
        {/* Copy */}
        <motion.div style={{ y: textY, opacity: fade }} className="relative z-10 max-w-2xl">
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="eyebrow">
            {t('home.eyebrow')}
          </motion.p>
          <h1 className="mt-5 font-display text-6xl font-medium leading-[0.95] text-champagne sm:text-7xl xl:text-8xl">
            <RevealText text={t('home.titleA')} delay={0.1} />
            <br />
            <span className="gold-text italic">
              <RevealText text={t('home.titleB')} delay={0.25} />
            </span>
          </h1>
          <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6 }} className="mt-6 max-w-xl text-lg leading-relaxed text-ink/80">
            {t('home.intro')}
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.75 }} className="mt-8 flex flex-wrap gap-3">
            <ButtonLink to="/play/daily" size="lg" className="border-glow">
              {t('daily.nav')} <ArrowRight className="size-5" />
            </ButtonLink>
            <ButtonLink to="/explore" variant="secondary" size="lg" icon={<Map className="size-5" />}>
              {t('home.fullMap')}
            </ButtonLink>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} className="mt-6 max-w-md">
            <SearchBox size="md" />
          </motion.div>
          <motion.dl initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="mt-10 grid max-w-lg grid-cols-4 gap-4">
            {statItems.map((it) => (
              <div key={it.label}>
                <dd className="font-display text-3xl text-gold-200 sm:text-4xl">
                  <CountUp value={it.value} />
                </dd>
                <dt className="mt-1 text-[10px] uppercase leading-tight tracking-[0.14em] text-muted">{it.label}</dt>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* Globe */}
        <motion.div style={{ y: globeY, scale: globeScale }} className="relative -mx-4 h-[58vh] sm:-mx-8 lg:mx-0 lg:-mr-16 lg:h-[92vh]">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.4, ease: 'easeOut' }} className="absolute inset-0">
            <LazyGlobe
              countries={countries}
              selected={selected}
              continent={continent}
              onSelect={setSelected}
              className="h-full w-full"
              fallback={<WorldMap countries={countries} selected={selected} onSelect={(c) => c && setSelected(c)} className="h-full rounded-3xl" />}
            />
          </motion.div>

          {/* Continent chips */}
          <div className="absolute inset-x-0 bottom-2 z-10 flex justify-center px-4 lg:pl-8 lg:pr-56">
            <div className="glass flex max-w-full flex-wrap justify-center gap-1 rounded-3xl p-1">
              <button
                onClick={() => setContinent(null)}
                className={cn('shrink-0 rounded-full px-3 py-1.5 text-xs transition', !continent ? 'bg-gold-400 font-semibold text-night-950' : 'text-ink/75 hover:text-gold-200')}
              >
                {t('home.allContinents')}
              </button>
              {continents().map((c) => (
                <button
                  key={c.value}
                  onClick={() => setContinent(c.value === continent ? null : c.value)}
                  className={cn('shrink-0 rounded-full px-3 py-1.5 text-xs transition', continent === c.value ? 'bg-gold-400 font-semibold text-night-950' : 'text-ink/75 hover:text-gold-200')}
                >
                  {c.label}
                </button>
              ))}
              <button onClick={random.go} disabled={random.loading} className="flex shrink-0 items-center gap-1 rounded-full px-3 py-1.5 text-xs text-gold-300 hover:text-gold-100" title={t('home.surprise')}>
                <Dices className={cn('size-4', random.loading && 'animate-spin')} />
              </button>
            </div>
          </div>
          <div className="absolute left-2 top-24 z-10 hidden lg:block">
            <MapLegend className="flex-col !items-start gap-y-1.5" />
          </div>

          {/* Selected country */}
          <div className="absolute bottom-16 right-2 z-20 hidden w-80 md:block lg:right-10">
            <AnimatePresence mode="wait">{selected && <CountryPreview key={selected.id} country={selected} onClose={() => setSelected(null)} />}</AnimatePresence>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {selected && (
          <div className="relative z-20 px-4 pb-6 md:hidden">
            <CountryPreview country={selected} onClose={() => setSelected(null)} />
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}

// ───────────────────────────── Sections ─────────────────────────────

function PlaySection() {
  return (
    <section id="play" className="mx-auto max-w-7xl scroll-mt-28 px-4 pt-16 sm:px-6 lg:px-8">
      <SectionHeader eyebrow={t('play.homeEyebrow')} title={t('play.homeTitle')} link="/play" linkLabel={t('play.nav')} />
      <DailyTeaser className="mb-5" />
      <PlayHeroCards />
    </section>
  );
}

/** Cinematic horizontal carousel of featured countries. */
function FeaturedCountries() {
  const { data, isLoading, isError, error, refetch } = useFeaturedCountries();
  const rail = useRef<HTMLDivElement>(null);
  const scrollBy = (dir: number) => rail.current?.scrollBy({ left: dir * rail.current.clientWidth * 0.8, behavior: 'smooth' });

  return (
    <section className="mt-32">
      <div className="mx-auto flex max-w-7xl items-end justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow={t('home.featuredEyebrow')} title={t('home.featuredTitle')} />
        <div className="mb-10 hidden gap-2 sm:flex">
          <button onClick={() => scrollBy(-1)} className="glass rounded-full p-3 text-ink/80 transition hover:text-gold-200" aria-label="←">
            <ArrowLeft className="size-5" />
          </button>
          <button onClick={() => scrollBy(1)} className="glass rounded-full p-3 text-ink/80 transition hover:text-gold-200" aria-label="→">
            <ArrowRight className="size-5" />
          </button>
        </div>
      </div>
      {isLoading ? (
        <div className="mx-auto max-w-7xl px-4">
          <CardGridSkeleton count={3} />
        </div>
      ) : isError ? (
        <div className="mx-auto max-w-7xl px-4">
          <ErrorState error={error} onRetry={() => refetch()} />
        </div>
      ) : (
        <div ref={rail} className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-4 pb-6 [scrollbar-width:none] sm:px-[max(1.5rem,calc((100vw-80rem)/2+2rem))]">
          {data!.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              className="w-[82vw] shrink-0 snap-start sm:w-[26rem] lg:w-[30rem]"
            >
              <Link to={`/countries/${c.slug}`} className="group relative block aspect-[4/5] overflow-hidden rounded-[2rem] ring-1 ring-white/10 transition duration-500 hover:ring-gold-400/40">
                <Img src={c.coverImageUrl} alt={c.coverImageAlt ?? c.name} wrapperClassName="absolute inset-0" className="transition-transform duration-[1.6s] ease-out group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-night-950 via-night-950/30 to-transparent" />
                <span className="absolute right-6 top-5 font-display text-6xl text-white/15 transition group-hover:text-gold-300/40">{String(i + 1).padStart(2, '0')}</span>
                <div className="absolute inset-x-0 bottom-0 p-7">
                  <p className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gold-300">
                    <Flag iso2={c.iso2} /> {continentLabel(c.continent)}
                  </p>
                  <h3 className="mt-2 font-display text-5xl leading-none text-champagne">{countryName(c)}</h3>
                  {c.tagline && <p className="mt-3 line-clamp-2 text-ink/80">{c.tagline}</p>}
                  <div className="mt-4 flex gap-4 text-xs text-muted">
                    <span className="flex items-center gap-1.5">
                      <BookOpen className="size-3.5" /> {c.counts.traditions}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <UtensilsCrossed className="size-3.5" /> {c.counts.dishes}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MessageCircle className="size-3.5" /> {c.counts.posts}
                    </span>
                  </div>
                  <span className="mt-5 inline-flex translate-y-2 items-center gap-2 text-sm text-gold-200 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    {t('map.exploreCountry', { name: countryName(c) })} <ArrowRight className="size-4" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
          <Link to="/countries" className="flex w-[60vw] shrink-0 snap-start flex-col items-center justify-center gap-3 rounded-[2rem] border border-dashed border-gold-400/30 text-gold-200 transition hover:bg-gold-400/5 sm:w-[16rem]">
            <ArrowRight className="size-8" />
            <span className="font-display text-2xl">{t('home.allCountries')}</span>
          </Link>
        </div>
      )}
    </section>
  );
}

function TrendingDishes() {
  const { data, isLoading, isError, error, refetch } = useTrendingDishes();
  return (
    <section className="mx-auto mt-32 max-w-7xl px-4 sm:px-6 lg:px-8">
      <SectionHeader eyebrow={t('home.dishesEyebrow')} title={t('home.dishesTitle')} link="/recipes" linkLabel={t('home.recipeExplorer')} />
      {isLoading ? (
        <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="aspect-[3/4]" />
          ))}
        </div>
      ) : isError ? (
        <ErrorState error={error} onRetry={() => refetch()} />
      ) : (
        <div className="-mx-4 flex snap-x gap-5 overflow-x-auto px-4 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 md:grid-cols-4">
          {data!.map((d, i) => (
            <DishCard key={d.id} dish={d} index={i} />
          ))}
        </div>
      )}
    </section>
  );
}

function LatestStories() {
  const query = usePostsFeed({ sort: 'newest', limit: 6 });
  const posts = query.data?.pages[0]?.items ?? [];
  return (
    <section className="mx-auto mt-32 max-w-7xl px-4 sm:px-6 lg:px-8">
      <SectionHeader eyebrow={t('home.storiesEyebrow')} title={t('home.storiesTitle')} link="/community" linkLabel={t('home.communityFeed')} />
      {query.isLoading ? (
        <CardGridSkeleton count={3} />
      ) : query.isError ? (
        <ErrorState error={query.error} onRetry={() => query.refetch()} />
      ) : posts.length === 0 ? (
        <EmptyState title={t('home.noStories')} description={t('home.noStoriesText')} />
      ) : (
        <div className="grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p, i) => (
            <PostCard key={p.id} post={p} index={i} />
          ))}
        </div>
      )}
    </section>
  );
}

function ShareCta() {
  const navigate = useNavigate();
  return (
    <section className="mx-auto mt-32 max-w-5xl px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="border-glow relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-night-800 via-night-850 to-pine-600/30 px-8 py-16 text-center sm:px-14"
      >
        <div aria-hidden className="absolute -right-20 -top-20 size-72 rounded-full bg-berry-500/20 blur-3xl" />
        <div aria-hidden className="absolute -bottom-24 -left-16 size-72 rounded-full bg-gold-400/15 blur-3xl" />
        <p className="eyebrow relative">{t('home.ctaEyebrow')}</p>
        <h2 className="relative mt-3 font-display text-4xl text-champagne sm:text-6xl">
          <RevealText text={t('home.ctaTitle')} />
        </h2>
        <p className="relative mx-auto mt-4 max-w-xl text-ink/75">{t('home.ctaText')}</p>
        <Button size="lg" className="relative mt-8" icon={<PenLine className="size-5" />} onClick={() => navigate('/community/new')}>
          {t('home.ctaButton')}
        </Button>
      </motion.div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <GlobeHero />
      <PlaySection />
      <AdventTeaser />
      <FeaturedCountries />
      <TrendingDishes />
      <LatestStories />
      <ShareCta />
    </>
  );
}
