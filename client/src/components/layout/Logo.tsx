import { Link } from 'react-router-dom';
import { t } from '@/i18n';

export function LogoMark({ className = 'size-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <defs>
        <linearGradient id="lg-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f8ecd0" />
          <stop offset="1" stopColor="#d4a957" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="27" r="15" fill="none" stroke="url(#lg-gold)" strokeWidth="1.6" />
      <path d="M9 27h30M24 12c-5.5 4.5-5.5 25.5 0 30M24 12c5.5 4.5 5.5 25.5 0 30" fill="none" stroke="url(#lg-gold)" strokeWidth="1.2" opacity=".8" />
      <path className="logo-star" d="M24 2.5l1.9 3.9 4.3.6-3.1 3 .7 4.3L24 12.3l-3.8 2 .7-4.3-3.1-3 4.3-.6z" fill="#f8ecd0" />
    </svg>
  );
}

export function Logo() {
  return (
    <Link to="/" className="group flex items-center gap-2.5" aria-label={`${t('home.titleA')} ${t('home.titleB')}`}>
      <LogoMark className="size-9 transition-transform duration-500 group-hover:rotate-[18deg]" />
      <span className="leading-none">
        <span className="block font-display text-[1.35rem] font-semibold text-champagne">{t('home.titleA')}</span>
        <span className="block text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-gold-400">{t('home.titleB')}</span>
      </span>
    </Link>
  );
}
