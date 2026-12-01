import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Check, CheckCircle2, Flame, Globe2, Lightbulb, Play, RotateCcw, Share2, Trophy, X, Zap } from 'lucide-react';
import { gameApi } from '@/api';
import { rememberGuestGame } from '@/hooks/useGame';
import { useIsAuthenticated } from '@/stores/auth';
import { toast } from '@/stores/toast';
import { Page } from '@/components/layout/Layout';
import { Leaderboard } from '@/components/play/Leaderboard';
import { Confetti } from '@/components/play/Confetti';
import { GameBoard, type RoundLog } from '@/components/play/GameBoard';
import { DailyTeaser } from '@/components/play/DailyTeaser';
import { Img } from '@/components/ui/Img';
import { Flag } from '@/components/ui/Flag';
import { Button, ButtonLink } from '@/components/ui/Button';
import { ErrorState } from '@/components/ui/States';
import { t } from '@/i18n';
import { countryName } from '@/lib/format';
import type { GameAnswerResult, GameStart } from '@/types/api';
import { IconOrb } from '@/components/ui/Ornaments';

type Phase = 'intro' | 'loading' | 'playing' | 'finished' | 'error';

export async function shareText(text: string, url: string) {
  if (typeof navigator.share === 'function') {
    await navigator.share({ text, url }).catch(() => undefined);
    return;
  }
  await navigator.clipboard.writeText(`${text}\n${url}`);
  toast.success(t('game.copied'));
}

/** Recap of the photos played, linking to each tradition/dish. */
export function RoundRecap({ log }: { log: RoundLog[] }) {
  const played = log.filter((r) => r.result);
  if (!played.length) return null;
  return (
    <section>
      <h2 className="mb-4 font-display text-2xl text-champagne">{t('game.recap')}</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        {played.map(({ imageUrl, result: r }, i) => (
          <Link key={i} to={r!.reveal.href} className="group card flex items-center gap-3 overflow-hidden p-2 pr-4 transition hover:border-gold-400/30">
            <Img src={imageUrl} alt="" wrapperClassName="size-16 shrink-0 rounded-xl" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm text-champagne group-hover:text-gold-200">{r!.reveal.title}</p>
              <p className="flex items-center gap-1.5 text-xs text-muted">
                <Flag iso2={r!.reveal.country.iso2} className="h-3 w-[18px]" /> {countryName(r!.reveal.country)}
              </p>
            </div>
            {r!.correct ? <Check className="size-5 text-pine-400" /> : <X className="size-5 text-berry-400" />}
          </Link>
        ))}
      </div>
    </section>
  );
}

