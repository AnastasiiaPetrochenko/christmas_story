import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, MessageCircle, Radio, Sparkles, UserPlus, X } from 'lucide-react';
import { useLiveActivity } from '@/hooks/useRealtime';
import { Avatar } from '@/components/ui/Avatar';
import { Flag } from '@/components/ui/Flag';
import { cn, timeAgo } from '@/lib/format';
import type { ActivityEvent } from '@/types/api';
import { t } from '@/i18n';
import { countryName } from '@/lib/format';

const typeIcon: Record<ActivityEvent['type'], React.ReactNode> = {
  post: <Sparkles className="size-3.5 text-gold-300" />,
  comment: <MessageCircle className="size-3.5 text-pine-400" />,
  like: <Heart className="size-3.5 text-berry-400" />,
  join: <UserPlus className="size-3.5 text-gold-300" />,
};

/** Builds the message client-side so it follows the UI language. */
function activityMessage(e: ActivityEvent) {
  const title = e.post?.title ?? '';
  if (e.type === 'join') return e.country ? t('activity.joinFrom', { country: countryName(e.country) }) : t('activity.join');
  return t(`activity.${e.type}`, { title });
}

export function ActivityItem({ event }: { event: ActivityEvent }) {
  const body = (
    <div className="flex gap-3">
      <div className="relative">
        <Avatar user={event.actor} size={34} />
        <span className="absolute -bottom-1 -right-1 flex size-5 items-center justify-center rounded-full bg-night-900 ring-1 ring-white/10">
          {typeIcon[event.type]}
        </span>
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm leading-snug text-ink/90">
          <span className="font-medium text-champagne">{event.actor.displayName}</span> {activityMessage(event)}
        </p>
        <p className="mt-1 flex items-center gap-1.5 text-xs text-muted">
          {event.country && <Flag iso2={event.country.iso2} className="h-3 w-[18px]" />}
          {event.country && <span>{countryName(event.country)} ·</span>}
          {timeAgo(event.createdAt)}
        </p>
      </div>
    </div>
  );
  return event.post ? (
    <Link to={`/community/${event.post.id}`} className="block rounded-xl p-2.5 transition hover:bg-white/5">
      {body}
    </Link>
  ) : (
    <div className="p-2.5">{body}</div>
  );
}

/** Floating real-time activity panel shown on every page. */
export function LiveActivity() {
  const { events, online, connected, unseen, markSeen } = useLiveActivity();
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 z-[800] flex flex-col items-end sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {open && (
          <motion.section
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            className="glass mb-3 w-[min(22rem,calc(100vw-2rem))] overflow-hidden rounded-3xl shadow-2xl"
            aria-label={t('activity.aria')}
          >
            <header className="flex items-center justify-between border-b border-white/5 px-5 py-4">
              <div>
                <p className="eyebrow">{t('activity.eyebrow')}</p>
                <p className="mt-1 font-display text-xl text-champagne">{t('activity.title')}</p>
              </div>
              <button onClick={() => setOpen(false)} className="rounded-full p-1.5 text-muted hover:bg-white/5 hover:text-ink" aria-label={t('common.close')}>
                <X className="size-4" />
              </button>
            </header>
            <div className="max-h-[50vh] space-y-0.5 overflow-y-auto p-2">
              {events.length === 0 ? (
                <p className="px-3 py-8 text-center text-sm text-muted">{t('activity.quiet')}</p>
              ) : (
                <AnimatePresence initial={false}>
                  {events.map((e) => (
                    <motion.div key={e.id} layout initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
                      <ActivityItem event={e} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <button
        onClick={() => {
          setOpen((o) => !o);
          markSeen();
        }}
        className="glass flex items-center gap-2.5 rounded-full py-2 pl-3 pr-4 text-sm shadow-xl transition hover:border-gold-400/40"
        aria-expanded={open}
      >
        <span className="relative flex size-2.5">
          {connected && <span className="absolute inline-flex size-full animate-ping rounded-full bg-pine-400 opacity-60" />}
          <span className={cn('relative inline-flex size-2.5 rounded-full', connected ? 'bg-pine-400' : 'bg-muted')} />
        </span>
        <Radio className="size-4 text-gold-300" />
        <span className="text-ink/85">{online != null ? t('activity.online', { count: online }) : t('activity.live')}</span>
        {unseen > 0 && !open && (
          <span className="rounded-full bg-berry-500 px-1.5 text-[11px] font-semibold text-white">{unseen > 9 ? '9+' : unseen}</span>
        )}
      </button>
    </div>
  );
}
