import { ResultTile } from '@/components/ui/Ornaments';
import { t } from '@/i18n';
import { cn } from '@/lib/format';

/** Legend for the daily result tiles: correct · with a hint · missed. */
export function TileLegend({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted', className)}>
      <span className="inline-flex items-center gap-1.5"><ResultTile state="correct" size="xs" /> {t('daily.legendCorrect')}</span>
      <span className="inline-flex items-center gap-1.5"><ResultTile state="hint" size="xs" /> {t('daily.legendHint')}</span>
      <span className="inline-flex items-center gap-1.5"><ResultTile state="miss" size="xs" /> {t('daily.legendMiss')}</span>
    </span>
  );
}
