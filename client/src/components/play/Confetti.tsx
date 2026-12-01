import { useMemo } from 'react';
import { motion } from 'framer-motion';

const COLORS = ['#e5c482', '#f8ecd0', '#c8414f', '#5fae8a', '#ffffff'];

/** Lightweight festive confetti burst (pure CSS transforms, no canvas). */
export function Confetti({ pieces = 70 }: { pieces?: number }) {
  const parts = useMemo(
    () =>
      Array.from({ length: pieces }, (_, i) => ({
        id: i,
        x: (Math.random() - 0.5) * 900,
        y: -(Math.random() * 500 + 200),
        r: Math.random() * 720 - 360,
        size: Math.random() * 8 + 5,
        color: COLORS[i % COLORS.length],
        delay: Math.random() * 0.25,
        round: Math.random() > 0.6,
      })),
    [pieces],
  );
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null;
  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 bottom-0 z-[1200] flex justify-center">
      {parts.map((p) => (
        <motion.span
          key={p.id}
          initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
          animate={{ x: p.x, y: [0, p.y, p.y + 900], rotate: p.r, opacity: [1, 1, 0] }}
          transition={{ duration: 2.6, delay: p.delay, ease: ['easeOut', 'easeIn'] }}
          style={{ width: p.size, height: p.round ? p.size : p.size * 0.45, background: p.color, borderRadius: p.round ? 999 : 2 }}
          className="absolute bottom-0"
        />
      ))}
    </div>
  );
}
