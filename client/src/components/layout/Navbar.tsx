import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown, Dices, Gift, LogOut, Menu, PenLine, Search, Settings, User, X } from 'lucide-react';
import { Logo } from './Logo';
import { Garland } from './Garland';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Avatar } from '@/components/ui/Avatar';
import { ButtonLink } from '@/components/ui/Button';
import { useAuthStore } from '@/stores/auth';
import { useRandomCountry } from '@/hooks/useRandomCountry';
import { useDailyToday } from '@/hooks/useDaily';
import { t } from '@/i18n';
import { cn } from '@/lib/format';

const links = () => [
  { to: '/explore', label: t('nav.explore') },
  { to: '/countries', label: t('nav.countries') },
  { to: '/recipes', label: t('nav.recipes') },
  { to: '/community', label: t('nav.community') },
  { to: '/play', label: t('play.nav') },
  { to: '/advent', label: t('advent.nav') },
];

/** "Daily #N" chip — pulses until today's challenge is played. */
function DailyChip() {
  const { data } = useDailyToday();
  if (!data) return null;
  const done = data.attempt?.finished;
  return (
    <Link
      to="/play/daily"
      title={t('daily.nav')}
      className={cn(
        'hidden items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium transition xl:flex',
        done ? 'bg-pine-500/15 text-pine-400 ring-1 ring-pine-400/30 hover:bg-pine-500/25' : 'bg-gold-400/15 text-gold-200 ring-1 ring-gold-400/40 hover:bg-gold-400/25',
      )}
    >
      {done ? (
        <Check className="size-3.5" />
      ) : (
        <span className="relative flex size-2">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-berry-400 opacity-75" />
          <span className="relative inline-flex size-2 rounded-full bg-berry-400" />
        </span>
      )}
      {t('daily.teaserTitle', { n: data.number })}
    </Link>
  );
}

