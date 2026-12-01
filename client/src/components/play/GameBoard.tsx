import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, Flame, Lightbulb, Sparkles, X } from 'lucide-react';
import { gameApi } from '@/api';
import { toast } from '@/stores/toast';
import { Img } from '@/components/ui/Img';
import { Flag } from '@/components/ui/Flag';
import { Button } from '@/components/ui/Button';
import { t } from '@/i18n';
import { cn, countryName } from '@/lib/format';
import type { GameAnswerResult, GameQuestion } from '@/types/api';

const BONUS_WINDOW_S = 13;

export interface RoundLog {
  imageUrl: string | null;
  correct: boolean;
  hinted: boolean;
  /** Present for rounds played in this browser session (absent for resumed ones). */
  result?: GameAnswerResult;
}

function ScoreBadge({ value }: { value: number }) {
  return (
    <motion.span key={value} initial={{ scale: 1.35, color: '#f8ecd0' }} animate={{ scale: 1, color: '#f3e9d9' }} className="font-display text-3xl tabular-nums">
      {value}
    </motion.span>
  );
}

/** Visual-only countdown showing how much speed bonus is left. */
function BonusTimer({ startedAt }: { startedAt: number }) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 100);
    return () => clearInterval(id);
  }, []);
  const left = Math.max(0, 1 - (now - startedAt) / 1000 / BONUS_WINDOW_S);
  return (
    <div className="h-1 w-full overflow-hidden rounded-full bg-white/5">
      <div className="h-full rounded-full bg-gradient-to-r from-berry-500 via-gold-400 to-pine-400 transition-[width] duration-100" style={{ width: `${left * 100}%` }} />
    </div>
  );
}

interface Props {
  sessionId: string;
  questions: GameQuestion[];
  /** Rounds already answered (when resuming a daily challenge). */
  initialLog?: RoundLog[];
  initialScore?: number;
  initialStreak?: number;
  label?: string;
  onFinished: (last: GameAnswerResult, log: RoundLog[]) => void;
}

