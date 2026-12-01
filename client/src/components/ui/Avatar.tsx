import { cn } from '@/lib/format';

const palette = ['from-berry-500 to-berry-600', 'from-pine-400 to-pine-600', 'from-gold-400 to-gold-600', 'from-night-500 to-night-700'];

export function Avatar({
  user,
  size = 36,
  className,
}: {
  user: { displayName: string; username: string; avatarUrl: string | null };
  size?: number;
  className?: string;
}) {
  const initials = user.displayName
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  const tone = palette[user.username.split('').reduce((a, c) => a + c.charCodeAt(0), 0) % palette.length];

  return user.avatarUrl ? (
    <img
      src={user.avatarUrl}
      alt={user.displayName}
      style={{ width: size, height: size }}
      className={cn('shrink-0 rounded-full object-cover ring-1 ring-gold-400/30', className)}
    />
  ) : (
    <span
      aria-label={user.displayName}
      style={{ width: size, height: size, fontSize: size * 0.38 }}
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br font-semibold text-white ring-1 ring-gold-400/30',
        tone,
        className,
      )}
    >
      {initials || '?'}
    </span>
  );
}
