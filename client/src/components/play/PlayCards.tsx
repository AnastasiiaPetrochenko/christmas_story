import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CalendarHeart, Gift, Globe2, Lamp, Moon, Snowflake, Sparkles, Sun } from 'lucide-react';
import { useTrendingDishes } from '@/hooks/queries';
import { Img } from '@/components/ui/Img';
import { t } from '@/i18n';
import { cn } from '@/lib/format';
import { HangingBauble } from '@/components/ui/Ornaments';

/** Two hero-sized invitations to play: the guessing game and the quiz. */
export function PlayHeroCards({ className }: { className?: string }) {
  const { data: dishes = [] } = useTrendingDishes();
  const collage = dishes.slice(0, 4);
  return (
    <div className={cn('grid gap-5 md:grid-cols-2', className)}>
      <motion.div whileHover={{ y: -4 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}>
        <Link to="/play/guess" className="group relative block h-full overflow-hidden rounded-[2rem] border border-gold-400/25 bg-night-850 p-7 shadow-card sm:p-9">
          <div className="absolute -right-6 -top-6 grid w-56 rotate-6 grid-cols-2 gap-2 opacity-70 transition duration-700 group-hover:rotate-3 group-hover:opacity-100 sm:w-64">
            {collage.map((d) => (
              <Img key={d.id} src={d.imageUrl} alt="" wrapperClassName="aspect-square rounded-xl ring-1 ring-white/10" />
            ))}
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-night-850 via-night-850/90 to-night-850/20" />
          <div className="relative max-w-xs">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-gold-400/15 text-gold-300">
              <Globe2 className="size-6" />
            </span>
            <h3 className="mt-5 font-display text-3xl text-champagne">{t('play.guessTitle')}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink/75">{t('play.guessText')}</p>
            <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-gold-300 to-gold-500 px-5 py-2.5 text-sm font-medium text-night-950">
              {t('play.guessCta')} <ArrowRight className="size-4 transition group-hover:translate-x-1" />
            </span>
          </div>
        </Link>
      </motion.div>

      <motion.div whileHover={{ y: -4 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}>
        <Link to="/play/quiz" className="group relative block h-full overflow-hidden rounded-[2rem] border border-gold-400/25 bg-gradient-to-br from-pine-600/40 via-night-850 to-berry-600/30 p-7 shadow-card sm:p-9">
          <div aria-hidden className="absolute right-6 top-0 flex items-start gap-4 sm:right-10">
            <HangingBauble icon={Snowflake} tone="ice" size="sm" thread={34} />
            <HangingBauble icon={Sun} tone="gold" size="md" thread={64} delay={0.8} />
            <HangingBauble icon={Lamp} tone="red" size="sm" thread={20} delay={1.6} />
          </div>
          <div className="relative max-w-xs">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-berry-500/20 text-berry-400">
              <Sparkles className="size-6" />
            </span>
            <h3 className="mt-5 font-display text-3xl text-champagne">{t('play.quizTitle')}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink/75">{t('play.quizText')}</p>
            <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold-400/50 px-5 py-2.5 text-sm font-medium text-gold-200">
              {t('play.quizCta')} <ArrowRight className="size-4 transition group-hover:translate-x-1" />
            </span>
          </div>
        </Link>
      </motion.div>
    </div>
  );
}

/** Smaller cards for the other interactive features. */
export function PlayMoreCards() {
  const items = [
    { to: '/advent', icon: CalendarHeart, title: t('advent.homeEyebrow'), text: t('play.adventText'), tone: 'text-berry-400 bg-berry-500/15' },
    { to: '/santa', icon: Gift, title: t('santa.nav'), text: t('play.santaText'), tone: 'text-gold-300 bg-gold-400/15' },
    { to: '/journey', icon: Moon, title: t('play.journeyTitle'), text: t('play.journeyText'), tone: 'text-pine-400 bg-pine-500/20' },
  ];
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {items.map(({ to, icon: Icon, title, text, tone }) => (
        <Link key={to} to={to} className="group card flex flex-col p-6 transition hover:-translate-y-1 hover:border-gold-400/30">
          <span className={cn('flex size-11 items-center justify-center rounded-xl', tone)}>
            <Icon className="size-5" />
          </span>
          <h3 className="mt-4 font-display text-2xl text-champagne">{title}</h3>
          <p className="mt-1 flex-1 text-sm text-ink/70">{text}</p>
          <span className="mt-4 flex items-center gap-1.5 text-sm text-gold-300">
            {t('play.open')} <ArrowRight className="size-4 transition group-hover:translate-x-1" />
          </span>
        </Link>
      ))}
    </div>
  );
}
