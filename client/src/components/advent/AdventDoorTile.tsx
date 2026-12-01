import { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, Sparkles, Star } from 'lucide-react';
import type { AdventDoor } from '@/types/api';
import { Img } from '@/components/ui/Img';
import { Flag } from '@/components/ui/Flag';
import { t } from '@/i18n';
import { cn, countryName } from '@/lib/format';

interface Props {
  door: AdventDoor;
  today: number | null;
  opened: boolean;
  index: number;
  onOpen: (day: number) => void;
}

/**
 * One calendar door. Unlocked doors swing open on a hinge (3D rotateY) to reveal
 * the photo behind; locked doors show when they open.
 */
export function AdventDoorTile({ door, today, opened, index, onOpen }: Props) {
  const [swinging, setSwinging] = useState(false);
  const isToday = door.day === today;
  const isLast = door.day === 24;
  const showPanel = !opened || swinging;
  const daysLeft = today != null ? door.day - today : null;

  const handleClick = () => {
    if (!door.unlocked) return;
    if (opened) onOpen(door.day);
    else setSwinging(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.025 }}
      className="[perspective:1200px]"
    >
      <button
        type="button"
        onClick={handleClick}
        disabled={!door.unlocked}
        aria-label={
          door.unlocked
            ? `${t('advent.door', { n: door.day })}${door.tradition ? ` — ${door.tradition.title}` : ''}`
            : `${t('advent.door', { n: door.day })} — ${t('advent.locked')}`
        }
        className={cn(
          'group relative block aspect-[3/4] w-full overflow-hidden rounded-2xl text-left transition duration-300',
          door.unlocked ? 'cursor-pointer hover:-translate-y-1' : 'cursor-not-allowed',
          isToday && !opened && 'shadow-[0_0_0_2px_rgba(229,196,130,0.8),0_0_40px_-4px_rgba(229,196,130,0.6)]',
        )}
      >
        {/* Behind the door: the tradition */}
        {door.unlocked && door.tradition && (
          <div className="absolute inset-0">
            <Img src={door.tradition.imageUrl} alt={door.tradition.imageAlt ?? door.tradition.title} wrapperClassName="h-full w-full" className="transition-transform duration-[1.2s] group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-night-950 via-night-950/40 to-night-950/10" />
            <span className="absolute left-3 top-3 flex size-9 items-center justify-center rounded-full bg-night-950/70 font-display text-lg text-gold-200 ring-1 ring-gold-400/40 backdrop-blur">
              {door.day}
            </span>
            <div className="absolute inset-x-0 bottom-0 p-3.5">
              <p className="flex items-center gap-1.5 text-[11px] text-gold-300/90">
                <Flag iso2={door.tradition.country.iso2} className="h-3 w-[18px]" /> {countryName(door.tradition.country)}
              </p>
              <p className="mt-1 line-clamp-2 font-display text-lg leading-tight text-champagne">{door.tradition.title}</p>
            </div>
          </div>
        )}

        {/* The door panel */}
        {showPanel && (
          <motion.div
            initial={false}
            animate={swinging ? { rotateY: -112, opacity: 0.85 } : { rotateY: 0, opacity: 1 }}
            transition={{ duration: 0.85, ease: [0.65, 0, 0.35, 1] }}
            onAnimationComplete={() => {
              if (!swinging) return;
              setSwinging(false);
              onOpen(door.day);
            }}
            style={{ transformOrigin: 'left center', backfaceVisibility: 'hidden' }}
            className={cn(
              'absolute inset-0 flex flex-col items-center justify-center rounded-2xl border',
              isLast
                ? 'border-gold-400/50 bg-[radial-gradient(circle_at_50%_30%,rgba(229,196,130,0.25),transparent_60%),linear-gradient(160deg,#7d2230,#3d0f19)]'
                : door.day % 3 === 0
                  ? 'border-gold-400/25 bg-[radial-gradient(circle_at_50%_25%,rgba(95,174,138,0.18),transparent_60%),linear-gradient(160deg,#173d33,#0b1f1a)]'
                  : 'border-gold-400/25 bg-[radial-gradient(circle_at_50%_25%,rgba(229,196,130,0.14),transparent_60%),linear-gradient(160deg,#16234a,#0a1228)]',
              !door.unlocked && 'opacity-55',
            )}
          >
            {/* Ornamental frame */}
            <span aria-hidden className="pointer-events-none absolute inset-2 rounded-xl border border-gold-400/15" />
            <span aria-hidden className="absolute right-[12%] top-1/2 size-2 -translate-y-1/2 rounded-full bg-gold-400/70 shadow-[0_0_8px_rgba(229,196,130,0.8)]" />
            {isLast ? <Star className="mb-1 size-5 fill-gold-300/40 text-gold-300" /> : <Sparkles className="mb-1 size-4 text-gold-400/60" />}
            <span className={cn('font-display leading-none', isLast ? 'text-6xl text-gold-200' : 'text-5xl text-champagne')}>{door.day}</span>
            <span className="mt-3 px-2 text-center text-[11px] uppercase tracking-[0.18em]">
              {door.unlocked ? (
                isToday ? (
                  <span className="rounded-full bg-gold-400 px-2.5 py-1 font-semibold text-night-950">{t('advent.today')}</span>
                ) : (
                  <span className="text-gold-300/90 group-hover:text-gold-200">{t('advent.open')}</span>
                )
              ) : (
                <span className="flex items-center gap-1 text-muted">
                  <Lock className="size-3" />
                  {daysLeft != null && daysLeft > 0 ? t('advent.opensIn', { count: daysLeft }) : t('advent.locked')}
                </span>
              )}
            </span>
          </motion.div>
        )}
      </button>
    </motion.div>
  );
}
