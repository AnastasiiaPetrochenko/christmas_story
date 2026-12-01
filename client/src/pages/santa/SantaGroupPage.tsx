import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, Clock, Pencil, Trash2 } from 'lucide-react';
import { santaApi } from '@/api';
import { santaKeys, useSantaGroup } from '@/hooks/useSanta';
import { toast } from '@/stores/toast';
import { Page } from '@/components/layout/Layout';
import { GroupForm } from '@/components/santa/GroupForm';
import { ChatPanel, DrawPanel, ExclusionsPanel, GroupMeta, InvitePanel, MembersPanel, RecipientCard, WishlistEditor } from '@/components/santa/SantaPanels';
import { Badge } from '@/components/ui/Badge';
import { Button, ButtonLink } from '@/components/ui/Button';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { EmptyState, ErrorState, Skeleton } from '@/components/ui/States';
import { ApiError } from '@/lib/http';
import { t } from '@/i18n';
import type { SantaGroupDetail } from '@/types/api';

export default function SantaGroupPage() {
  const { id = '' } = useParams();
  const { data: group, isLoading, isError, error, refetch } = useSantaGroup(id);
  const navigate = useNavigate();
  const qc = useQueryClient();
  const [editing, setEditing] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const update = useMutation({
    mutationFn: (v: Parameters<typeof santaApi.update>[1]) => santaApi.update(id, v),
    onSuccess: (g) => {
      qc.setQueryData(santaKeys.group(id), g);
      qc.invalidateQueries({ queryKey: santaKeys.groups });
      setEditing(false);
    },
    onError: (e) => toast.error(e.message),
  });
  const remove = useMutation({
    mutationFn: () => santaApi.remove(id),
    onSuccess: () => {
      qc.removeQueries({ queryKey: santaKeys.group(id) });
      qc.invalidateQueries({ queryKey: santaKeys.groups });
      navigate('/santa');
    },
    onError: (e) => toast.error(e.message),
  });

  if (isLoading)
    return (
      <Page>
        <Skeleton className="h-40" />
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <Skeleton className="h-64" />
          <Skeleton className="h-64" />
        </div>
      </Page>
    );
  if (isError || !group) {
    const gone = error instanceof ApiError && error.status === 404;
    return (
      <Page>
        {gone ? (
          <EmptyState title={t('santa.groupGone')} action={<ButtonLink to="/santa">{t('santa.back')}</ButtonLink>} />
        ) : (
          <ErrorState error={error} onRetry={() => refetch()} />
        )}
      </Page>
    );
  }

  const owner = group.members.find((m) => m.isOwner);
  const drawn = group.status === 'DRAWN';

  return (
    <Page>
      <Link to="/santa" className="mb-6 inline-flex items-center gap-2 text-sm text-muted hover:text-gold-200">
        <ArrowLeft className="size-4" /> {t('santa.back')}
      </Link>

      <header className="mb-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <Badge tone={drawn ? 'green' : 'gold'}>{drawn ? t('santa.statusDrawn') : t('santa.statusOpen')}</Badge>
            <h1 className="mt-3 font-display text-4xl text-champagne sm:text-5xl">{group.name}</h1>
            {group.description && <p className="mt-2 max-w-2xl whitespace-pre-line text-ink/75">{group.description}</p>}
          </div>
          {group.isOwner && !editing && (
            <div className="flex gap-2">
              <Button variant="secondary" size="sm" icon={<Pencil className="size-4" />} onClick={() => setEditing(true)}>
                {t('santa.editGroup')}
              </Button>
              <Button variant="ghost" size="sm" icon={<Trash2 className="size-4" />} onClick={() => setConfirmDelete(true)}>
                {t('santa.deleteGroup')}
              </Button>
            </div>
          )}
        </div>
        <div className="mt-4">
          <GroupMeta group={group} />
        </div>
        {editing && (
          <div className="card mt-6 p-6">
            <GroupForm
              initial={toInput(group)}
              submitLabel={t('santa.save')}
              loading={update.isPending}
              onSubmit={(v) => update.mutate(v)}
              onCancel={() => setEditing(false)}
            />
          </div>
        )}
      </header>

      <div className="space-y-6">
        {group.isOwner && <DrawPanel group={group} />}
        {!group.isOwner && !drawn && (
          <div className="flex items-start gap-3 rounded-2xl border border-gold-400/20 bg-gold-400/5 p-5">
            <Clock className="mt-0.5 size-5 shrink-0 text-gold-300" />
            <div>
              <p className="text-champagne">{t('santa.waitingDraw', { name: owner?.user.displayName })}</p>
              <p className="text-sm text-muted">{t('santa.waitingDrawText')}</p>
            </div>
          </div>
        )}

        {drawn && group.me.recipient && (
          <div className="grid gap-6 lg:grid-cols-2">
            <RecipientCard key={group.drawnAt} group={group} />
            <ChatPanel group={group} thread="recipient" />
          </div>
        )}

        {drawn && group.me.giftOnItsWay && (
          <p className="rounded-2xl bg-pine-500/15 px-5 py-3 text-sm text-pine-400 ring-1 ring-pine-400/30">{t('santa.giftOnItsWay')}</p>
        )}

        <div className="grid gap-6 lg:grid-cols-2">
          <WishlistEditor key={group.me.wishes.map((w) => w.id).join()} group={group} />
          {drawn ? <ChatPanel group={group} thread="santa" /> : <InvitePanel group={group} />}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <MembersPanel group={group} />
          {group.isOwner ? <ExclusionsPanel group={group} /> : drawn ? null : null}
        </div>
      </div>

      <ConfirmDialog
        open={confirmDelete}
        title={t('santa.deleteConfirmTitle')}
        description={t('santa.deleteConfirmText')}
        confirmLabel={t('santa.deleteGroup')}
        loading={remove.isPending}
        onConfirm={() => remove.mutate()}
        onCancel={() => setConfirmDelete(false)}
      />
    </Page>
  );
}

function toInput(g: SantaGroupDetail) {
  return { name: g.name, description: g.description, budgetAmount: g.budgetAmount, currency: g.currency, exchangeDate: g.exchangeDate };
}
