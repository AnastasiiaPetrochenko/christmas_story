import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  CalendarDays,
  ChefHat,
  Copy,
  Check,
  Info,
  MessageCircle,
  PenLine,
  Sparkles,
  TreePine,
} from 'lucide-react';
import { useCountry, usePostsFeed, useToggleFavorite } from '@/hooks/queries';
import { LazyGlobe } from '@/components/globe/LazyGlobe';
import { useIsAuthenticated } from '@/stores/auth';
import { toast } from '@/stores/toast';
import { Img } from '@/components/ui/Img';
import { Flag } from '@/components/ui/Flag';
import { Badge } from '@/components/ui/Badge';
import { Button, ButtonLink } from '@/components/ui/Button';
import { EmptyState, ErrorState, Skeleton } from '@/components/ui/States';
import { PostFeed } from '@/components/posts/PostFeed';
import { CountryCard } from '@/components/country/CountryCard';
import { ApiError } from '@/lib/http';
import { continentLabel, courseLabel, difficultyLabel, formatMinutes, kindLabel, prevalenceInfo } from '@/lib/format';
import type { CountryDetail, Dish, Greeting, Tradition } from '@/types/api';
import NotFoundPage from './NotFoundPage';
import { t } from '@/i18n';
import { countryName } from '@/lib/format';
import { currentLanguage } from '@/i18n';

const fade = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6 },
};

function Paragraphs({ text, className = '' }: { text: string; className?: string }) {
  return (
    <div className={className}>
      {text.split(/\n\n+/).map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </div>
  );
}

function SectionTitle({ id, eyebrow, title }: { id: string; eyebrow: string; title: string }) {
  return (
    <div id={id} className="mb-10 scroll-mt-40">
      <p className="eyebrow mb-2">{eyebrow}</p>
      <h2 className="font-display text-4xl text-champagne sm:text-5xl">{title}</h2>
    </div>
  );
}

function FavoriteButton({ country }: { country: CountryDetail }) {
  const authed = useIsAuthenticated();
  const navigate = useNavigate();
  const toggle = useToggleFavorite(country.slug);
  return (
    <Button
      variant="secondary"
      loading={toggle.isPending}
      icon={country.isFavorite ? <BookmarkCheck className="size-4 text-gold-300" /> : <Bookmark className="size-4" />}
      onClick={() => {
        if (!authed) {
          navigate('/login', { state: { from: `/countries/${country.slug}` } });
          return;
        }
        toggle.mutate(country.isFavorite, {
          onSuccess: (r) => toast.success(t(r.saved ? 'country.savedToast' : 'country.removedToast', { name: countryName(country) })),
          onError: (e) => toast.error(e.message),
        });
      }}
    >
      {country.isFavorite ? t('country.saved') : t('country.save')}
    </Button>
  );
}

const NO_COUNTRIES: CountryDetail['related'] = [];

function Hero({ country }: { country: CountryDetail }) {
  const focus = useMemo(() => ({ latitude: country.latitude, longitude: country.longitude, iso2: country.iso2 }), [country.latitude, country.longitude, country.iso2]);
  return (
    <header className="relative h-[78vh] min-h-[560px] w-full overflow-hidden">
      <motion.div initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 2.2, ease: 'easeOut' }} className="absolute inset-0">
        <Img src={country.coverImageUrl} alt={country.coverImageAlt ?? country.name} wrapperClassName="h-full w-full" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-night-900 via-night-900/55 to-night-950/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-night-950/70 via-transparent to-transparent" />
      <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-gold-300">
            <Flag iso2={country.iso2} title={countryName(country)} className="h-5 w-7" />
            <Link to={`/countries?continent=${country.continent}`} className="hover:text-gold-100">
              {continentLabel(country.continent)}
            </Link>
          </div>
          <h1 className="mt-4 font-display text-6xl font-medium leading-none text-champagne sm:text-8xl">{countryName(country)}</h1>
          {country.tagline && <p className="mt-5 max-w-2xl font-display text-2xl italic text-ink/85 sm:text-3xl">{country.tagline}</p>}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            {country.celebrationDates && (
              <span className="glass flex items-center gap-2 rounded-full px-4 py-2 text-sm">
                <CalendarDays className="size-4 text-gold-300" /> {country.celebrationDates}
              </span>
            )}
            <FavoriteButton country={country} />
            <ButtonLink to={`/community/new?country=${country.slug}`} icon={<PenLine className="size-4" />}>
              {t('country.shareStory')}
            </ButtonLink>
          </div>
        </motion.div>
      </div>
      {/* Mini globe turning to the country */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.5 }}
        className="pointer-events-none absolute bottom-10 right-6 hidden size-64 lg:block xl:right-16 xl:size-80"
      >
        <LazyGlobe countries={NO_COUNTRIES} focus={focus} className="size-full" />
      </motion.div>
      {country.coverImageCredit && <p className="absolute bottom-3 right-4 text-[10px] text-white/50">{country.coverImageCredit}</p>}
    </header>
  );
}

