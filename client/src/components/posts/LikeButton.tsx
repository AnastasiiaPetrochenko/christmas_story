import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useToggleLike } from '@/hooks/queries';
import { useIsAuthenticated } from '@/stores/auth';
import { toast } from '@/stores/toast';
import type { Post } from '@/types/api';
import { cn } from '@/lib/format';
import { t } from '@/i18n';

export function LikeButton({ post, size = 'sm' }: { post: Post; size?: 'sm' | 'lg' }) {
  const authed = useIsAuthenticated();
  const navigate = useNavigate();
  const toggle = useToggleLike();

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        if (!authed) {
          toast.info(t('post.likeLogin'));
          navigate('/login', { state: { from: `/community/${post.id}` } });
          return;
        }
        toggle.mutate({ post }, { onError: (err) => toast.error(err.message) });
      }}
      aria-pressed={post.likedByMe}
      aria-label={post.likedByMe ? t('post.unlike') : t('post.like')}
      className={cn(
        'group inline-flex items-center gap-1.5 rounded-full transition',
        size === 'lg' ? 'px-4 py-2 text-sm ring-1 ring-white/10 hover:ring-berry-400/40' : 'text-xs',
        post.likedByMe ? 'text-berry-400' : 'text-muted hover:text-berry-400',
      )}
    >
      <motion.span key={String(post.likedByMe)} initial={{ scale: 0.6 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 500, damping: 15 }}>
        <Heart className={cn(size === 'lg' ? 'size-5' : 'size-4', post.likedByMe && 'fill-current')} />
      </motion.span>
      <span className="tabular-nums">{post.likeCount}</span>
    </button>
  );
}
