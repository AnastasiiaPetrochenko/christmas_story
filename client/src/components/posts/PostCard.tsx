import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChefHat, Images, MapPin, MessageCircle } from 'lucide-react';
import type { Post } from '@/types/api';
import { Img } from '@/components/ui/Img';
import { Avatar } from '@/components/ui/Avatar';
import { Flag } from '@/components/ui/Flag';
import { Badge } from '@/components/ui/Badge';
import { LikeButton } from './LikeButton';
import { timeAgo } from '@/lib/format';
import { t } from '@/i18n';
import { categoryLabel, countryName } from '@/lib/format';

const categoryTone: Record<string, 'gold' | 'red' | 'green' | 'slate'> = {
  food: 'gold',
  tradition: 'green',
  decoration: 'red',
  'family-celebration': 'gold',
  story: 'slate',
};

export function CategoryBadge({ category }: { category: Post['category'] }) {
  return <Badge tone={categoryTone[category.slug] ?? 'slate'}>{categoryLabel(category.slug, category.name)}</Badge>;
}

export function PostCard({ post, index = 0 }: { post: Post; index?: number }) {
  const cover = post.images[0];
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: Math.min(index % 12, 8) * 0.04 }}
      className="group card flex flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-gold-400/25 hover:shadow-glow"
    >
      <Link to={`/community/${post.id}`} className="flex flex-1 flex-col">
        {cover && (
          <div className="relative">
            <Img
              src={cover.url}
              alt={cover.alt ?? post.title}
              wrapperClassName="aspect-[16/10]"
              className="transition-transform duration-[1.2s] group-hover:scale-105"
            />
            {post.images.length > 1 && (
              <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-night-950/70 px-2 py-1 text-xs text-ink/90 backdrop-blur">
                <Images className="size-3.5" /> {post.images.length}
              </span>
            )}
          </div>
        )}
        <div className="flex flex-1 flex-col p-5">
          <div className="flex flex-wrap items-center gap-2">
            <CategoryBadge category={post.category} />
            {post.recipe && (
              <Badge tone="gold">
                <ChefHat className="size-3" /> {t('community.recipe')}
              </Badge>
            )}
          </div>
          <h3 className="mt-3 font-display text-2xl leading-tight text-champagne transition group-hover:text-gold-200">{post.title}</h3>
          <p className={`mt-2 text-sm leading-relaxed text-ink/70 ${cover ? 'line-clamp-3' : 'line-clamp-6'}`}>{post.body}</p>
          <p className="mt-3 flex items-center gap-1.5 text-xs text-muted">
            <Flag iso2={post.country.iso2} className="h-3 w-[18px]" />
            {post.city ? (
              <>
                <MapPin className="size-3" /> {post.city}, {countryName(post.country)}
              </>
            ) : (
              countryName(post.country)
            )}
          </p>
        </div>
      </Link>
      <footer className="flex items-center justify-between border-t border-white/5 px-5 py-3">
        <Link to={`/u/${post.author.username}`} className="flex min-w-0 items-center gap-2.5 hover:text-gold-200">
          <Avatar user={post.author} size={28} />
          <span className="min-w-0">
            <span className="block truncate text-sm text-ink/90">{post.author.displayName}</span>
            <span className="block text-[11px] text-muted">{timeAgo(post.createdAt)}</span>
          </span>
        </Link>
        <div className="flex items-center gap-4">
          <LikeButton post={post} />
          <Link to={`/community/${post.id}#comments`} className="flex items-center gap-1.5 text-xs text-muted hover:text-gold-200">
            <MessageCircle className="size-4" /> {post.commentCount}
          </Link>
        </div>
      </footer>
    </motion.article>
  );
}
