import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, Info, MapPin, Pencil, Trash2 } from 'lucide-react';
import { postsApi } from '@/api';
import { usePost } from '@/hooks/queries';
import { useAuthStore } from '@/stores/auth';
import { toast } from '@/stores/toast';
import { Gallery } from '@/components/posts/Gallery';
import { Comments } from '@/components/posts/Comments';
import { LikeButton } from '@/components/posts/LikeButton';
import { CategoryBadge } from '@/components/posts/PostCard';
import { RecipeView } from '@/components/recipes/RecipeView';
import { Avatar } from '@/components/ui/Avatar';
import { Flag } from '@/components/ui/Flag';
import { Button, ButtonLink } from '@/components/ui/Button';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { ErrorState, Skeleton } from '@/components/ui/States';
import { ApiError } from '@/lib/http';
import { formatDate } from '@/lib/format';
import NotFoundPage from './NotFoundPage';
import { t } from '@/i18n';
import { countryName } from '@/lib/format';

export default function PostPage() {
  const { id = '' } = useParams();
  const { data: post, isLoading, isError, error, refetch } = usePost(id);
  const user = useAuthStore((s) => s.user);
  const navigate = useNavigate();
  const qc = useQueryClient();
  const [confirming, setConfirming] = useState(false);

  const remove = useMutation({
    mutationFn: () => postsApi.remove(id),
    onSuccess: () => {
      toast.success(t('post.deleted'));
      qc.removeQueries({ queryKey: ['post', id] });
      qc.invalidateQueries({ queryKey: ['posts'] });
      qc.invalidateQueries({ queryKey: ['userPosts'] });
      navigate(user ? `/u/${user.username}` : '/community');
    },
    onError: (e) => toast.error(e.message),
  });

  if (isLoading)
    return (
      <div className="mx-auto max-w-4xl space-y-5 px-4 pt-28">
        <Skeleton className="h-10 w-2/3" />
        <Skeleton className="aspect-[16/10]" />
      </div>
    );
  if (isError) {
    if (error instanceof ApiError && error.status === 404) return <NotFoundPage />;
    return (
      <div className="mx-auto max-w-3xl px-4 pt-32">
        <ErrorState error={error} onRetry={() => refetch()} />
      </div>
    );
  }
  if (!post) return null;

  const isOwner = user && (user.id === post.author.id || user.role === 'ADMIN');

  return (
    <article className="mx-auto max-w-4xl px-4 pb-10 pt-24 sm:px-6">
      <Link to="/community" className="mb-6 inline-flex items-center gap-2 text-sm text-muted hover:text-gold-200">
        <ArrowLeft className="size-4" /> {t('post.back')}
      </Link>

      <header>
        <div className="flex flex-wrap items-center gap-3">
          <CategoryBadge category={post.category} />
          <Link to={`/countries/${post.country.slug}`} className="flex items-center gap-2 text-sm text-ink/75 hover:text-gold-200">
            <Flag iso2={post.country.iso2} />
            {post.city && (
              <>
                <MapPin className="size-3.5" /> {post.city},
              </>
            )}{' '}
            {countryName(post.country)}
          </Link>
        </div>
        <h1 className="mt-4 font-display text-5xl leading-tight text-champagne sm:text-6xl">{post.title}</h1>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <Link to={`/u/${post.author.username}`} className="flex items-center gap-3 hover:text-gold-200">
            <Avatar user={post.author} size={44} />
            <span>
              <span className="block text-champagne">{post.author.displayName}</span>
              <span className="block text-xs text-muted">
                {formatDate(post.createdAt)}
                {post.updatedAt !== post.createdAt && new Date(post.updatedAt).getTime() - new Date(post.createdAt).getTime() > 60_000 && ` · ${t('post.edited')}`}
              </span>
            </span>
          </Link>
          <div className="flex items-center gap-2">
            <LikeButton post={post} size="lg" />
            {isOwner && (
              <>
                <ButtonLink to={`/community/${post.id}/edit`} variant="secondary" size="sm" icon={<Pencil className="size-4" />}>
                  {t('common.edit')}
                </ButtonLink>
                <Button variant="ghost" size="sm" icon={<Trash2 className="size-4" />} onClick={() => setConfirming(true)}>
                  {t('common.delete')}
                </Button>
              </>
            )}
          </div>
        </div>
      </header>

      {post.images.length > 0 && (
        <div className="mt-10">
          <Gallery images={post.images} title={post.title} />
        </div>
      )}

      <div className="mt-10 space-y-5 text-lg leading-[1.8] text-ink/85">
        {post.body.split(/\n\n+/).map((p, i) => (
          <p key={i} className="whitespace-pre-line">
            {p}
          </p>
        ))}
      </div>

      <p className="mt-8 flex items-start gap-2 rounded-xl bg-white/[0.03] px-4 py-3 text-xs text-muted">
        <Info className="mt-0.5 size-3.5 shrink-0" />
        <span>
        {t('post.note1')}{' '}
        <Link to={`/countries/${post.country.slug}`} className="text-gold-300 hover:underline">
          {countryName(post.country)} · {t('post.note2')}
        </Link>{' '}
        {t('post.note3')}
        </span>
      </p>

      {post.recipe && (
        <section className="card mt-12 p-6 sm:p-10">
          <p className="eyebrow">{t('post.familyRecipe')}</p>
          <h2 className="mb-8 mt-2 font-display text-3xl text-champagne">{t('recipes.makeItHome')}</h2>
          <RecipeView {...post.recipe} />
        </section>
      )}

      <div className="my-14 h-px bg-gradient-to-r from-transparent via-gold-400/30 to-transparent" />
      <Comments post={post} />

      <ConfirmDialog
        open={confirming}
        title={t('post.deleteTitle')}
        description={t('post.deleteText')}
        loading={remove.isPending}
        onConfirm={() => remove.mutate()}
        onCancel={() => setConfirming(false)}
      />
    </article>
  );
}
