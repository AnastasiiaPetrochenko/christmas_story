import type { ReactNode } from 'react';
import { cn } from '@/lib/format';

const tones = {
  gold: 'bg-gold-400/12 text-gold-200 ring-gold-400/30',
  red: 'bg-berry-500/15 text-berry-400 ring-berry-400/30',
  green: 'bg-pine-500/20 text-pine-400 ring-pine-400/30',
  slate: 'bg-white/5 text-ink/80 ring-white/10',
};

export function Badge({
  children,
  tone = 'slate',
  className,
  title,
}: {
  children: ReactNode;
  tone?: keyof typeof tones;
  className?: string;
  title?: string;
}) {
  return (
    <span
      title={title}
      className={cn('inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset', tones[tone], className)}
    >
      {children}
    </span>
  );
}
