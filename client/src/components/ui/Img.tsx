import { useCallback, useState, type ImgHTMLAttributes } from 'react';
import { ImageOff } from 'lucide-react';
import { cn } from '@/lib/format';

interface Props extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src?: string | null;
  /** Classes for the wrapper (size/rounding). */
  wrapperClassName?: string;
  credit?: string | null;
}

/** Lazy image with a fade-in and an elegant fallback when the photo is missing or fails. */
export function Img({ src, alt = '', className, wrapperClassName, credit, ...rest }: Props) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const showFallback = !src || failed;
  // Callers may position the wrapper absolutely (e.g. full-bleed card backgrounds).
  const isAbsolute = (wrapperClassName ?? '').split(' ').includes('absolute');
  // Cached images may finish loading before React attaches onLoad.
  const ref = useCallback((el: HTMLImageElement | null) => {
    if (el?.complete && el.naturalWidth > 0) setLoaded(true);
  }, []);

  return (
    <div className={cn('overflow-hidden bg-night-800', isAbsolute ? '' : 'relative', wrapperClassName)}>
      {showFallback ? (
        <div
          role="img"
          aria-label={alt}
          className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_30%_20%,rgba(229,196,130,0.18),transparent_55%),linear-gradient(135deg,#16234a,#0a1228)]"
        >
          <ImageOff className="size-6 text-gold-400/40" aria-hidden />
        </div>
      ) : (
        <img
          ref={ref}
          src={src ?? undefined}
          alt={alt}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={cn(
            'h-full w-full object-cover transition-[opacity,transform] duration-700',
            loaded ? 'opacity-100' : 'opacity-0',
            className,
          )}
          {...rest}
        />
      )}
      {!showFallback && !loaded && <div className="skeleton absolute inset-0 rounded-none" />}
      {credit && !showFallback && (
        <span className="pointer-events-none absolute bottom-1.5 right-2 max-w-[80%] truncate text-[10px] text-white/55 drop-shadow">
          {credit}
        </span>
      )}
    </div>
  );
}
