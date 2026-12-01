import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { t } from '@/i18n';

const columns = () => [
  {
    title: t('footer.discover'),
    links: [
      { to: '/explore', label: t('footer.interactiveMap') },
      { to: '/countries', label: t('footer.allCountries') },
      { to: '/journey', label: t('footer.journey') },
      { to: '/advent', label: t('advent.homeEyebrow') },
      { to: '/play/daily', label: t('daily.nav') },
      { to: '/play/guess', label: t('play.guessTitle') },
      { to: '/play/quiz', label: t('play.quizTitle') },
      { to: '/search', label: t('footer.search') },
    ],
  },
  {
    title: t('footer.taste'),
    links: [
      { to: '/recipes', label: t('footer.recipeExplorer') },
      { to: '/recipes?source=community', label: t('footer.familyRecipes') },
      { to: '/community?category=food', label: t('footer.foodStories') },
    ],
  },
  {
    title: t('footer.community'),
    links: [
      { to: '/community', label: t('footer.feed') },
      { to: '/community/new', label: t('footer.share') },
      { to: '/santa', label: t('santa.nav') },
      { to: '/register', label: t('footer.createAccount') },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative z-10 mt-24 border-t border-gold-400/10 bg-night-950/70">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_repeat(3,1fr)] lg:px-8">
        <div>
          <Logo />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
            {t('footer.about')}
          </p>
        </div>
        {columns().map((col) => (
          <div key={col.title}>
            <h3 className="eyebrow mb-4">{col.title}</h3>
            <ul className="space-y-2.5">
              {col.links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm text-ink/75 transition hover:text-gold-200">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/5">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-muted/80 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} {t('footer.copyright')}</p>
          <p>
            {t('footer.credits')} ·{' '}
            <a href="/api/docs" className="hover:text-gold-200">
              {t('footer.apiDocs')}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
