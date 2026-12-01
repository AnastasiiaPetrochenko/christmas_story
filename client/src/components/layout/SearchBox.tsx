import { useEffect, useId, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Loader2, MessageCircle, Search, UtensilsCrossed } from 'lucide-react';
import { useSearch } from '@/hooks/queries';
import { useDebounce } from '@/hooks/useDebounce';
import { Flag } from '@/components/ui/Flag';
import { cn } from '@/lib/format';
import { t } from '@/i18n';
import { countryName } from '@/lib/format';

interface Item {
  key: string;
  href: string;
  label: string;
  sub: string;
  icon: React.ReactNode;
}

/** Floating search with grouped live results across countries, dishes, traditions and stories. */
export function SearchBox({ className, size = 'lg', autoFocus }: { className?: string; size?: 'md' | 'lg'; autoFocus?: boolean }) {
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const debounced = useDebounce(q.trim(), 220);
  const { data, isFetching } = useSearch(debounced);
  const navigate = useNavigate();
  const listId = useId();
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);

  const items: Item[] = data
    ? [
        ...data.countries.map((c) => ({
          key: `c-${c.id}`,
          href: `/countries/${c.slug}`,
          label: countryName(c),
          sub: c.hasProfile ? c.tagline ?? t('search.countryProfile') : t('search.communityStories'),
          icon: <Flag iso2={c.iso2} />,
        })),
        ...data.dishes.map((d) => ({
          key: `d-${d.id}`,
          href: d.recipe ? `/recipes/${d.recipe.id}` : `/countries/${d.country.slug}#food`,
          label: d.name,
          sub: t('search.dish', { country: countryName(d.country) }),
          icon: <UtensilsCrossed className="size-4 text-gold-300" />,
        })),
        ...data.traditions.map((tr) => ({
          key: `t-${tr.id}`,
          href: `/countries/${tr.country.slug}#tradition-${tr.slug}`,
          label: tr.title,
          sub: t('search.tradition', { country: countryName(tr.country) }),
          icon: <BookOpen className="size-4 text-pine-400" />,
        })),
        ...data.posts.map((p) => ({
          key: `p-${p.id}`,
          href: `/community/${p.id}`,
          label: p.title,
          sub: t('search.storyBy', { author: p.author.displayName, country: countryName(p.country) }),
          icon: <MessageCircle className="size-4 text-berry-400" />,
        })),
      ]
    : [];

  const go = (href: string) => {
    setOpen(false);
    setQ('');
    navigate(href);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, items.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (items[active]) go(items[active].href);
      else if (q.trim().length >= 2) go(`/search?q=${encodeURIComponent(q.trim())}`);
    } else if (e.key === 'Escape') setOpen(false);
  };

  const showPanel = open && debounced.length >= 2;

  return (
    <div ref={wrapRef} className={cn('relative w-full', className)}>
      <div
        className={cn(
          'glass flex items-center gap-3 rounded-full transition focus-within:border-gold-400/50 focus-within:shadow-glow',
          size === 'lg' ? 'h-14 px-6' : 'h-10 px-4',
        )}
      >
        <Search className={cn('shrink-0 text-gold-300', size === 'lg' ? 'size-5' : 'size-4')} />
        <input
          value={q}
          autoFocus={autoFocus}
          onChange={(e) => {
            setQ(e.target.value);
            setOpen(true);
            setActive(0);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          placeholder={t('search.placeholder')}
          aria-label={t('nav.search')}
          role="combobox"
          aria-expanded={showPanel}
          aria-controls={listId}
          className={cn('w-full bg-transparent text-ink placeholder:text-muted/70 focus:outline-none', size === 'lg' ? 'text-base' : 'text-sm')}
        />
        {isFetching && <Loader2 className="size-4 shrink-0 animate-spin text-muted" />}
      </div>

      <AnimatePresence>
        {showPanel && (
          <motion.ul
            id={listId}
            role="listbox"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            className="glass absolute inset-x-0 top-full z-[1200] mt-2 max-h-[60vh] overflow-y-auto rounded-2xl p-2 shadow-2xl"
          >
            {items.length === 0 && !isFetching && (
              <li className="px-4 py-6 text-center text-sm text-muted">{t('search.noMatches', { q: debounced })}</li>
            )}
            {items.map((it, i) => (
              <li key={it.key} role="option" aria-selected={i === active}>
                <button
                  onMouseEnter={() => setActive(i)}
                  onClick={() => go(it.href)}
                  className={cn(
                    'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition',
                    i === active ? 'bg-gold-400/10' : 'hover:bg-white/5',
                  )}
                >
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-night-950/50">{it.icon}</span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm text-ink">{it.label}</span>
                    <span className="block truncate text-xs text-muted">{it.sub}</span>
                  </span>
                </button>
              </li>
            ))}
            {items.length > 0 && (
              <li>
                <button
                  onClick={() => go(`/search?q=${encodeURIComponent(debounced)}`)}
                  className="mt-1 w-full rounded-xl px-3 py-2 text-center text-xs font-medium text-gold-300 hover:bg-white/5"
                >
                  {t('search.seeAll', { q: debounced })}
                </button>
              </li>
            )}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