function SectionNav({ country }: { country: CountryDetail }) {
  const items = [
    { id: 'overview', label: t('country.navOverview') },
    { id: 'traditions', label: t('country.navTraditions'), show: country.traditions.length > 0 },
    { id: 'food', label: t('country.navFood'), show: country.dishes.length > 0 },
    { id: 'decorations', label: t('country.navDecorations'), show: Boolean(country.decorationsOverview) },
    { id: 'greetings', label: t('country.navGreetings'), show: country.greetings.length > 0 },
    { id: 'stories', label: t('country.navStories', { count: country.counts.posts }) },
  ].filter((i) => i.show !== false);
  return (
    <nav className="sticky top-[5.5rem] z-[700] border-y border-gold-400/10 bg-night-950/85 backdrop-blur-xl">
      <ul className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 sm:px-6 lg:px-8">
        {items.map((i) => (
          <li key={i.id}>
            <a href={`#${i.id}`} className="block whitespace-nowrap px-3 py-3.5 text-sm text-ink/70 transition hover:text-gold-200">
              {i.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function TraditionFeature({ tradition, index }: { tradition: Tradition; index: number }) {
  const reverse = index % 2 === 1;
  const prevalence = prevalenceInfo(tradition.prevalence);
  return (
    <motion.article
      {...fade}
      id={`tradition-${tradition.slug}`}
      className={`grid scroll-mt-40 items-center gap-8 md:grid-cols-2 md:gap-14 ${reverse ? 'md:[&>*:first-child]:order-2' : ''}`}
    >
      {tradition.imageUrl ? (
        <Img
          src={tradition.imageUrl}
          alt={tradition.imageAlt ?? tradition.title}
          credit={tradition.imageCredit}
          wrapperClassName="aspect-[4/3] rounded-3xl ring-1 ring-white/5"
        />
      ) : (
        <div className="flex aspect-[4/3] items-center justify-center rounded-3xl bg-[radial-gradient(circle_at_30%_30%,rgba(229,196,130,0.2),transparent_60%),linear-gradient(135deg,#16234a,#0a1228)] ring-1 ring-white/5">
          <Sparkles className="size-14 text-gold-400/50" />
        </div>
      )}
      <div>
        <div className="flex flex-wrap gap-2">
          <Badge tone="gold">{kindLabel(tradition.kind)}</Badge>
          <Badge tone={tradition.prevalence === 'NATIONAL' ? 'green' : tradition.prevalence === 'REGIONAL' ? 'slate' : 'red'} title={prevalence.hint}>
            {prevalence.label}
          </Badge>
        </div>
        <h3 className="mt-4 font-display text-4xl leading-tight text-champagne">{tradition.title}</h3>
        {tradition.localName && <p className="mt-1 font-display text-xl italic text-gold-300/90">{tradition.localName}</p>}
        <p className="mt-4 text-lg leading-relaxed text-ink/85">{tradition.summary}</p>
        <Paragraphs text={tradition.description} className="mt-4 space-y-4 text-[15px] leading-relaxed text-ink/70" />
      </div>
    </motion.article>
  );
}

function DishFeature({ dish, index }: { dish: Dish; index: number }) {
  return (
    <motion.article {...fade} transition={{ duration: 0.6, delay: (index % 2) * 0.1 }} className="card group overflow-hidden">
      <Img src={dish.imageUrl} alt={dish.imageAlt ?? dish.name} credit={dish.imageCredit} wrapperClassName="aspect-[16/10]" className="transition-transform duration-[1.2s] group-hover:scale-105" />
      <div className="p-6">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="gold">{courseLabel(dish.course)}</Badge>
          {dish.recipe && (
            <Badge tone="green">
              <ChefHat className="size-3" /> {t('country.recipeBadge', { time: formatMinutes(dish.recipe.prepMinutes + dish.recipe.cookMinutes), level: difficultyLabel(dish.recipe.difficulty) })}
            </Badge>
          )}
        </div>
        <h3 className="mt-3 font-display text-3xl text-champagne">{dish.name}</h3>
        {dish.localName && <p className="font-display text-lg italic text-gold-300/90">{dish.localName}</p>}
        <p className="mt-3 text-ink/85">{dish.description}</p>
        <p className="mt-3 text-sm leading-relaxed text-ink/65">{dish.story}</p>
        {dish.recipe && (
          <ButtonLink to={`/recipes/${dish.recipe.id}`} variant="outline" size="sm" className="mt-5">
            {t('country.cookRecipe')} <ArrowRight className="size-4" />
          </ButtonLink>
        )}
      </div>
    </motion.article>
  );
}

function GreetingCard({ greeting }: { greeting: Greeting }) {
  const [copied, setCopied] = useState(false);
  return (
    <motion.div {...fade} className="card relative p-7 text-center">
      <p className="eyebrow">{greeting.language}</p>
      <p className="mt-4 font-display text-4xl leading-tight text-gold-200" lang="">
        {greeting.phrase}
      </p>
      {greeting.transliteration && <p className="mt-2 text-sm italic text-ink/60">{greeting.transliteration}</p>}
      <div className="mx-auto my-4 h-px w-16 bg-gold-400/30" />
      <p className="text-sm text-ink/80">“{greeting.translation}”</p>
      <button
        onClick={async () => {
          await navigator.clipboard.writeText(greeting.phrase);
          setCopied(true);
          setTimeout(() => setCopied(false), 1600);
        }}
        className="absolute right-4 top-4 rounded-full p-2 text-muted transition hover:bg-white/5 hover:text-gold-200"
        aria-label={t('country.copyGreeting')}
      >
        {copied ? <Check className="size-4 text-pine-400" /> : <Copy className="size-4" />}
      </button>
    </motion.div>
  );
}

function CommunityStories({ country }: { country: CountryDetail }) {
  const query = usePostsFeed({ country: country.slug, limit: 6 });
  return (
    <section className="mx-auto mt-28 max-w-7xl px-4 sm:px-6 lg:px-8">
      <SectionTitle id="stories" eyebrow={t('country.storiesEyebrow')} title={t('country.storiesTitle', { name: countryName(country) })} />
      <div className="mb-8 flex items-start gap-3 rounded-2xl border border-pine-400/20 bg-pine-500/10 p-4 text-sm text-ink/80">
        <Info className="mt-0.5 size-4 shrink-0 text-pine-400" />
        <p>
          {t('country.storiesNote1')} <strong className="text-champagne">{t('country.storiesNoteStrong')}</strong>
          {t('country.storiesNote2')}
        </p>
      </div>
      <PostFeed
        query={query}
        empty={
          <EmptyState
            icon={<MessageCircle className="size-6" />}
            title={t('country.noStoriesTitle', { name: countryName(country) })}
            description={t('country.noStoriesText')}
            action={
              <ButtonLink to={`/community/new?country=${country.slug}`} icon={<PenLine className="size-4" />}>
                {t('country.beFirst')}
              </ButtonLink>
            }
          />
        }
      />
    </section>
  );
}

function CountrySkeleton() {
  return (
    <div>
      <Skeleton className="h-[70vh] rounded-none" />
      <div className="mx-auto mt-12 max-w-7xl space-y-4 px-4 sm:px-6 lg:px-8">
        <Skeleton className="h-10 w-1/3" />
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-5/6" />
      </div>
    </div>
  );
}

export default function CountryPage() {
  const { slug = '' } = useParams();
  const { data: country, isLoading, isError, error, refetch } = useCountry(slug);

  if (isLoading) return <CountrySkeleton />;
  if (isError) {
    if (error instanceof ApiError && error.status === 404) return <NotFoundPage />;
    return (
      <div className="mx-auto max-w-3xl px-4 pt-32">
        <ErrorState error={error} onRetry={() => refetch()} />
      </div>
    );
  }
  if (!country) return null;

  // Countries without an editorial profile: compact header + community stories.
  if (!country.hasProfile) {
    return (
      <div className="pt-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-gold-300">
            <Flag iso2={country.iso2} title={countryName(country)} className="h-5 w-7" /> {continentLabel(country.continent)}
          </div>
          <h1 className="mt-4 font-display text-6xl text-champagne">{countryName(country)}</h1>
          <p className="mt-4 max-w-2xl text-ink/75">{t('country.noProfileText', { name: countryName(country) })}</p>
          <div className="mt-6 flex gap-3">
            <FavoriteButton country={country} />
          </div>
        </div>
        <CommunityStories country={country} />
        {country.related.length > 0 && <Related country={country} />}
      </div>
    );
  }

  const decorations = country.traditions.filter((t) => t.kind === 'DECORATION' && t.imageUrl);

  return (
    <article>
      <Hero country={country} />
      <SectionNav country={country} />

      {/* Overview */}
      <section className="mx-auto mt-20 grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:px-8">
        <motion.div {...fade} id="overview" className="scroll-mt-40">
          <p className="eyebrow mb-4">{t('country.christmasIn', { name: countryName(country) })}</p>
          {country.contentLocale !== currentLanguage() && (
            <p className="mb-5 flex items-center gap-2 rounded-xl bg-white/[0.04] px-4 py-2.5 text-xs text-muted">
              <Info className="size-3.5 shrink-0 text-gold-300" /> {t('country.englishOnly')}
            </p>
          )}
          {country.summary && <Paragraphs text={country.summary} className="prose-editorial text-lg leading-[1.8] text-ink/85" />}
        </motion.div>
        <motion.aside {...fade} className="space-y-5">
          <div className="card p-6">
            <p className="flex items-center gap-2 text-sm font-medium text-gold-200">
              <CalendarDays className="size-4" /> {t('country.whenHow')}
            </p>
            {country.celebrationDates && <p className="mt-3 font-display text-3xl text-champagne">{country.celebrationDates}</p>}
            {country.celebrationOverview && (
              <Paragraphs text={country.celebrationOverview} className="mt-3 space-y-3 text-sm leading-relaxed text-ink/70" />
            )}
          </div>
          <div className="grid grid-cols-3 gap-3 text-center">
            {[
              { n: country.counts.traditions, l: t('labels.traditions') },
              { n: country.counts.dishes, l: t('labels.dishes') },
              { n: country.counts.posts, l: t('labels.stories') },
            ].map((s) => (
              <div key={s.l} className="card py-4">
                <p className="font-display text-3xl text-gold-200">{s.n}</p>
                <p className="text-[10px] uppercase tracking-wider text-muted">{s.l}</p>
              </div>
            ))}
          </div>
        </motion.aside>
      </section>

      {/* Traditions */}
      {country.traditions.length > 0 && (
        <section className="mx-auto mt-28 max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle id="traditions" eyebrow={t('country.traditionsEyebrow')} title={t('country.traditionsTitle')} />
          <div className="space-y-20">
            {country.traditions.map((t, i) => (
              <TraditionFeature key={t.id} tradition={t} index={i} />
            ))}
          </div>
        </section>
      )}

      {/* Food */}
      {country.dishes.length > 0 && (
        <section className="mt-28 bg-gradient-to-b from-transparent via-night-850/60 to-transparent py-4">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle id="food" eyebrow={t('country.foodEyebrow')} title={t('country.foodTitle')} />
            <div className="grid gap-8 md:grid-cols-2">
              {country.dishes.map((d, i) => (
                <DishFeature key={d.id} dish={d} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Decorations */}
      {country.decorationsOverview && (
        <section className="mx-auto mt-28 max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle id="decorations" eyebrow={t('country.decorationsEyebrow')} title={t('country.decorationsTitle')} />
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
            <motion.div {...fade} className="flex gap-4">
              <TreePine className="mt-1 size-6 shrink-0 text-pine-400" />
              <Paragraphs text={country.decorationsOverview} className="space-y-4 text-lg leading-relaxed text-ink/80" />
            </motion.div>
            {decorations.length > 0 && (
              <motion.div {...fade} className="grid grid-cols-2 gap-4">
                {decorations.slice(0, 2).map((d) => (
                  <a key={d.id} href={`#tradition-${d.slug}`} className="group">
                    <Img src={d.imageUrl} alt={d.imageAlt ?? d.title} wrapperClassName="aspect-[3/4] rounded-2xl" className="transition duration-700 group-hover:scale-105" />
                    <p className="mt-2 text-sm text-ink/75 group-hover:text-gold-200">{d.title}</p>
                  </a>
                ))}
              </motion.div>
            )}
          </div>
        </section>
      )}

      {/* Greetings */}
      {country.greetings.length > 0 && (
        <section className="mx-auto mt-28 max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle id="greetings" eyebrow={t('country.greetingsEyebrow')} title={t('country.greetingsTitle')} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {country.greetings.map((g) => (
              <GreetingCard key={g.id} greeting={g} />
            ))}
          </div>
        </section>
      )}

      {/* Facts */}
      {country.facts.length > 0 && (
        <section className="mx-auto mt-28 max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="divider-ornament mb-10 font-display text-2xl text-gold-200">
            <span>{t('country.didYouKnow')}</span>
          </div>
          <ol className="grid gap-5 md:grid-cols-2">
            {country.facts.map((f, i) => (
              <motion.li {...fade} key={f.id} className="card flex gap-5 p-6">
                <span className="font-display text-5xl leading-none text-gold-400/70">{String(i + 1).padStart(2, '0')}</span>
                <p className="text-[15px] leading-relaxed text-ink/80">{f.text}</p>
              </motion.li>
            ))}
          </ol>
        </section>
      )}

      <CommunityStories country={country} />
      {country.related.length > 0 && <Related country={country} />}
    </article>
  );
}

function Related({ country }: { country: CountryDetail }) {
  return (
    <section className="mx-auto mt-28 max-w-7xl px-4 sm:px-6 lg:px-8">
      <SectionTitle id="related" eyebrow={t('country.relatedEyebrow')} title={t('country.relatedTitle')} />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {country.related.map((c, i) => (
          <CountryCard key={c.id} country={c} index={i} />
        ))}
      </div>
    </section>
  );
}
