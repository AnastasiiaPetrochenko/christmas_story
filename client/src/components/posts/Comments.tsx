import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AnimatePresence, motion } from 'framer-motion';
import { Send, Trash2 } from 'lucide-react';
import { postsApi } from '@/api';
import { qk, useComments, usePatchPostCache } from '@/hooks/queries';
import { usePostRealtime } from '@/hooks/useRealtime';
import { useAuthStore } from '@/stores/auth';
import { toast } from '@/stores/toast';
import { Avatar } from '@/components/ui/Avatar';
import { Button, ButtonLink } from '@/components/ui/Button';
import { ErrorState, Spinner } from '@/components/ui/States';
import { timeAgo } from '@/lib/format';
import type { Comment, Post } from '@/types/api';
import { t } from '@/i18n';

export function Comments({ post }: { post: Post }) {
  const user = useAuthStore((s) => s.user);
  const qc = useQueryClient();
  const patchPost = usePatchPostCache();
  const { data: comments, isLoading, isError, error, refetch } = useComments(post.id);
  const [body, setBody] = useState('');

  const upsertComment = (c: Comment) =>
    qc.setQueryData<Comment[]>(qk.comments(post.id), (old = []) => (old.some((x) => x.id === c.id) ? old : [...old, c]));
  const dropComment = (id: string) => qc.setQueryData<Comment[]>(qk.comments(post.id), (old = []) => old.filter((c) => c.id !== id));

  // Live updates from other users.
  usePostRealtime(post.id, {
    onUpdate: (p) => patchPost(post.id, p),
    onComment: upsertComment,
    onCommentDeleted: dropComment,
  });

  const add = useMutation({
    mutationFn: () => postsApi.addComment(post.id, body.trim()),
    onSuccess: (c) => {
      upsertComment(c);
      setBody('');
    },
    onError: (e) => toast.error(e.message),
  });

  const remove = useMutation({
    mutationFn: (id: string) => postsApi.removeComment(id),
    onSuccess: (_r, id) => dropComment(id),
    onError: (e) => toast.error(e.message),
  });

  return (
    <section id="comments" className="scroll-mt-24">
      <h2 className="font-display text-3xl text-champagne">
        {t('comments.title')} <span className="text-gold-400/70">· {comments?.length ?? post.commentCount}</span>
      </h2>

      {user ? (
        <form
          className="mt-6 flex gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            if (body.trim()) add.mutate();
          }}
        >
          <Avatar user={user} size={40} />
          <div className="flex-1">
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              maxLength={1000}
              rows={2}
              placeholder={t('comments.placeholder')}
              aria-label={t('comments.write')}
              className="input resize-none"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && (e.metaKey || e.ctrlKey) && body.trim()) add.mutate();
              }}
            />
            <div className="mt-2 flex items-center justify-between">
              <span className="text-xs text-muted">{body.length}/1000</span>
              <Button type="submit" size="sm" loading={add.isPending} disabled={!body.trim()} icon={<Send className="size-4" />}>
                {t('comments.submit')}
              </Button>
            </div>
          </div>
        </form>
      ) : (
        <div className="card mt-6 flex flex-col items-center gap-3 p-6 text-center sm:flex-row sm:text-left">
          <p className="flex-1 text-sm text-ink/80">{t('comments.loginPrompt')}</p>
          <ButtonLink to="/login" state={{ from: `/community/${post.id}` }} size="sm">
            {t('nav.login')}
          </ButtonLink>
        </div>
      )}

      <div className="mt-8">
        {isLoading ? (
          <Spinner label={t('comments.loading')} className="py-8" />
        ) : isError ? (
          <ErrorState error={error} onRetry={() => refetch()} />
        ) : comments!.length === 0 ? (
          <p className="py-6 text-center text-sm text-muted">{t('comments.none')}</p>
        ) : (
          <ul className="space-y-5">
            <AnimatePresence initial={false}>
              {comments!.map((c) => {
                const canDelete = user && (user.id === c.author.id || user.id === post.author.id || user.role === 'ADMIN');
                return (
                  <motion.li key={c.id} layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="group flex gap-3">
                    <Link to={`/u/${c.author.username}`}>
                      <Avatar user={c.author} size={36} />
                    </Link>
                    <div className="flex-1 rounded-2xl rounded-tl-sm bg-night-850/80 px-4 py-3 ring-1 ring-white/5">
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-sm">
                          <Link to={`/u/${c.author.username}`} className="font-medium text-champagne hover:text-gold-200">
                            {c.author.displayName}
                          </Link>
                          <span className="ml-2 text-xs text-muted">{timeAgo(c.createdAt)}</span>
                        </p>
                        {canDelete && (
                          <button
                            onClick={() => remove.mutate(c.id)}
                            className="rounded-full p-1 text-muted opacity-0 transition hover:text-berry-400 group-hover:opacity-100 focus:opacity-100"
                            aria-label={t('comments.delete')}
                          >
                            <Trash2 className="size-3.5" />
                          </button>
                        )}
                      </div>
                      <p className="mt-1 whitespace-pre-line text-sm leading-relaxed text-ink/85">{c.body}</p>
                    </div>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ul>
        )}
      </div>
    </section>
  );
}
