import { Compass } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { t } from '@/i18n';

export default function NotFoundPage() {
  return (
    <div className="flex min-h-[75vh] flex-col items-center justify-center px-4 pt-24 text-center">
      <p className="font-display text-[8rem] leading-none text-gold-400/30">404</p>
      <h1 className="font-display text-4xl text-champagne">{t('notFound.title')}</h1>
      <p className="mt-3 max-w-md text-muted">{t('notFound.text')}</p>
      <div className="mt-8 flex gap-3">
        <ButtonLink to="/" icon={<Compass className="size-4" />}>
          {t('notFound.back')}
        </ButtonLink>
        <ButtonLink to="/countries" variant="secondary">
          {t('notFound.browse')}
        </ButtonLink>
      </div>
    </div>
  );
}