export default function GuessGamePage() {
  const authed = useIsAuthenticated();
  const qc = useQueryClient();
  const [phase, setPhase] = useState<Phase>('intro');
  const [game, setGame] = useState<GameStart | null>(null);
  const [last, setLast] = useState<GameAnswerResult | null>(null);
  const [log, setLog] = useState<RoundLog[]>([]);
  const [error, setError] = useState<unknown>(null);

  const start = async () => {
    setPhase('loading');
    try {
      const g = await gameApi.start();
      g.questions.forEach((q) => q.imageUrl && (new Image().src = q.imageUrl)); // warm the cache
      setGame(g);
      setPhase('playing');
    } catch (e) {
      setError(e);
      setPhase('error');
    }
  };

  const finish = (result: GameAnswerResult, rounds: RoundLog[]) => {
    setLast(result);
    setLog(rounds);
    setPhase('finished');
    if (!authed && game) rememberGuestGame(game.sessionId);
    qc.invalidateQueries({ queryKey: ['game', 'leaderboard'] });
  };

  if (phase === 'playing' && game) {
    return (
      <Page className="max-w-5xl">
        <GameBoard key={game.sessionId} sessionId={game.sessionId} questions={game.questions} onFinished={finish} />
        <div className="mt-8 text-center">
          <ButtonLink to="/play" variant="ghost" size="sm">
            ← {t('play.nav')}
          </ButtonLink>
        </div>
      </Page>
    );
  }

  if (phase === 'finished' && last?.summary) {
    const s = last.summary;
    const verdict = s.correctCount === s.rounds ? t('game.resultPerfect') : s.correctCount >= 7 ? t('game.resultGood') : t('game.resultOk');
    return (
      <Page>
        {s.correctCount >= 7 && <Confetti />}
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-6">
            <motion.section
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-[2rem] border border-gold-400/25 bg-gradient-to-br from-night-800 via-night-850 to-pine-600/25 p-8 text-center sm:p-12"
            >
              <p className="eyebrow">{t('game.resultTitle')}</p>
              <motion.p initial={{ scale: 0.6 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200 }} className="gold-text mt-3 font-display text-8xl">
                {s.score}
              </motion.p>
              <p className="mt-3 text-xl text-champagne">{verdict}</p>
              <div className="mt-6 flex flex-wrap justify-center gap-3 text-sm">
                <span className="glass rounded-full px-4 py-2">{t('game.resultCorrect', { n: s.correctCount, total: s.rounds })}</span>
                <span className="glass flex items-center gap-2 rounded-full px-4 py-2"><Flame className="size-4 text-berry-400" /> {t('game.resultStreak', { n: s.bestStreak })}</span>
                {s.percentile >= 20 && <span className="glass flex items-center gap-2 rounded-full px-4 py-2"><Trophy className="size-4 text-gold-300" /> {t('game.resultPercentile', { n: s.percentile })}</span>}
              </div>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button size="lg" onClick={start} icon={<RotateCcw className="size-5" />}>
                  {t('game.playAgain')}
                </Button>
                <Button size="lg" variant="secondary" onClick={() => shareText(t('game.shareText', { score: s.score }), `${window.location.origin}/play/guess`)} icon={<Share2 className="size-5" />}>
                  {t('game.share')}
                </Button>
              </div>
              {!authed && (
                <Link to="/login" state={{ from: '/play/guess' }} className="mt-5 inline-flex items-center gap-2 text-sm text-gold-300 hover:underline">
                  <Trophy className="size-4" /> {t('game.saveScore')}
                </Link>
              )}
            </motion.section>
            <DailyTeaser />
            <RoundRecap log={log} />
          </div>
          <Leaderboard />
        </div>
      </Page>
    );
  }

  // Intro (also shows loading / error)
  return (
    <Page>
      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          <section className="relative overflow-hidden rounded-[2rem] border border-gold-400/20 bg-gradient-to-br from-night-800 via-night-850 to-berry-600/25 p-8 sm:p-12">
            <Globe2 aria-hidden className="absolute -right-10 -top-10 size-64 text-gold-300/10" strokeWidth={0.6} />
            <p className="eyebrow">{t('play.eyebrow')}</p>
            <h1 className="mt-3 font-display text-4xl text-champagne sm:text-6xl">{t('game.title')}</h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink/80">{t('game.intro')}</p>
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {(
                [
                  [CheckCircle2, 'green', t('game.rule1')],
                  [Zap, 'gold', t('game.rule2')],
                  [Flame, 'red', t('game.rule3')],
                  [Lightbulb, 'ice', t('game.rule4')],
                ] as const
              ).map(([icon, tone, text]) => (
                <li key={text} className="flex items-center gap-3 rounded-xl bg-night-950/40 px-4 py-3 text-sm text-ink/85">
                  <IconOrb icon={icon} tone={tone} size="xs" /> {text}
                </li>
              ))}
            </ul>
            {phase === 'error' && <ErrorState className="mt-6" error={error} />}
            <Button size="lg" className="mt-8" onClick={start} loading={phase === 'loading'} icon={<Play className="size-5" />}>
              {phase === 'loading' ? t('game.loading') : t('game.start')}
            </Button>
          </section>
          <DailyTeaser />
        </div>
        <Leaderboard />
      </div>
    </Page>
  );
}
