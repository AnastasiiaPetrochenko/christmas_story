import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, MessageCircle, Printer } from 'lucide-react';
import { useRecipe } from '@/hooks/queries';
import { Img } from '@/components/ui/Img';
import { Flag } from '@/components/ui/Flag';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { Button, ButtonLink } from '@/components/ui/Button';
import { ErrorState, Skeleton } from '@/components/ui/States';
import { RecipeView } from '@/components/recipes/RecipeView';
import { ApiError } from '@/lib/http';
import { courseLabel } from '@/lib/format';
import NotFoundPage from './NotFoundPage';
import { t } from '@/i18n';
import { countryName } from '@/lib/format';

export default function RecipePage() {
  const { id = '' } = useParams();
  const { data: recipe, isLoading, isError, error, refetch } = useRecipe(id);

  if (isLoading)
    return (
      <div className="mx-auto max-w-6xl space-y-6 px-4 pt-28">
        <Skeleton className="h-[50vh]" />
        <Skeleton className="h-10 w-1/2" />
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
  if (!recipe) return null;

  return (
    <article className="mx-auto max-w-6xl px-4 pb-10 pt-24 sm:px-6 lg:px-8">
      <Link to="/recipes" className="mb-6 inline-flex items-center gap-2 text-sm text-muted hover:text-gold-200 print:hidden">
        <ArrowLeft className="size-4" /> {t('recipes.allRecipes')}
      </Link>

      <div className="grid items-end gap-10 lg:grid-cols-[1.1fr_1fr]">
        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }}>
          <Img src={recipe.imageUrl} alt={recipe.imageAlt ?? recipe.title} credit={recipe.imageCredit} wrapperClassName="aspect-[4/3] rounded-3xl ring-1 ring-white/5" />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }}>
          <div className="flex flex-wrap items-center gap-2">
            {recipe.source === 'community' ? <Badge tone="green">{t('recipes.familyBadge')}</Badge> : <Badge tone="gold">{t('recipes.traditionalRecipe')}</Badge>}
            {recipe.course && <Badge>{courseLabel(recipe.course)}</Badge>}
          </div>
          <h1 className="mt-4 font-display text-5xl leading-tight text-champagne sm:text-6xl">{recipe.title}</h1>
          {recipe.localName && recipe.localName !== recipe.title && <p className="mt-1 font-display text-2xl italic text-gold-300/90">{recipe.localName}</p>}
          <Link to={`/countries/${recipe.country.slug}`} className="mt-4 inline-flex items-center gap-2 text-sm text-ink/75 hover:text-gold-200">
            <Flag iso2={recipe.country.iso2} /> {countryName(recipe.country)}
          </Link>
          {recipe.source === 'curated' ? (
            <p className="mt-5 leading-relaxed text-ink/80">{recipe.description}</p>
          ) : (
            recipe.author && (
              <Link to={`/u/${recipe.author.username}`} className="mt-5 flex items-center gap-3 hover:text-gold-200">
                <Avatar user={recipe.author} size={36} />
                <span className="text-sm">
                  {t('recipes.sharedBy')} <span className="text-champagne">{recipe.author.displayName}</span>
                </span>
              </Link>
            )
          )}
          <div className="mt-6 flex flex-wrap gap-3 print:hidden">
            <Button variant="secondary" size="sm" icon={<Printer className="size-4" />} onClick={() => window.print()}>
              {t('common.print')}
            </Button>
            {recipe.postId && (
              <ButtonLink to={`/community/${recipe.postId}`} variant="outline" size="sm" icon={<MessageCircle className="size-4" />}>
                {t('recipes.readStory')}
              </ButtonLink>
            )}
            {recipe.dishSlug && (
              <ButtonLink to={`/countries/${recipe.country.slug}#food`} variant="outline" size="sm">
                {t('recipes.moreFrom', { name: countryName(recipe.country) })}
              </ButtonLink>
            )}
          </div>
        </motion.div>
      </div>

      {recipe.story && (
        <section className="mx-auto mt-16 max-w-3xl">
          <div className="divider-ornament mb-6 font-display text-xl">
            <span>{recipe.source === 'curated' ? t('recipes.storyBehind') : t('recipes.fromFamily')}</span>
          </div>
          <div className="space-y-4 text-lg leading-relaxed text-ink/80">
            {recipe.story.split(/\n\n+/).map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>
      )}

      <section className="card mt-16 p-6 sm:p-10">
        <RecipeView {...recipe} />
      </section>
    </article>
  );
}
