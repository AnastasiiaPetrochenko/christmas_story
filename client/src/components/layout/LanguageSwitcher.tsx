import { useTranslation } from 'react-i18next';
import { Languages } from 'lucide-react';
import { LANGUAGES, setLanguage, type Language } from '@/i18n';
import { cn } from '@/lib/format';

/** Compact EN / УК toggle. */
export function LanguageSwitcher({ className }: { className?: string }) {
  const { i18n, t } = useTranslation();
  return (
    <div role="group" aria-label={t('nav.language')} className={cn('flex items-center gap-0.5 rounded-full bg-white/5 p-0.5 ring-1 ring-white/10', className)}>
      <Languages className="ml-1.5 mr-0.5 size-3.5 text-gold-300" aria-hidden />
      {LANGUAGES.map((l) => (
        <button
          key={l.code}
          onClick={() => setLanguage(l.code as Language)}
          aria-pressed={i18n.language === l.code}
          title={l.label}
          className={cn(
            'rounded-full px-2 py-1 text-[11px] font-semibold tracking-wide transition',
            i18n.language === l.code ? 'bg-gold-400 text-night-950' : 'text-ink/70 hover:text-gold-200',
          )}
        >
          {l.short}
        </button>
      ))}
    </div>
  );
}
