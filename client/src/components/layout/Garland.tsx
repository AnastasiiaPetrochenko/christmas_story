import { useMemo } from 'react';
import { cn } from '@/lib/format';

const COLORS = ['#f1dca8', '#e0606c', '#6cc39a', '#cfe0ff'];

/**
 * A string of twinkling Christmas lights hanging in gentle swags.
 * Pure SVG + CSS, so it scales to any width and costs almost nothing to render.
 */
export function Garland({ swags = 5, bulbsPerSwag = 7, className }: { swags?: number; bulbsPerSwag?: number; className?: string }) {
  const W = 1000;
  const H = 26;
  const sag = 14;

  const { path, bulbs } = useMemo(() => {
    const seg = W / swags;
    let d = `M 0 2`;
    const pts: { x: number; y: number; i: number }[] = [];
    for (let s = 0; s < swags; s++) {
      const x0 = s * seg;
      d += ` Q ${x0 + seg / 2} ${2 + sag * 2} ${x0 + seg} 2`;
      for (let b = 1; b <= bulbsPerSwag; b++) {
        const tt = b / (bulbsPerSwag + 1);
        // Point on the quadratic curve: y = 2 + 2*sag*t*(1-t)*2 → peak sag at t=0.5
        const y = 2 + 2 * (2 * sag) * tt * (1 - tt);
        pts.push({ x: x0 + seg * tt, y, i: s * bulbsPerSwag + b });
      }
    }
    return { path: d, bulbs: pts };
  }, [swags, bulbsPerSwag]);

  return (
    <div aria-hidden className={cn('pointer-events-none relative h-[26px] w-full', className)}>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
        <path d={path} fill="none" stroke="rgba(229,196,130,0.35)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </svg>
      {bulbs.map((b) => {
        const color = COLORS[b.i % COLORS.length];
        return (
          <span
            key={b.i}
            className="garland-bulb absolute"
            style={{
              left: `${(b.x / W) * 100}%`,
              top: `${(b.y / H) * 100}%`,
              background: `radial-gradient(circle at 40% 35%, #fff 0%, ${color} 45%, ${color}aa 100%)`,
              boxShadow: `0 0 8px 2px ${color}88`,
              animationDelay: `${(b.i * 0.37) % 3}s`,
            }}
          />
        );
      })}
    </div>
  );
}
