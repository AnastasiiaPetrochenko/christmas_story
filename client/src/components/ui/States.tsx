import type { ReactNode } from 'react';
import { AlertTriangle, Loader2, Sparkles } from 'lucide-react';
import { Button } from './Button';
import { cn } from '@/lib/format';
import { t } from '@/i18n';

export function Spinner({ className, label = t('common.loading') }: { className?: string; label?: string }) {
  return (
    <div role="status" className={cn('flex items-center justify-center gap-3 py-16 text-muted', className)}>
      <Loader2 className="size-5 animate-spin text-gold-400" />
      <span className="text-sm">{label}…</span>
    </div>
  );
}

export function EmptyState({
  title,
  description,
  action,
  icon,
  className,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
  icon?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('card flex flex-col items-center px-6 py-14 text-center', className)}>
      <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-gold-400/10 text-gold-300 ring-1 ring-gold-400/20">
        {icon ?? <Sparkles className="size-6" />}
      </div>
      <h3 className="font-display text-2xl text-champagne">{title}</h3>
      {description && <p className="mt-2 max-w-md text-sm text-muted">{description}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

export function ErrorState({ error, onRetry, className }: { error: unknown; onRetry?: () => void; className?: string }) {
  const message = error instanceof Error ? error.message : t('common.somethingWrong');
  return (
    <div className={cn('card flex flex-col items-center px-6 py-12 text-center', className)}>
      <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-berry-500/15 text-berry-400 ring-1 ring-berry-400/30">
        <AlertTriangle className="size-5" />
      </div>
      <h3 className="font-display text-xl text-champagne">{t('common.loadFailed')}</h3>
      <p className="mt-2 max-w-md text-sm text-muted">{message}</p>
      {onRetry && (
        <Button variant="secondary" size="sm" className="mt-5" onClick={onRetry}>
          {t('common.tryAgain')}
        </Button>
      )}
    </div>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn('skeleton', className)} />;
}

export function CardGridSkeleton({ count = 6, className }: { count?: number; className?: string }) {
  return (
    <div className={cn('grid gap-6 sm:grid-cols-2 lg:grid-cols-3', className)}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="card overflow-hidden">
          <Skeleton className="aspect-[4/3] rounded-none" />
          <div className="space-y-3 p-5">
            <Skeleton className="h-5 w-2/3" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function LoadMore({
  hasMore,
  loading,
  onClick,
}: {
  hasMore: boolean | undefined;
  loading: boolean;
  onClick: () => void;
}) {
  if (!hasMore) return null;
  return (
    <div className="mt-10 flex justify-center">
      <Button variant="outline" loading={loading} onClick={onClick}>
        {t('common.loadMore')}
      </Button>
    </div>
  );
}
