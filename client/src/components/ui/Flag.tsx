import { useState } from 'react';
import { cn, flagEmoji } from '@/lib/format';

/** Country flag image (flagcdn) with emoji fallback — emoji flags don't render on Windows. */
export function Flag({ iso2, className, title }: { iso2: string; className?: string; title?: string }) {
  const [failed, setFailed] = useState(false);
  const code = iso2.toLowerCase();
  if (failed) return <span className={cn('leading-none', className)}>{flagEmoji(iso2)}</span>;
  return (
    <img
      src={`https://flagcdn.com/w80/${code}.png`}
      srcSet={`https://flagcdn.com/w160/${code}.png 2x`}
      alt={title ? `Flag of ${title}` : ''}
      title={title}
      loading="lazy"
      onError={() => setFailed(true)}
      className={cn('inline-block h-4 w-6 rounded-[3px] object-cover shadow-[0_0_0_1px_rgba(255,255,255,0.12)]', className)}
    />
  );
}
