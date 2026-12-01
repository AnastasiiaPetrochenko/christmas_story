import { useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useMutation, useQuery } from '@tanstack/react-query';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ChefHat, Flame, Lamp, Luggage, RotateCcw, Share2, Snowflake, Sparkles, Sun, TreePine } from 'lucide-react';
import { quizApi } from '@/api';
import { toast } from '@/stores/toast';
import { Page } from '@/components/layout/Layout';
import { Confetti } from '@/components/play/Confetti';
import { Img } from '@/components/ui/Img';
import { Flag } from '@/components/ui/Flag';
import { Button, ButtonLink } from '@/components/ui/Button';
import { ErrorState, Spinner } from '@/components/ui/States';
import { t } from '@/i18n';
import { cn, countryName } from '@/lib/format';
import type { QuizCountryResult } from '@/types/api';
import { HangingBauble, IconOrb } from '@/components/ui/Ornaments';
import { quizIcon } from '@/components/play/quizIcons';

const TONES = ['gold', 'ice', 'red', 'green'] as const;

function ResultCard({ result, runnersUp, onRetake, shared }: { result: QuizCountryResult; runnersUp?: QuizCountryResult[]; onRetake?: () => void; shared?: boolean }) {
  const name = countryName(result);
  const share = async () => {
    const url = `${window.location.origin}/play/quiz/${result.slug}`;
    const text = t('quiz.shareText', { name });
    if (typeof navigator.share === 'function') await navigator.share({ text, url }).catch(() => undefined);
    else {
      await navigator.clipboard.writeText(`${text} ${url}`);
      toast.success(t('game.copied'));
    }
  };

  return (
    <motion.article initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="overflow-hidden rounded-[2rem] border border-gold-400/25 bg-night-850">
      <div className="relative">
        <motion.div initial={{ scale: 1.1 }} animate={{ scale: 1 }} transition={{ duration: 2 }}>
          <Img src={result.coverImageUrl} alt={result.coverImageAlt ?? name} wrapperClassName="h-72 sm:h-96" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-night-850 via-night-850/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
          <p className="eyebrow">{shared ? t('quiz.sharedEyebrow') : t('quiz.resultEyebrow')}</p>
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-2 flex items-center gap-4 font-display text-5xl text-champagne sm:text-7xl"
          >
            <Flag iso2={result.iso2} className="h-8 w-12 sm:h-10 sm:w-14" /> {name}
          </motion.h1>
          {result.tagline && <p className="mt-2 font-display text-xl italic text-ink/85">{result.tagline}</p>}
        </div>
      </div>
      <div className="space-y-8 p-6 sm:p-10">
        <p className="text-lg leading-relaxed text-ink/90">
          <Sparkles className="mr-2 inline size-5 text-gold-300" />
          {result.why}
        </p>

        {result.dish && (
          <Link
            to={result.dish.recipe ? `/recipes/${result.dish.recipe.id}` : `/countries/${result.slug}#food`}
            className="group flex items-center gap-4 rounded-2xl bg-night-950/40 p-3 ring-1 ring-white/5 transition hover:ring-gold-400/30"
          >
            <Img src={result.dish.imageUrl} alt="" wrapperClassName="size-20 shrink-0 rounded-xl" />
            <div>
              <p className="eyebrow flex items-center gap-1.5">
                <ChefHat className="size-3.5" /> {t('quiz.tasteIt')}
              </p>
              <p className="mt-1 font-display text-2xl text-champagne group-hover:text-gold-200">{result.dish.name}</p>
            </div>
          </Link>
        )}

        {runnersUp && runnersUp.length > 0 && (
          <div>
            <p className="mb-3 text-sm text-muted">{t('quiz.alsoLike')}</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {runnersUp.map((r) => (
                <Link key={r.slug} to={`/countries/${r.slug}`} className="rounded-2xl bg-night-950/40 p-4 ring-1 ring-white/5 transition hover:ring-gold-400/30">
                  <p className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2 text-champagne">
                      <Flag iso2={r.iso2} /> {countryName(r)}
                    </span>
                    <span className="text-xs text-gold-300">{t('quiz.match', { n: r.match })}</span>
                  </p>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/5">
                    <motion.div className="h-full rounded-full bg-gold-400" initial={{ width: 0 }} animate={{ width: `${r.match}%` }} transition={{ duration: 0.9, delay: 0.6 }} />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-wrap gap-3">
          <ButtonLink to={`/countries/${result.slug}`} icon={<ArrowRight className="size-4" />}>
            {t('quiz.explore', { name })}
          </ButtonLink>
          {shared ? (
            <ButtonLink to="/play/quiz" variant="secondary">
              {t('quiz.takeIt')}
            </ButtonLink>
          ) : (
            <>
              <Button variant="secondary" onClick={share} icon={<Share2 className="size-4" />}>
                {t('quiz.share')}
              </Button>
              <Button variant="ghost" onClick={onRetake} icon={<RotateCcw className="size-4" />}>
                {t('quiz.retake')}
              </Button>
            </>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function QuizPage() {
  const { data, isLoading, isError, error, refetch } = useQuery({ queryKey: ['quiz'], queryFn: quizApi.questions, staleTime: Infinity });
  const [step, setStep] = useState(-1); // -1 = intro
  const [answers, setAnswers] = useState<string[]>([]);
  const stepRef = useRef(step);
  stepRef.current = step;
  const submit = useMutation({
    mutationFn: async (a: string[]) => {
      const [r] = await Promise.all([quizApi.result(a), new Promise((res) => setTimeout(res, 1200))]);
      return r;
    },
    onError: (e) => toast.error(e.message),
  });

  if (isLoading) return <Spinner className="pt-40" />;
  if (isError || !data)
    return (
      <Page>
        <ErrorState error={error} onRetry={() => refetch()} />
      </Page>
    );

  const questions = data.questions;
  const retake = () => {
    setAnswers([]);
    setStep(-1);
    submit.reset();
  };

  if (submit.data) {
    return (
      <Page className="max-w-4xl">
        <Confetti pieces={50} />
        <ResultCard result={submit.data.result} runnersUp={submit.data.runnersUp} onRetake={retake} />
      </Page>
    );
  }

  if (submit.isPending) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-6 pt-24 text-center">
        <motion.span animate={{ rotate: [0, -10, 10, 0], y: [0, -10, 0] }} transition={{ duration: 1.1, repeat: Infinity }}>
          <IconOrb icon={Luggage} tone="gold" size="xl" />
        </motion.span>
        <p className="font-display text-3xl text-champagne">{t('quiz.calculating')}</p>
      </div>
    );
  }

  if (step < 0) {
    return (
      <Page className="max-w-3xl">
        <motion.section initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="rounded-[2rem] border border-gold-400/20 bg-gradient-to-br from-pine-600/25 via-night-850 to-berry-600/20 p-8 text-center sm:p-14">
          <div className="-mt-8 flex items-start justify-center gap-5 sm:-mt-14">
            <HangingBauble icon={Snowflake} tone="ice" size="sm" thread={30} />
            <HangingBauble icon={TreePine} tone="green" size="md" thread={58} delay={0.6} />
            <HangingBauble icon={Sun} tone="gold" size="lg" thread={40} delay={1.2} />
            <HangingBauble icon={Lamp} tone="red" size="md" thread={66} delay={1.8} />
            <HangingBauble icon={Flame} tone="gold" size="sm" thread={36} delay={2.4} />
          </div>
          <h1 className="mt-6 font-display text-4xl text-champagne sm:text-6xl">{t('quiz.title')}</h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-ink/80">{t('quiz.intro')}</p>
          <Button size="lg" className="mt-8" onClick={() => setStep(0)} icon={<Sparkles className="size-5" />}>
            {t('quiz.start')}
          </Button>
        </motion.section>
      </Page>
    );
  }

  const q = questions[step];
  const choose = (questionIndex: number, id: string) => {
    // Ignore clicks on the previous question while it animates out.
    if (questionIndex !== stepRef.current || submit.isPending) return;
    const next = [...answers.slice(0, step), id];
    setAnswers(next);
    if (step === questions.length - 1) submit.mutate(next);
    else setStep(step + 1);
  };

  return (
    <Page className="max-w-3xl">
      <div className="mb-6 flex items-center justify-between">
        <button onClick={() => (step === 0 ? setStep(-1) : setStep(step - 1))} className="flex items-center gap-1.5 text-sm text-muted hover:text-gold-200">
          <ArrowLeft className="size-4" /> {t('quiz.back')}
        </button>
        <p className="eyebrow">{t('quiz.question', { n: step + 1, total: questions.length })}</p>
      </div>
      <div className="mb-8 h-1.5 overflow-hidden rounded-full bg-white/5">
        <motion.div className="h-full rounded-full bg-gradient-to-r from-gold-500 to-gold-200" animate={{ width: `${(step / questions.length) * 100}%` }} />
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={q.id} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.3 }}>
          <h1 className="text-center font-display text-4xl text-champagne sm:text-5xl">{q.text}</h1>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {q.answers.map((a, i) => (
              <motion.button
                key={a.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => choose(step, a.id)}
                className={cn(
                  'group flex items-center gap-4 rounded-3xl border bg-night-850/80 p-5 text-left transition hover:border-gold-400/50 hover:shadow-glow',
                  answers[step] === a.id ? 'border-gold-400' : 'border-white/10',
                )}
              >
                <span className="shrink-0 transition group-hover:scale-110"><IconOrb icon={quizIcon(a.icon)} tone={TONES[i % TONES.length]} size="md" /></span>
                <span className="text-base text-ink/90">{a.text}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </Page>
  );
}

/** Shareable result: /play/quiz/:slug */
export function QuizSharedResultPage() {
  const { slug = '' } = useParams();
  const { data, isLoading, isError, error } = useQuery({ queryKey: ['quiz', 'result', slug], queryFn: () => quizApi.shared(slug) });
  if (isLoading) return <Spinner className="pt-40" />;
  if (isError || !data)
    return (
      <Page>
        <ErrorState error={error} />
      </Page>
    );
  return (
    <Page className="max-w-4xl">
      <ResultCard result={data.result} shared />
    </Page>
  );
}
