import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { PostImage } from '@/types/api';
import { Img } from '@/components/ui/Img';
import { cn } from '@/lib/format';
import { t } from '@/i18n';

/** Post photo gallery with thumbnails and a keyboard-navigable lightbox. */
export function Gallery({ images, title }: { images: PostImage[]; title: string }) {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const current = images[active];

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(false);
      if (e.key === 'ArrowRight') setActive((a) => (a + 1) % images.length);
      if (e.key === 'ArrowLeft') setActive((a) => (a - 1 + images.length) % images.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox, images.length]);

  if (!current) return null;

  return (
    <div>
      <button onClick={() => setLightbox(true)} className="block w-full overflow-hidden rounded-3xl ring-1 ring-white/5" aria-label={t('post.openPhoto')}>
        <AnimatePresence mode="wait">
          <motion.div key={current.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <Img src={current.url} alt={current.alt ?? title} credit={current.credit} wrapperClassName="aspect-[16/10]" />
          </motion.div>
        </AnimatePresence>
      </button>
      {images.length > 1 && (
        <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
          {images.map((img, i) => (
            <button
              key={img.id}
              onClick={() => setActive(i)}
              className={cn('shrink-0 overflow-hidden rounded-xl ring-2 transition', i === active ? 'ring-gold-400' : 'ring-transparent opacity-60 hover:opacity-100')}
              aria-label={t('post.photo', { n: i + 1 })}
            >
              <Img src={img.url} alt="" wrapperClassName="h-16 w-24" />
            </button>
          ))}
        </div>
      )}

      {createPortal(
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="fixed inset-0 z-[1100] flex items-center justify-center bg-night-950/95 p-4 backdrop-blur"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(false)}
            role="dialog"
            aria-modal="true"
          >
            <img src={current.url} alt={current.alt ?? title} className="max-h-[88vh] max-w-full rounded-2xl object-contain" onClick={(e) => e.stopPropagation()} />
            <button className="absolute right-5 top-5 rounded-full bg-white/10 p-2 text-white hover:bg-white/20" aria-label={t('common.close')}>
              <X className="size-5" />
            </button>
            {images.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setActive((a) => (a - 1 + images.length) % images.length);
                  }}
                  className="absolute left-4 rounded-full bg-white/10 p-3 text-white hover:bg-white/20"
                  aria-label={t('post.previous')}
                >
                  <ChevronLeft className="size-5" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setActive((a) => (a + 1) % images.length);
                  }}
                  className="absolute right-4 rounded-full bg-white/10 p-3 text-white hover:bg-white/20"
                  aria-label={t('post.next')}
                >
                  <ChevronRight className="size-5" />
                </button>
              </>
            )}
            {current.credit && <p className="absolute bottom-4 text-xs text-white/50">{current.credit}</p>}
          </motion.div>
        )}
      </AnimatePresence>,
        document.body,
      )}
    </div>
  );
}
