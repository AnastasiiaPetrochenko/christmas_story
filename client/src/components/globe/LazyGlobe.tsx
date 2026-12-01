import { Suspense, lazy, useMemo, type ReactNode } from 'react';
import type { ChristmasGlobeProps } from './ChristmasGlobe';

// three.js is large — load the globe only when a page actually shows it.
const ChristmasGlobe = lazy(() => import('./ChristmasGlobe'));

/** Whether this browser can render WebGL. */
export function supportsWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(window.WebGLRenderingContext && (canvas.getContext('webgl2') || canvas.getContext('webgl')));
  } catch {
    return false;
  }
}

/** Glowing placeholder sphere shown while the 3D globe loads. */
function GlobePlaceholder({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div className="aspect-square w-[70%] max-w-[560px] animate-pulse rounded-full bg-[radial-gradient(circle_at_35%_30%,#22325f,#0a1430_60%,#050a18)] shadow-[0_0_120px_20px_rgba(159,183,255,0.15)]" />
    </div>
  );
}

/** 3D globe with graceful fallbacks: placeholder while loading, `fallback` (e.g. the flat map) without WebGL. */
export function LazyGlobe({ fallback, ...props }: ChristmasGlobeProps & { fallback?: ReactNode }) {
  const webgl = useMemo(supportsWebGL, []);
  if (!webgl) return <>{fallback ?? null}</>;
  return (
    <Suspense fallback={<GlobePlaceholder className={props.className} />}>
      <ChristmasGlobe {...props} />
    </Suspense>
  );
}
