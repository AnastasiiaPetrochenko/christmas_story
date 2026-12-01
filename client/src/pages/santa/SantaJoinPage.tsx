import { useNavigate, useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Gift } from 'lucide-react';
import { santaApi } from '@/api';
import { santaKeys } from '@/hooks/useSanta';
import { useIsAuthenticated } from '@/stores/auth';
import { toast } from '@/stores/toast';
import { GroupMeta } from '@/components/santa/SantaPanels';
import { Avatar } from '@/components/ui/Avatar';
import { Button, ButtonLink } from '@/components/ui/Button';
import { EmptyState, ErrorState, Spinner } from '@/components/ui/States';
import { ApiError } from '@/lib/http';
import { t } from '@/i18n';
import { IconOrb } from '@/components/ui/Ornaments';

export default function SantaJoinPage() {
  const { code = '' } = useParams();
  const authed = useIsAuthenticated();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const invite = useQuery({ queryKey: santaKeys.invite(code), queryFn: () => santaApi.invite(code) });

  const join = useMutation({
    mutationFn: () => santaApi.join(code),
    onSuccess: ({ groupId }) => {
      qc.invalidateQueries({ queryKey: santaKeys.groups });
      toast.success(t('santa.joined', { name: invite.data?.name }));
      navigate(`/santa/${groupId}`);
    },
    onError: (e) => toast.error(e.message),
  });

  if (invite.isLoading) return <Spinner className="pt-40" />;
  if (invite.isError || !invite.data) {
    return (
      <div className="mx-auto max-w-xl px-4 pt-32">
        {invite.error instanceof ApiError && invite.error.status === 404 ? (
          <EmptyState title={t('santa.groupGone')} action={<ButtonLink to="/santa">{t('santa.back')}</ButtonLink>} />
        ) : (
          <ErrorState error={invite.error} onRetry={() => invite.refetch()} />
        )}
      </div>
    );
  }
  const g = invite.data;

  return (
    <div className="flex min-h-[85vh] items-center justify-center px-4 pb-10 pt-28">
      <motion.div initial={{ opacity: 0, y: 16, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} className="glass w-full max-w-lg overflow-hidden rounded-[2rem]">
        <div className="relative bg-gradient-to-br from-berry-600/50 to-night-850 px-8 pb-8 pt-10 text-center">
          <motion.span animate={{ rotate: [0, -8, 8, 0] }} transition={{ duration: 2.4, repeat: Infinity }} className="inline-block">
            <IconOrb icon={Gift} tone="gold" size="lg" />
          </motion.span>
          <p className="eyebrow mt-4">{t('santa.joinEyebrow')}</p>
          <h1 className="mt-2 font-display text-4xl text-champagne">{g.name}</h1>
          <p className="mt-3 flex items-center justify-center gap-2 text-sm text-ink/80">
            <Avatar user={g.owner} size={24} /> {t('santa.joinBy', { name: g.owner.displayName })} · {t('santa.members', { count: g.memberCount })}
          </p>
        </div>
        <div className="space-y-5 p-8">
          {g.description && <p className="whitespace-pre-line text-center text-ink/80">{g.description}</p>}
          <div className="flex justify-center">
            <GroupMeta group={g} />
          </div>
          {g.alreadyMember ? (
            <>
              <p className="text-center text-sm text-muted">{t('santa.alreadyMember')}</p>
              <ButtonLink to={`/santa/${g.id}`} className="w-full">
                {t('santa.openGroup')}
              </ButtonLink>
            </>
          ) : g.status === 'DRAWN' ? (
            <p className="text-center text-sm text-berry-400">{t('santa.joinClosed')}</p>
          ) : authed ? (
            <Button size="lg" className="w-full" loading={join.isPending} onClick={() => join.mutate()} icon={<Gift className="size-5" />}>
              {t('santa.joinButton')}
            </Button>
          ) : (
            <ButtonLink to="/login" state={{ from: `/santa/join/${code}` }} size="lg" className="w-full">
              {t('santa.joinLogin')}
            </ButtonLink>
          )}
        </div>
      </motion.div>
    </div>
  );
}