function UserMenu() {
  const user = useAuthStore((s) => s.user)!;
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen((o) => !o)} className="flex items-center gap-1.5 rounded-full p-0.5 pr-2 transition hover:bg-white/5" aria-haspopup="menu" aria-expanded={open}>
        <Avatar user={user} size={32} />
        <ChevronDown className={cn('size-4 text-muted transition', open && 'rotate-180')} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.14 }}
            className="glass absolute right-0 mt-3 w-56 rounded-2xl p-2 shadow-2xl"
          >
            <div className="border-b border-white/5 px-3 pb-3 pt-2">
              <p className="truncate text-sm font-medium text-ink">{user.displayName}</p>
              <p className="truncate text-xs text-muted">@{user.username}</p>
            </div>
            {[
              { to: `/u/${user.username}`, label: t('nav.myProfile'), icon: User },
              { to: '/settings/profile', label: t('nav.editProfile'), icon: Settings },
              { to: '/community/new', label: t('nav.shareStory'), icon: PenLine },
              { to: '/santa', label: t('santa.nav'), icon: Gift },
            ].map(({ to, label, icon: Icon }) => (
              <Link key={to} to={to} role="menuitem" onClick={() => setOpen(false)} className="mt-1 flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-ink/90 hover:bg-white/5 hover:text-gold-200">
                <Icon className="size-4" /> {label}
              </Link>
            ))}
            <button
              role="menuitem"
              onClick={() => {
                logout();
                setOpen(false);
                navigate('/');
              }}
              className="mt-1 flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm text-ink/90 hover:bg-white/5 hover:text-berry-400"
            >
              <LogOut className="size-4" /> {t('nav.logout')}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Navbar() {
  const user = useAuthStore((s) => s.user);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const random = useRandomCountry();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-[900] px-3 pt-3 sm:px-5">
      <div className="mx-auto max-w-7xl">
        <nav
          className={cn(
            'relative flex h-14 items-center gap-4 rounded-full border px-3 pl-4 transition-all duration-500 sm:px-4 sm:pl-5',
            scrolled
              ? 'border-gold-400/20 bg-night-950/85 shadow-[0_18px_50px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl'
              : 'border-white/10 bg-night-900/40 backdrop-blur-md',
          )}
        >
          {/* soft gold sheen along the top edge */}
          <span aria-hidden className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-gold-300/60 to-transparent" />
          <Logo />

          <ul className="ml-2 hidden items-center gap-0.5 lg:flex">
            {links().map((l) => (
              <li key={l.to}>
                <NavLink to={l.to} className={({ isActive }) => cn('relative block rounded-full px-3.5 py-1.5 text-sm transition', isActive ? 'text-night-950' : 'text-ink/75 hover:text-gold-100')}>
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 -z-0 rounded-full bg-gradient-to-b from-gold-200 to-gold-400 shadow-[0_0_20px_-4px_rgba(229,196,130,0.8)]"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        />
                      )}
                      <span className={cn('relative', isActive && 'font-medium')}>{l.label}</span>
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="ml-auto flex items-center gap-1.5">
            <DailyChip />
            <LanguageSwitcher className="hidden sm:flex" />
            <Link to="/search" className="rounded-full p-2.5 text-ink/75 transition hover:bg-white/5 hover:text-gold-200" aria-label={t('nav.search')}>
              <Search className="size-[18px]" />
            </Link>
            {user ? (
              <>
                <ButtonLink to="/community/new" size="sm" icon={<PenLine className="size-4" />} className="hidden sm:inline-flex">
                  {t('nav.share')}
                </ButtonLink>
                <UserMenu />
              </>
            ) : (
              <div className="hidden items-center gap-1 sm:flex">
                <ButtonLink to="/login" variant="ghost" size="sm">
                  {t('nav.login')}
                </ButtonLink>
                <ButtonLink to="/register" size="sm">
                  {t('nav.join')}
                </ButtonLink>
              </div>
            )}
            <button className="rounded-full p-2 text-ink/80 hover:bg-white/5 lg:hidden" onClick={() => setMobileOpen((o) => !o)} aria-label={t('nav.menu')}>
              {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>

        {/* Christmas lights hanging under the bar */}
        <Garland className="-mt-[3px] px-8 opacity-90" />

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              className="glass mt-1 overflow-hidden rounded-3xl lg:hidden"
            >
              <ul className="space-y-1 p-3">
                {links().map((l) => (
                  <li key={l.to}>
                    <NavLink to={l.to} className={({ isActive }) => cn('block rounded-2xl px-4 py-3 font-display text-xl', isActive ? 'bg-gold-400/15 text-gold-200' : 'text-ink/85')}>
                      {l.label}
                    </NavLink>
                  </li>
                ))}
                <li>
                  <Link to="/play/daily" className="flex items-center gap-3 rounded-2xl px-4 py-3 text-ink/85 hover:bg-white/5">
                    <Check className="size-5 text-gold-300" /> {t('daily.nav')}
                  </Link>
                </li>
                <li>
                  <button onClick={random.go} className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-ink/85 hover:bg-white/5">
                    <Dices className="size-5 text-gold-300" /> {t('nav.random')}
                  </button>
                </li>
                <li className="flex justify-center pt-1 sm:hidden">
                  <LanguageSwitcher />
                </li>
                {!user && (
                  <li className="flex gap-3 px-2 pt-2">
                    <ButtonLink to="/login" variant="secondary" className="flex-1">
                      {t('nav.login')}
                    </ButtonLink>
                    <ButtonLink to="/register" className="flex-1">
                      {t('nav.join')}
                    </ButtonLink>
                  </li>
                )}
                {user && (
                  <li className="px-2 pt-2">
                    <ButtonLink to="/community/new" className="w-full" icon={<PenLine className="size-4" />}>
                      {t('nav.shareStory')}
                    </ButtonLink>
                  </li>
                )}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
