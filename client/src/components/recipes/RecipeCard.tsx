import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, Heart, Users } from 'lucide-react';
import type { RecipeCard as RecipeCardType, TrendingDish } from '@/types/api';
import { Img } from '@/components/ui/Img';
import { Flag } from '@/components/ui/Flag';
import { Badge } from '@/components/ui/Badge';
import { courseLabel, difficultyLabel, formatMinutes } from '@/lib/format';
import { t } from '@/i18n';
import { countryName } from '@/lib/format';

export function RecipeCard({ recipe, index = 0 }: { recipe: RecipeCardType; index?: number }) {
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: Math.min(index % 12, 8) * 0.04 }}>
      <Link
        to={`/recipes/${recipe.id}`}
        className="group card flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-gold-400/25 hover:shadow-glow"
      >
        <div className="relative">
          <Img src={recipe.imageUrl} alt={recipe.imageAlt ?? recipe.title} wrapperClassName="aspect-[4/3]" className="transition-transform duration-[1.2s] group-hover:scale-105" />
          <div className="absolute left-3 top-3 flex gap-2">
            {recipe.source === 'community' ? <Badge tone="green" className="backdrop-blur">{t('recipes.familyBadge')}</Badge> : <Badge tone="gold" className="backdrop-blur">{t('recipes.traditionalBadge')}</Badge>}
          </div>
        </div>
        <div className="flex flex-1 flex-col p-5">
          <p className="flex items-center gap-2 text-xs text-muted">
            <Flag iso2={recipe.country.iso2} className="h-3 w-[18px]" /> {countryName(recipe.country)}
            {recipe.course && <span>· {courseLabel(recipe.course)}</span>}
          </p>
          <h3 className="mt-2 font-display text-2xl leading-tight text-champagne group-hover:text-gold-200">{recipe.title}</h3>
          {recipe.localName && recipe.localName !== recipe.title && <p className="text-sm italic text-gold-300/80">{recipe.localName}</p>}
          <p className="mt-2 line-clamp-2 flex-1 text-sm text-ink/70">{recipe.description}</p>
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
            <span className="flex items-center gap-1.5">
              <Clock className="size-3.5 text-gold-400" /> {formatMinutes(recipe.totalMinutes)}
            </span>
            <span className="flex items-center gap-1.5">
              <Users className="size-3.5 text-gold-400" /> {recipe.servings}
            </span>
            <span>{difficultyLabel(recipe.difficulty)}</span>
            {recipe.likeCount != null && (
              <span className="flex items-center gap-1">
                <Heart className="size-3.5 text-berry-400" /> {recipe.likeCount}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export function DishCard({ dish, index = 0 }: { dish: TrendingDish; index?: number }) {
  const href = dish.recipe ? `/recipes/${dish.recipe.id}` : `/countries/${dish.country.slug}#food`;
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="w-[17rem] shrink-0 snap-start sm:w-auto"
    >
      <Link to={href} className="group block">
        <div className="relative overflow-hidden rounded-2xl ring-1 ring-white/5 transition group-hover:ring-gold-400/30">
          <Img src={dish.imageUrl} alt={dish.imageAlt ?? dish.name} wrapperClassName="aspect-[3/4]" className="transition-transform duration-[1.2s] group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-night-950 via-night-950/20 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-4">
            <p className="flex items-center gap-2 text-xs text-gold-300/90">
              <Flag iso2={dish.country.iso2} className="h-3 w-[18px]" /> {countryName(dish.country)}
            </p>
            <h3 className="mt-1 font-display text-2xl leading-tight text-champagne">{dish.name}</h3>
            {dish.localName && <p className="text-xs italic text-ink/60">{dish.localName}</p>}
            {dish.recipe && (
              <p className="mt-2 flex items-center gap-1.5 text-xs text-muted">
                <Clock className="size-3.5" /> {formatMinutes(dish.recipe.prepMinutes + dish.recipe.cookMinutes)} · {difficultyLabel(dish.recipe.difficulty)}
              </p>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
