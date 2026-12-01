import { motion } from 'framer-motion';
import { Check, Lightbulb, X, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/format';

export type OrbTone = 'gold' | 'red' | 'green' | 'ice';

const TONES: Record<OrbTone, { sphere: string; glow: string; icon: string; ring: string }> = {
  gold: {
    sphere: 'radial-gradient(circle at 32% 28%, #fff6dc 0%, #f1d08a 22%, #c9963f 58%, #6e4a17 100%)',
    glow: '0 0 28px 4px rgba(229,196,130,0.45)',
    icon: 'text-night-950/80',
    ring: 'ring-gold-200/50',
  },
  red: {
    sphere: 'radial-gradient(circle at 32% 28%, #ffd6da 0%, #e8606c 25%, #a32d3b 62%, #4a0d16 100%)',
    glow: '0 0 28px 4px rgba(200,65,79,0.45)',
    icon: 'text-white/90',
    ring: 'ring-berry-400/40',
  },
  green: {
    sphere: 'radial-gradient(circle at 32% 28%, #d7f5e7 0%, #6cc39a 25%, #2f7a5f 62%, #0d2c22 100%)',
    glow: '0 0 28px 4px rgba(95,174,138,0.4)',
    icon: 'text-white/90',
    ring: 'ring-pine-400/40',
  },
  ice: {
    sphere: 'radial-gradient(circle at 32% 28%, #ffffff 0%, #cfe0ff 25%, #6f8fd6 62%, #1c2b5a 100%)',
    glow: '0 0 28px 4px rgba(159,183,255,0.45)',
    icon: 'text-night-950/75',
    ring: 'ring-white/40',
  },
};

const SIZES = {
  xs: { box: 'size-7', icon: 'size-3.5' },
  sm: { box: 'size-10', icon: 'size-5' },
  md: { box: 'size-14', icon: 'size-6' },
  lg: { box: 'size-20', icon: 'size-9' },
  xl: { box: 'size-28', icon: 'size-12' },
} as const;

interface OrbProps {
  icon: LucideIcon;
  tone?: OrbTone;
  size?: keyof typeof SIZES;
  className?: string;
  /** Gentle floating motion. */
  float?: boolean;
  delay?: number;
}

/** A glossy glass bauble with an icon — the site's replacement for emoji. */
export function IconOrb({ icon: Icon, tone = 'gold', size = 'md', className, float, delay = 0 }: OrbProps) {
  const t = TONES[tone];
  const s = SIZES[size];
  const body = (
    <span
      className={cn('relative inline-flex shrink-0 items-center justify-center rounded-full ring-1', s.box, t.ring, className)}
      style={{ background: t.sphere, boxShadow: `${t.glow}, inset -4px -6px 12px rgba(0,0,0,0.35)` }}
    >
      {/* specular highlight */}
      <span aria-hidden className="absolute left-[22%] top-[14%] h-[22%] w-[30%] rotate-[-25deg] rounded-full bg-white/60 blur-[2px]" />
      <Icon className={cn('relative', s.icon, t.icon)} strokeWidth={2} aria-hidden />
    </span>
  );
  if (!float) return body;
  return (
    <motion.span
      className="inline-flex"
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay }}
    >
      {body}
    </motion.span>
  );
}

/** A bauble hanging from a thread, swaying slightly — for decorative headers. */
export function HangingBauble({
  icon,
  tone = 'gold',
  size = 'md',
  thread = 40,
  delay = 0,
  className,
}: OrbProps & { thread?: number }) {
  return (
    <motion.span
      className={cn('inline-flex origin-top flex-col items-center', className)}
      animate={{ rotate: [-4, 4, -4] }}
      transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay }}
    >
      <span aria-hidden className="w-px bg-gradient-to-b from-transparent via-gold-300/60 to-gold-300" style={{ height: thread }} />
      {/* metal cap */}
      <span aria-hidden className="-mb-1 h-2 w-3 rounded-t-sm bg-gradient-to-b from-gold-200 to-gold-600 shadow" />
      <IconOrb icon={icon} tone={tone} size={size} />
    </motion.span>
  );
}

export type TileState = 'correct' | 'hint' | 'miss';

const TILE: Record<TileState, { bg: string; icon: LucideIcon }> = {
  correct: { bg: 'from-pine-400 to-pine-600 shadow-[0_0_18px_-2px_rgba(95,174,138,0.6)]', icon: Check },
  hint: { bg: 'from-gold-300 to-gold-600 shadow-[0_0_18px_-2px_rgba(229,196,130,0.6)]', icon: Lightbulb },
  miss: { bg: 'from-berry-400 to-berry-600 shadow-[0_0_18px_-2px_rgba(200,65,79,0.55)]', icon: X },
};

/** One square of the daily-challenge result grid (styled, not emoji). */
export function ResultTile({ state, size = 'md', className }: { state: TileState; size?: 'xs' | 'sm' | 'md' | 'lg'; className?: string }) {
  const { bg, icon: Icon } = TILE[state];
  const dims = { xs: 'size-4 rounded', sm: 'size-6 rounded-md', md: 'size-10 rounded-lg', lg: 'size-14 rounded-xl sm:size-16' }[size];
  const iconSize = { xs: 'size-2.5', sm: 'size-3.5', md: 'size-5', lg: 'size-7' }[size];
  return (
    <span className={cn('inline-flex items-center justify-center bg-gradient-to-br ring-1 ring-white/20', bg, dims, className)}>
      <Icon className={cn(iconSize, state === 'hint' ? 'text-night-950/80' : 'text-white')} strokeWidth={3} aria-hidden />
    </span>
  );
}

const MEDALS = [
  'radial-gradient(circle at 35% 30%, #fff6dc, #e5c482 45%, #9c7330)',
  'radial-gradient(circle at 35% 30%, #ffffff, #c9d1e3 45%, #7a849c)',
  'radial-gradient(circle at 35% 30%, #ffe1c8, #d08a54 45%, #7c4520)',
];

/** Rank badge: gold/silver/bronze discs for the top three, a plain number after. */
export function Medal({ rank }: { rank: number }) {
  if (rank > 3) return <span className="inline-flex size-6 items-center justify-center font-display text-base text-muted">{rank}</span>;
  return (
    <span
      className="inline-flex size-6 items-center justify-center rounded-full text-[11px] font-bold text-night-950 ring-1 ring-white/40"
      style={{ background: MEDALS[rank - 1], boxShadow: '0 0 12px -2px rgba(229,196,130,0.5)' }}
    >
      {rank}
    </span>
  );
}