/** One game played round by round: photo, options, optional hint, reveal. Shared by the classic game and the daily challenge. */
export function GameBoard({ sessionId, questions, initialLog = [], initialScore = 0, initialStreak = 0, label, onFinished }: Props) {
  const [index, setIndex] = useState(initialLog.length);
  const [phase, setPhase] = useState<'question' | 'revealed'>('question');
  const [picked, setPicked] = useState<string | null>(null);
  const [result, setResult] = useState<GameAnswerResult | null>(null);
  const [score, setScore] = useState(initialScore);
  const [streak, setStreak] = useState(initialStreak);
  const [clue, setClue] = useState<string | null>(null);
  const [startedAt, setStartedAt] = useState(Date.now());
  const [log, setLog] = useState<RoundLog[]>(initialLog);
  const busy = useRef(false);
  const question = questions[index];

  const choose = useCallback(
    async (slug: string) => {
      if (!question || phase !== 'question' || busy.current) return;
      busy.current = true;
      setPicked(slug);
      try {
        const r = await gameApi.answer(sessionId, question.index, slug);
        setResult(r);
        setScore(r.score);
        setStreak(r.streak);
        setLog((l) => [...l, { imageUrl: question.imageUrl, correct: r.correct, hinted: Boolean(clue), result: r }]);
        setPhase('revealed');
      } catch (e) {
        toast.error((e as Error).message);
        setPicked(null);
      } finally {
        busy.current = false;
      }
    },
    [question, phase, sessionId, clue],
  );

  const takeHint = useCallback(async () => {
    if (!question?.hasHint || clue || phase !== 'question') return;
    try {
      setClue((await gameApi.hint(sessionId, question.index)).clue);
    } catch (e) {
      toast.error((e as Error).message);
    }
  }, [question, clue, phase, sessionId]);

  const next = useCallback(() => {
    // Guard against double triggers (Enter on the focused button + the global key handler).
    if (phase !== 'revealed' || !result || busy.current) return;
    busy.current = true;
    setTimeout(() => (busy.current = false), 250);
    if (result.finished) {
      onFinished(result, log);
      return;
    }
    setIndex((i) => i + 1);
    setPicked(null);
    setResult(null);
    setClue(null);
    setStartedAt(Date.now());
    setPhase('question');
  }, [phase, result, log, onFinished]);

  // Keyboard: 1–4 answer, H hint, Enter next.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).tagName === 'INPUT') return;
      if (phase === 'question' && question) {
        const n = Number(e.key);
        if (n >= 1 && n <= question.options.length) choose(question.options[n - 1].slug);
        if (e.key.toLowerCase() === 'h' || e.key.toLowerCase() === 'р') takeHint();
      } else if (phase === 'revealed' && e.key === 'Enter' && (e.target as HTMLElement).tagName !== 'BUTTON') next();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, question, choose, takeHint, next]);

  if (!question) return null;
  const revealed = phase === 'revealed' && result;

  return (
    <div>
      {/* HUD */}
      <div className="mb-4 flex items-center justify-between gap-4">
        <p className="eyebrow">
          {label && <span className="mr-2 text-gold-200">{label} ·</span>}{label && ' '}
          {t('game.round', { n: index + 1, total: questions.length })}
        </p>
        <div className="flex items-center gap-5">
          <span className={cn('flex items-center gap-1.5 text-sm transition', streak >= 2 ? 'text-berry-400' : 'text-muted')}>
            <Flame className={cn('size-4', streak >= 2 && 'animate-pulse')} /> {streak}
          </span>
          <span className="flex items-baseline gap-2">
            <span className="text-xs uppercase tracking-wider text-muted">{t('game.score')}</span>
            <ScoreBadge value={score} />
          </span>
        </div>
      </div>
      <div className="mb-5 flex gap-1">
        {questions.map((_, i) => (
          <span
            key={i}
            className={cn(
              'h-1.5 flex-1 rounded-full transition',
              i < log.length ? (log[i].correct ? (log[i].hinted ? 'bg-gold-400' : 'bg-pine-400') : 'bg-berry-500') : i === index ? 'bg-gold-200/70' : 'bg-white/10',
            )}
          />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div key={index} initial={{ opacity: 0, scale: 1.04, filter: 'blur(8px)' }} animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }} exit={{ opacity: 0 }} transition={{ duration: 0.45 }}>
              <Img src={question.imageUrl} alt="" wrapperClassName="aspect-[4/3] rounded-3xl ring-1 ring-white/10" />
            </motion.div>
          </AnimatePresence>
          {revealed && result.reveal.credit && <p className="mt-1 text-right text-[10px] text-muted/70">{result.reveal.credit}</p>}
          <div className="mt-3">{phase === 'question' && <BonusTimer key={index} startedAt={startedAt} />}</div>
        </div>

        <div className="flex flex-col">
          <h1 className="font-display text-3xl leading-tight text-champagne">{question.kind === 'tradition' ? t('game.promptTradition') : t('game.promptDish')}</h1>

          <div className="mt-3 min-h-12">
            {clue ? (
              <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl bg-gold-400/10 px-4 py-2.5 text-sm ring-1 ring-gold-400/25">
                <span className="text-gold-300">{t('game.hintTitle')}:</span> <span className="font-display text-lg text-champagne">{clue}</span>
              </motion.p>
            ) : (
              question.hasHint &&
              phase === 'question' && (
                <button onClick={takeHint} className="flex items-center gap-2 rounded-full px-3 py-2 text-sm text-gold-300 ring-1 ring-gold-400/30 transition hover:bg-gold-400/10">
                  <Lightbulb className="size-4" /> {t('game.hint', { cost: 40 })}
                </button>
              )
            )}
          </div>

          <div className="mt-4 grid gap-3">
            {question.options.map((o, i) => {
              const isAnswer = revealed && o.slug === result.answer;
              const isWrongPick = revealed && picked === o.slug && !result.correct;
              return (
                <motion.button
                  key={o.slug}
                  whileHover={phase === 'question' ? { x: 4 } : undefined}
                  whileTap={phase === 'question' ? { scale: 0.98 } : undefined}
                  animate={isWrongPick ? { x: [0, -8, 8, -5, 5, 0] } : isAnswer ? { scale: [1, 1.04, 1] } : {}}
                  transition={{ duration: 0.4 }}
                  disabled={phase !== 'question'}
                  onClick={() => choose(o.slug)}
                  className={cn(
                    'flex items-center gap-3 rounded-2xl border px-4 py-3.5 text-left transition',
                    isAnswer
                      ? 'border-pine-400 bg-pine-500/25 text-white'
                      : isWrongPick
                        ? 'border-berry-400 bg-berry-500/20 text-white'
                        : picked === o.slug
                          ? 'border-gold-400 bg-gold-400/10'
                          : 'border-white/10 bg-night-850/80 hover:border-gold-400/40 hover:bg-night-800',
                    revealed && !isAnswer && !isWrongPick && 'opacity-50',
                  )}
                >
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-white/5 text-xs text-muted">{i + 1}</span>
                  <Flag iso2={o.iso2} className="h-5 w-7" />
                  <span className="flex-1 text-[15px]">{countryName(o)}</span>
                  {isAnswer && <Check className="size-5 text-pine-400" />}
                  {isWrongPick && <X className="size-5 text-berry-400" />}
                </motion.button>
              );
            })}
          </div>

          <AnimatePresence>
            {revealed && (
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mt-5 rounded-2xl bg-night-950/50 p-5 ring-1 ring-white/10">
                <p className={cn('font-display text-2xl', result.correct ? 'text-pine-400' : 'text-berry-400')}>
                  {result.correct ? t('game.correct') : t('game.wrong', { country: countryName(result.reveal.country) })}
                </p>
                {result.correct && (
                  <p className="mt-1 text-sm text-gold-200">
                    <Sparkles className="mr-1 inline size-4" />
                    {t('game.pointsBreakdown', { points: result.points })}
                    <span className="text-muted">
                      {result.bonus.speed > 0 && ` · ${t('game.speedBonus', { n: result.bonus.speed })}`}
                      {result.bonus.streak > 0 && ` · ${t('game.streakBonus', { n: result.bonus.streak })}`}
                      {result.bonus.hint < 0 && ` · ${t('game.hintPenalty', { n: result.bonus.hint })}`}
                    </span>
                  </p>
                )}
                <p className="mt-3 font-display text-xl text-champagne">
                  {result.reveal.title}
                  {result.reveal.localName && <span className="ml-2 text-base italic text-gold-300/80">{result.reveal.localName}</span>}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-ink/75">{result.reveal.text}</p>
                <div className="mt-4 flex items-center justify-between gap-3">
                  <a href={result.reveal.href} target="_blank" rel="noopener" className="text-sm text-gold-300 hover:underline">
                    {t('game.learnMore')} ↗
                  </a>
                  <Button onClick={next} icon={<ArrowRight className="size-4" />} autoFocus>
                    {result.finished ? t('game.finish') : t('game.next')}
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <p className="mt-auto hidden pt-5 text-xs text-muted/70 lg:block">{t('game.keys')}</p>
        </div>
      </div>
    </div>
  );
}
