import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronRight, Crown, Gift, Plus, Shuffle, Snowflake, Star, UserPlus, MessageCircleHeart, ListChecks } from 'lucide-react';
import { santaApi } from '@/api';
import { santaKeys, useSantaGroups } from '@/hooks/useSanta';
import { useIsAuthenticated } from '@/stores/auth';
import { toast } from '@/stores/toast';
import { Page } from '@/components/layout/Layout';
import { GroupForm } from '@/components/santa/GroupForm';
import { GroupMeta } from '@/components/santa/SantaPanels';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Button, ButtonLink } from '@/components/ui/Button';
import { EmptyState, ErrorState, Skeleton } from '@/components/ui/States';
import { t } from '@/i18n';
import { HangingBauble } from '@/components/ui/Ornaments';

const steps = () => [
  { icon: UserPlus, text: t('santa.how1') },
  { icon: ListChecks, text: t('santa.how2') },
  { icon: Shuffle, text: t('santa.how3') },
  { icon: MessageCircleHeart, text: t('santa.how4') },
];

export default function SantaHomePage() {
  const authed = useIsAuthenticated();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const groups = useSantaGroups();
  const [creating, setCreating] = useState(false);

  const create = useMutation({
    mutationFn: santaApi.create,
    onSuccess: (g) => {
      qc.setQueryData(santaKeys.group(g.id), g);
      qc.invalidateQueries({ queryKey: santaKeys.groups });
      toast.success(t('santa.created'));
      navigate(`/santa/${g.id}`);
    },
    onError: (e) => toast.error(e.message),
  });

  return (
    <Page>
      <header className="relative overflow-hidden rounded-[2rem] border border-gold-400/15 bg-gradient-to-br from-berry-600/30 via-night-850 to-night-850 px-6 py-10 sm:px-12 sm:py-14">
        <div aria-hidden className="absolute right-6 top-0 hidden items-start gap-4 sm:flex">
          <HangingBauble icon={Gift} tone="red" size="md" thread={44} />
          <HangingBauble icon={Star} tone="gold" size="lg" thread={80} delay={0.7} />
          <HangingBauble icon={Snowflake} tone="ice" size="sm" thread={30} delay={1.4} />
        </div>
        <p className="eyebrow">{t('santa.eyebrow')}</p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl text-champagne sm:text-6xl">{t('santa.title')}</h1>
        <p className="mt-4 max-w-2xl leading-relaxed text-ink/75">{t('santa.description')}</p>
        <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {steps().map(({ icon: Icon, text }, i) => (
            <li key={i} className="flex items-start gap-3 rounded-2xl bg-night-950/40 p-4 ring-1 ring-white/5">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-gold-400/15 text-gold-300">
                <Icon className="size-4" />
              </span>
              <span className="text-sm text-ink/85">
                <span className="mr-1 font-display text-gold-300">{i + 1}.</span>
                {text}
              </span>
            </li>
          ))}
        </ol>
      </header>

      {!authed ? (
        <EmptyState
          className="mt-10"
          icon={<Gift className="size-6" />}
          title={t('santa.loginTitle')}
          description={t('santa.loginText')}
          action={
            <div className="flex gap-3">
              <ButtonLink to="/login" state={{ from: '/santa' }}>
                {t('nav.login')}
              </ButtonLink>
              <ButtonLink to="/register" state={{ from: '/santa' }} variant="secondary">
                {t('nav.join')}
              </ButtonLink>
            </div>
          }
        />
      ) : (
        <section className="mt-12">
          <div className="mb-6 flex items-center justify-between gap-4">
            <h2 className="font-display text-3xl text-champagne">{t('santa.myGroups')}</h2>
            {!creating && (
              <Button icon={<Plus className="size-4" />} onClick={() => setCreating(true)}>
                {t('santa.create')}
              </Button>
            )}
          </div>

          <AnimatePresence>
            {creating && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                <div className="card mb-8 p-6 sm:p-8">
                  <h3 className="mb-6 font-display text-2xl text-champagne">{t('santa.createTitle')}</h3>
                  <GroupForm submitLabel={t('santa.createButton')} loading={create.isPending} onSubmit={(v) => create.mutate(v)} onCancel={() => setCreating(false)} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {groups.isLoading ? (
            <div className="grid gap-4 md:grid-cols-2">
              <Skeleton className="h-40" />
              <Skeleton className="h-40" />
            </div>
          ) : groups.isError ? (
            <ErrorState error={groups.error} onRetry={() => groups.refetch()} />
          ) : groups.data!.length === 0 ? (
            !creating && (
              <EmptyState
                icon={<Gift className="size-6" />}
                title={t('santa.noGroups')}
                description={t('santa.noGroupsText')}
                action={
                  <Button icon={<Plus className="size-4" />} onClick={() => setCreating(true)}>
                    {t('santa.create')}
                  </Button>
                }
              />
            )
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {groups.data!.map((g, i) => (
                <motion.div key={g.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                  <Link to={`/santa/${g.id}`} className="group card block p-6 transition hover:-translate-y-0.5 hover:border-gold-400/30 hover:shadow-glow">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="flex items-center gap-2 font-display text-2xl text-champagne">
                          {g.name} {g.isOwner && <Crown className="size-4 text-gold-300" />}
                        </h3>
                        <p className="mt-1 text-sm text-muted">{t('santa.members', { count: g.memberCount })}</p>
                      </div>
                      <Badge tone={g.status === 'DRAWN' ? 'green' : 'gold'}>{g.status === 'DRAWN' ? t('santa.statusDrawn') : t('santa.statusOpen')}</Badge>
                    </div>
                    <div className="mt-4">
                      <GroupMeta group={g} />
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-4">
                      {g.recipient ? (
                        <span className="flex items-center gap-2 text-sm text-ink/85">
                          <Avatar user={g.recipient} size={26} /> {t('santa.youGiveTo', { name: g.recipient.displayName })}
                          {g.giftSent && <Gift className="size-4 text-pine-400" />}
                        </span>
                      ) : (
                        <span className="text-sm text-muted">{t('santa.statusOpen')}</span>
                      )}
                      <ChevronRight className="size-5 text-muted transition group-hover:translate-x-1 group-hover:text-gold-300" />
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </section>
      )}
    </Page>
  );
}
