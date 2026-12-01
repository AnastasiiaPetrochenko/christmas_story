import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Bookmark, CalendarDays, Heart, MapPin, PenLine, Settings } from 'lucide-react';
import { useFavorites, useProfile, useUserPosts } from '@/hooks/queries';
import { useAuthStore } from '@/stores/auth';
import { Page } from '@/components/layout/Layout';
import { Avatar } from '@/components/ui/Avatar';
import { Flag } from '@/components/ui/Flag';
import { Img } from '@/components/ui/Img';
import { ButtonLink } from '@/components/ui/Button';
import { EmptyState, ErrorState, Skeleton } from '@/components/ui/States';
import { PostFeed } from '@/components/posts/PostFeed';
import { ApiError } from '@/lib/http';
import { cn, formatDate } from '@/lib/format';
import NotFoundPage from './NotFoundPage';
import { t } from '@/i18n';
import { countryName } from '@/lib/format';

type Tab = 'posts' | 'likes' | 'saved';

function SavedCountries() {
  const { data, isLoading, isError, error, refetch } = useFavorites();
  if (isLoading) return <Skeleton className="h-40" />;
  if (isError) return <ErrorState error={error} onRetry={() => refetch()} />;
  if (!data?.length)
    return (
      <EmptyState
        icon={<Bookmark className="size-6" />}
        title={t('profile.noSaved')}
        description={t('profile.noSavedText')}
        action={<ButtonLink to="/countries">{t('profile.browse')}</ButtonLink>}
      />
    );
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {data.map((c) => (
        <Link key={c.id} to={`/countries/${c.slug}`} className="group card overflow-hidden transition hover:border-gold-400/30">
          <Img src={c.coverImageUrl} alt={c.coverImageAlt ?? c.name} wrapperClassName="aspect-[16/10]" className="transition duration-700 group-hover:scale-105" />
          <div className="p-4">
            <p className="flex items-center gap-2 font-display text-xl text-champagne">
              <Flag iso2={c.iso2} /> {countryName(c)}
            </p>
            {c.tagline && <p className="mt-1 line-clamp-2 text-xs text-muted">{c.tagline}</p>}
          </div>
        </Link>
      ))}
    </div>
  );
}

export default function ProfilePage() {
  const { username = '' } = useParams();
  const me = useAuthStore((s) => s.user);
  const isMe = me?.username === username.toLowerCase();
  const [tab, setTab] = useState<Tab>('posts');
  const profile = useProfile(username);
  const posts = useUserPosts(username, tab === 'likes' ? 'likes' : 'posts');

  if (profile.isLoading)
    return (
      <Page>
        <div className="flex items-center gap-6">
          <Skeleton className="size-28 rounded-full" />
          <div className="flex-1 space-y-3">
            <Skeleton className="h-10 w-1/3" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        </div>
      </Page>
    );
  if (profile.isError) {
    if (profile.error instanceof ApiError && profile.error.status === 404) return <NotFoundPage />;
    return (
      <Page>
        <ErrorState error={profile.error} onRetry={() => profile.refetch()} />
      </Page>
    );
  }
  const p = profile.data!;
  const tabs: { id: Tab; label: string; icon: typeof PenLine }[] = [
    { id: 'posts', label: isMe ? t('profile.tabMine') : t('profile.tabStories'), icon: PenLine },
    { id: 'likes', label: t('profile.tabLiked'), icon: Heart },
    ...(isMe ? [{ id: 'saved' as Tab, label: t('profile.tabSaved'), icon: Bookmark }] : []),
  ];

  return (
    <Page>
      <section className="card relative overflow-hidden p-8 sm:p-10">
        <div aria-hidden className="absolute -right-24 -top-24 size-72 rounded-full bg-gold-400/10 blur-3xl" />
        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
          <Avatar user={p} size={112} className="ring-2" />
          <div className="flex-1">
            <h1 className="font-display text-5xl text-champagne">{p.displayName}</h1>
            <p className="mt-1 text-sm text-muted">@{p.username}</p>
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink/75">
              {p.country && (
                <Link to={`/countries/${p.country.slug}`} className="flex items-center gap-2 hover:text-gold-200">
                  <Flag iso2={p.country.iso2} />
                  {p.city ? `${p.city}, ` : ''}
                  {countryName(p.country)}
                </Link>
              )}
              {!p.country && p.city && (
                <span className="flex items-center gap-1.5">
                  <MapPin className="size-4" /> {p.city}
                </span>
              )}
              <span className="flex items-center gap-1.5 text-muted">
                <CalendarDays className="size-4" /> {t('profile.joined', { date: formatDate(p.createdAt) })}
              </span>
            </div>
            {p.bio && <p className="mt-4 max-w-2xl leading-relaxed text-ink/80">{p.bio}</p>}
          </div>
          {isMe && (
            <ButtonLink to="/settings/profile" variant="secondary" icon={<Settings className="size-4" />}>
              {t('profile.edit')}
            </ButtonLink>
          )}
        </div>
        <dl className="relative mt-8 grid grid-cols-2 gap-4 border-t border-white/5 pt-6 sm:grid-cols-4">
          {[
            { label: t('profile.statStories'), value: p.stats.posts },
            { label: t('profile.statLikes'), value: p.stats.likesReceived ?? 0 },
            { label: t('profile.statComments'), value: p.stats.comments },
            { label: t('profile.statSaved'), value: p.stats.favorites },
          ].map((s) => (
            <div key={s.label}>
              <dd className="font-display text-3xl text-gold-200">{s.value}</dd>
              <dt className="text-xs uppercase tracking-wider text-muted">{s.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      <div className="mb-8 mt-10 flex gap-2 border-b border-white/5">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={cn(
              '-mb-px flex items-center gap-2 border-b-2 px-4 py-3 text-sm transition',
              tab === id ? 'border-gold-400 text-gold-200' : 'border-transparent text-muted hover:text-ink',
            )}
          >
            <Icon className="size-4" /> {label}
          </button>
        ))}
      </div>

      {tab === 'saved' ? (
        <SavedCountries />
      ) : (
        <PostFeed
          query={posts}
          empty={
            <EmptyState
              title={tab === 'posts' ? (isMe ? t('profile.noMine') : t('profile.noStories')) : t('profile.noLiked')}
              description={tab === 'posts' && isMe ? t('profile.shareFirstText') : undefined}
              action={
                tab === 'posts' && isMe ? (
                  <ButtonLink to="/community/new" icon={<PenLine className="size-4" />}>
                    {t('profile.shareFirst')}
                  </ButtonLink>
                ) : (
                  <ButtonLink to="/community" variant="secondary">
                    {t('profile.exploreCommunity')}
                  </ButtonLink>
                )
              }
            />
          }
        />
      )}
    </Page>
  );
}
