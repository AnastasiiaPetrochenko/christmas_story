import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

/** Slowly drifting northern-lights glow behind the whole site. */
export function Aurora() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-0 overflow-hidden">
      <div className="aurora-blob left-[-10%] top-[-20%] h-[60vh] w-[60vw] bg-[radial-gradient(closest-side,rgba(95,174,138,0.28),transparent)]" style={{ animationDuration: '26s' }} />
      <div className="aurora-blob right-[-15%] top-[-10%] h-[55vh] w-[55vw] bg-[radial-gradient(closest-side,rgba(110,130,255,0.22),transparent)]" style={{ animationDuration: '32s', animationDelay: '-8s' }} />
      <div className="aurora-blob left-[25%] top-[30%] h-[50vh] w-[45vw] bg-[radial-gradient(closest-side,rgba(200,65,79,0.12),transparent)]" style={{ animationDuration: '38s', animationDelay: '-15s' }} />
    </div>
  );
}

/** Three layers of stars drawn once on canvas, drifting at different speeds as you scroll (parallax). */
export function Starfield() {
  const refs = [useRef<HTMLCanvasElement>(null), useRef<HTMLCanvasElement>(null), useRef<HTMLCanvasElement>(null)];
  const { scrollY } = useScroll();
  const y0 = useTransform(scrollY, (v) => -v * 0.04);
  const y1 = useTransform(scrollY, (v) => -v * 0.09);
  const y2 = useTransform(scrollY, (v) => -v * 0.16);

  useEffect(() => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    refs.forEach((ref, layer) => {
      const c = ref.current;
      if (!c) return;
      const w = window.innerWidth;
      const h = window.innerHeight * 1.6;
      c.width = w * dpr;
      c.height = h * dpr;
      c.style.width = `${w}px`;
      c.style.height = `${h}px`;
      const ctx = c.getContext('2d')!;
      ctx.scale(dpr, dpr);
      const count = [140, 70, 28][layer];
      for (let i = 0; i < count; i++) {
        const r = [0.5, 0.9, 1.4][layer] * (0.6 + Math.random() * 0.6);
        ctx.beginPath();
        ctx.arc(Math.random() * w, Math.random() * h, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${Math.random() > 0.85 ? '248,236,208' : '220,228,255'},${0.25 + Math.random() * 0.5})`;
        ctx.fill();
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-0 overflow-hidden">
      {[y0, y1, y2].map((y, i) => (
        <motion.canvas key={i} ref={refs[i]} style={{ y }} className={i === 2 ? 'absolute left-0 top-0 animate-twinkle' : 'absolute left-0 top-0'} />
      ))}
    </div>
  );
}
