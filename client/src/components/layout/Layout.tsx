import { Suspense, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { Snowfall } from './Snowfall';
import { Aurora, Starfield } from './Atmosphere';
import { LiveActivity } from '@/components/activity/LiveActivity';
import { Toaster } from '@/components/ui/Toaster';
import { Spinner } from '@/components/ui/States';
import { useSantaRealtime } from '@/hooks/useSanta';
import { usePendingGameClaim } from '@/hooks/useGame';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      // Wait for content to render, then scroll to the anchor.
      const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 350);
      return () => clearTimeout(t);
    }
    window.scrollTo({ top: 0 });
  }, [pathname, hash]);
  return null;
}

export function Layout() {
  useSantaRealtime();
  usePendingGameClaim();
  return (
    <>
      <ScrollToTop />
      <Aurora />
      <Starfield />
      <Snowfall />
      <Navbar />
      <main className="relative z-10 min-h-[70vh]">
        <Suspense fallback={<Spinner className="pt-40" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <LiveActivity />
      <Toaster />
    </>
  );
}

/** Consistent page width + top offset for the fixed navbar. */
export function Page({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-7xl px-4 pb-10 pt-28 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  actions?: React.ReactNode;
}) {
  return (
    <header className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="max-w-3xl">
        {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
        <h1 className="font-display text-4xl font-medium text-champagne sm:text-5xl md:text-6xl">{title}</h1>
        {description && <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap gap-3">{actions}</div>}
    </header>
  );
}
