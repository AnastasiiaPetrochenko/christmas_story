import { useEffect, useRef, useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useFieldArray, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CalendarDays,
  Check,
  Copy,
  Crown,
  ExternalLink,
  Gift,
  Link2,
  Plus,
  RefreshCw,
  Send,
  Share2,
  Shuffle,
  Trash2,
  UserMinus,
  Wallet,
  X,
} from 'lucide-react';
import { santaApi } from '@/api';
import { santaKeys, useSantaChat } from '@/hooks/useSanta';
import { toast } from '@/stores/toast';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { Spinner } from '@/components/ui/States';
import { currentLanguage, t } from '@/i18n';
import { cn, formatDate, timeAgo } from '@/lib/format';
import type { SantaGroupDetail, SantaMessage, SantaThread, SantaWish } from '@/types/api';
import { IconOrb } from '@/components/ui/Ornaments';

// ───────────────────────────── helpers ─────────────────────────────

export function formatMoney(amount: number, currency: string | null) {
  try {
    return new Intl.NumberFormat(currentLanguage() === 'uk' ? 'uk-UA' : 'en-GB', {
      style: 'currency',
      currency: currency ?? 'EUR',
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `${amount} ${currency ?? ''}`;
  }
}

export function daysUntil(dateIso: string) {
  const target = new Date(dateIso.slice(0, 10) + 'T00:00:00');
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.round((target.getTime() - today.getTime()) / 86_400_000);
}

export function GroupMeta({ group }: { group: Pick<SantaGroupDetail, 'budgetAmount' | 'currency' | 'exchangeDate'> }) {
  const left = group.exchangeDate ? daysUntil(group.exchangeDate) : null;
  return (
    <div className="flex flex-wrap gap-2 text-sm">
      {group.budgetAmount != null && (
        <span className="glass flex items-center gap-2 rounded-full px-3.5 py-1.5">
          <Wallet className="size-4 text-gold-300" /> {t('santa.budgetValue', { value: formatMoney(group.budgetAmount, group.currency) })}
        </span>
      )}
      {group.exchangeDate && (
        <span className="glass flex items-center gap-2 rounded-full px-3.5 py-1.5">
          <CalendarDays className="size-4 text-gold-300" /> {t('santa.exchangeOn', { date: formatDate(group.exchangeDate) })}
          {left != null && left >= 0 && <span className="text-gold-200">· {t('santa.daysLeft', { count: left })}</span>}
        </span>
      )}
    </div>
  );
}

function useInvalidateGroup(groupId: string) {
  const qc = useQueryClient();
  return () => {
    qc.invalidateQueries({ queryKey: santaKeys.group(groupId) });
    qc.invalidateQueries({ queryKey: santaKeys.groups });
  };
}

function Panel({ title, children, className, action }: { title: string; children: React.ReactNode; className?: string; action?: React.ReactNode }) {
  return (
    <section className={cn('card p-6', className)}>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="font-display text-2xl text-champagne">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

// ───────────────────────────── Invite ─────────────────────────────

export function InvitePanel({ group }: { group: SantaGroupDetail }) {
  const qc = useQueryClient();
  const [copied, setCopied] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const link = `${window.location.origin}/santa/join/${group.inviteCode}`;

  const regenerate = useMutation({
    mutationFn: () => santaApi.newInvite(group.id),
    onSuccess: ({ inviteCode }) => {
      qc.setQueryData<SantaGroupDetail>(santaKeys.group(group.id), (g) => (g ? { ...g, inviteCode } : g));
      setConfirm(false);
    },
    onError: (e) => toast.error(e.message),
  });

  const copy = async () => {
    await navigator.clipboard.writeText(link);
    setCopied(true);
    toast.success(t('santa.copied'));
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <Panel title={t('santa.inviteTitle')}>
      <p className="text-sm text-muted">{t('santa.inviteText')}</p>
      <div className="mt-4 flex items-center gap-2 rounded-xl bg-night-950/60 p-2 pl-4 ring-1 ring-white/10">
        <Link2 className="size-4 shrink-0 text-gold-300" />
        <code className="min-w-0 flex-1 truncate text-sm text-ink/90">{link}</code>
        <Button size="sm" onClick={copy} icon={copied ? <Check className="size-4" /> : <Copy className="size-4" />}>
          {t('santa.copy')}
        </Button>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {'share' in navigator && (
          <Button
            variant="secondary"
            size="sm"
            icon={<Share2 className="size-4" />}
            onClick={() => navigator.share({ title: group.name, text: t('santa.shareText', { name: group.name }), url: link }).catch(() => undefined)}
          >
            {t('santa.share')}
          </Button>
        )}
        {group.isOwner && (
          <Button variant="ghost" size="sm" icon={<RefreshCw className="size-4" />} onClick={() => setConfirm(true)}>
            {t('santa.newCode')}
          </Button>
        )}
      </div>
      <ConfirmDialog
        open={confirm}
        title={t('santa.newCode')}
        description={t('santa.newCodeConfirm')}
        confirmLabel={t('santa.newCode')}
        loading={regenerate.isPending}
        onConfirm={() => regenerate.mutate()}
        onCancel={() => setConfirm(false)}
      />
    </Panel>
  );
}

// ───────────────────────────── Members ─────────────────────────────

export function MembersPanel({ group }: { group: SantaGroupDetail }) {
  const invalidate = useInvalidateGroup(group.id);
  const [target, setTarget] = useState<{ id: string; name: string; self: boolean } | null>(null);
  const remove = useMutation({
    mutationFn: (memberId: string) => santaApi.removeMember(group.id, memberId),
    onSuccess: () => {
      setTarget(null);
      invalidate();
    },
    onError: (e) => toast.error(e.message),
  });

  return (
    <Panel title={t('santa.membersTitle')} action={<Badge tone="gold">{t('santa.members', { count: group.members.length })}</Badge>}>
      <ul className="space-y-2">
        <AnimatePresence initial={false}>
          {group.members.map((m) => (
            <motion.li key={m.id} layout initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="flex items-center gap-3 rounded-xl px-2 py-2 hover:bg-white/[0.03]">
              <Avatar user={m.user} size={36} />
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1.5 truncate text-sm text-ink">
                  {m.user.displayName}
                  {m.isMe && <span className="text-xs text-muted">({t('santa.you')})</span>}
                  {m.isOwner && <Crown className="size-3.5 text-gold-300" aria-label={t('santa.organiser')} />}
                </p>
                <p className={cn('text-xs', m.wishCount ? 'text-pine-400' : 'text-muted')}>{m.wishCount ? t('santa.wishlistReady') : t('santa.noWishlist')}</p>
              </div>
              {group.status === 'OPEN' && !m.isOwner && (group.isOwner || m.isMe) && (
                <button
                  onClick={() => setTarget({ id: m.id, name: m.user.displayName, self: m.isMe })}
                  className="rounded-full p-2 text-muted transition hover:bg-white/5 hover:text-berry-400"
                  aria-label={m.isMe ? t('santa.leave') : t('santa.remove')}
                  title={m.isMe ? t('santa.leave') : t('santa.remove')}
                >
                  <UserMinus className="size-4" />
                </button>
              )}
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      <ConfirmDialog
        open={target != null}
        title={target?.self ? t('santa.leaveConfirmTitle') : t('santa.removeConfirmTitle', { name: target?.name })}
        description={target?.self ? t('santa.leaveConfirmText') : undefined}
        confirmLabel={target?.self ? t('santa.leave') : t('santa.remove')}
        loading={remove.isPending}
        onConfirm={() => target && remove.mutate(target.id)}
        onCancel={() => setTarget(null)}
      />
    </Panel>
  );
}

// ───────────────────────────── Exclusions ─────────────────────────────

export function ExclusionsPanel({ group }: { group: SantaGroupDetail }) {
  const invalidate = useInvalidateGroup(group.id);
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const name = (id: string) => group.members.find((m) => m.id === id)?.user.displayName ?? '?';

  const add = useMutation({
    mutationFn: () => santaApi.addExclusion(group.id, a, b),
    onSuccess: () => {
      setA('');
      setB('');
      invalidate();
    },
    onError: (e) => toast.error(e.message),
  });
  const remove = useMutation({ mutationFn: (id: string) => santaApi.removeExclusion(group.id, id), onSuccess: invalidate, onError: (e) => toast.error(e.message) });

  const select = (value: string, onChange: (v: string) => void, exclude: string) => (
    <select value={value} onChange={(e) => onChange(e.target.value)} className="input h-10 py-0 text-sm [&>option]:bg-night-900" aria-label={t('santa.chooseMember')}>
      <option value="">{t('santa.chooseMember')}</option>
      {group.members
        .filter((m) => m.id !== exclude)
        .map((m) => (
          <option key={m.id} value={m.id}>
            {m.user.displayName}
          </option>
        ))}
    </select>
  );

  return (
    <Panel title={t('santa.exclusionsTitle')}>
      <p className="text-sm text-muted">{t('santa.exclusionsText')}</p>
      <ul className="mt-4 space-y-2">
        {group.exclusions.length === 0 && <li className="text-sm text-muted/80">{t('santa.exclusionsNone')}</li>}
        {group.exclusions.map((ex) => (
          <li key={ex.id} className="flex items-center justify-between gap-3 rounded-xl bg-night-950/40 px-4 py-2.5 text-sm">
            <span>
              <span className="text-champagne">{name(ex.memberAId)}</span> <span className="text-muted">↔</span>{' '}
              <span className="text-champagne">{name(ex.memberBId)}</span> <span className="text-xs text-muted">· {t('santa.cannotDraw')}</span>
            </span>
            {group.status === 'OPEN' && (
              <button onClick={() => remove.mutate(ex.id)} className="rounded-full p-1.5 text-muted hover:text-berry-400" aria-label={t('santa.remove')}>
                <X className="size-4" />
              </button>
            )}
          </li>
        ))}
      </ul>
      {group.status === 'OPEN' && group.members.length >= 2 && (
        <div className="mt-4 grid gap-2 sm:grid-cols-[1fr_1fr_auto]">
          {select(a, setA, b)}
          {select(b, setB, a)}
          <Button size="sm" className="h-10" disabled={!a || !b} loading={add.isPending} onClick={() => add.mutate()} icon={<Plus className="size-4" />}>
            {t('santa.addExclusion')}
          </Button>
        </div>
      )}
    </Panel>
  );
}

// ───────────────────────────── Draw ─────────────────────────────

export function DrawPanel({ group }: { group: SantaGroupDetail }) {
  const qc = useQueryClient();
  const [confirmUndo, setConfirmUndo] = useState(false);
  const missing = Math.max(0, group.minMembers - group.members.length);

  const onDone = (g: SantaGroupDetail) => {
    qc.setQueryData(santaKeys.group(group.id), g);
    qc.invalidateQueries({ queryKey: santaKeys.groups });
  };
  const draw = useMutation({
    // Keep the shuffle animation visible for a moment — it's part of the fun.
    mutationFn: async () => {
      const [result] = await Promise.all([santaApi.draw(group.id), new Promise((r) => setTimeout(r, 1800))]);
      return result;
    },
    onSuccess: (g) => {
      onDone(g);
      toast.success(t('santa.drawnToast'));
    },
    onError: (e) => toast.error(e.message),
  });
  const undo = useMutation({
    mutationFn: () => santaApi.undoDraw(group.id),
    onSuccess: (g) => {
      setConfirmUndo(false);
      onDone(g);
    },
    onError: (e) => toast.error(e.message),
  });

  if (group.status === 'DRAWN') {
    return (
      <div className="flex justify-end">
        <Button variant="ghost" size="sm" icon={<RefreshCw className="size-4" />} onClick={() => setConfirmUndo(true)}>
          {t('santa.undoDraw')}
        </Button>
        <ConfirmDialog
          open={confirmUndo}
          title={t('santa.undoConfirmTitle')}
          description={t('santa.undoConfirmText')}
          confirmLabel={t('santa.undoDraw')}
          loading={undo.isPending}
          onConfirm={() => undo.mutate()}
          onCancel={() => setConfirmUndo(false)}
        />
      </div>
    );
  }

  return (
    <section className="relative overflow-hidden rounded-3xl border border-gold-400/25 bg-gradient-to-br from-berry-600/30 via-night-850 to-pine-600/25 p-6 sm:p-8">
      <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-3xl text-champagne">{t('santa.drawTitle')}</h2>
          <p className="mt-1 max-w-xl text-sm text-ink/75">{missing > 0 ? t('santa.drawNeed', { count: missing }) : t('santa.drawText')}</p>
        </div>
        <Button size="lg" disabled={missing > 0} loading={draw.isPending} onClick={() => draw.mutate()} icon={<Shuffle className="size-5" />}>
          {draw.isPending ? t('santa.drawing') : t('santa.drawButton')}
        </Button>
      </div>
      {/* Shuffling name tiles while drawing */}
      <AnimatePresence>
        {draw.isPending && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="relative mt-6 flex flex-wrap justify-center gap-2">
            {group.members.map((m, i) => (
              <motion.span
                key={m.id}
                animate={{ y: [0, -14, 0], rotate: [0, i % 2 ? 8 : -8, 0] }}
                transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.08 }}
                className="rounded-xl bg-night-950/70 px-3 py-2 text-sm text-gold-200 ring-1 ring-gold-400/30"
              >
                <Gift className="mr-1.5 inline size-3.5 text-gold-300" />
                {m.user.displayName}
              </motion.span>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

// ───────────────────────────── Wishlists ─────────────────────────────

export function WishList({ wishes }: { wishes: SantaWish[] }) {
  return (
    <ul className="space-y-2">
      {wishes.map((w) => (
        <li key={w.id} className="flex items-start gap-3 rounded-xl bg-night-950/40 px-4 py-3">
          <Gift className="mt-0.5 size-4 shrink-0 text-gold-300" />
          <div className="min-w-0 flex-1">
            <p className="text-sm text-ink">{w.title}</p>
            {w.note && <p className="mt-0.5 text-xs text-muted">{w.note}</p>}
          </div>
          {w.url && (
            <a href={w.url} target="_blank" rel="noopener noreferrer nofollow" className="flex shrink-0 items-center gap-1 text-xs text-gold-300 hover:underline">
              {new URL(w.url).hostname.replace(/^www\./, '')} <ExternalLink className="size-3" />
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}

const makeWishSchema = () =>
  z.object({
    wishes: z
      .array(
        z.object({
          title: z.string().trim().min(1, t('santa.v.title')).max(120),
          url: z
            .string()
            .trim()
            .max(500)
            .refine((v) => !v || /^https?:\/\/\S+\.\S+/i.test(v), t('santa.v.url')),
          note: z.string().trim().max(300),
        }),
      )
      .max(15),
  });
type WishForm = z.infer<ReturnType<typeof makeWishSchema>>;

export function WishlistEditor({ group }: { group: SantaGroupDetail }) {
  const qc = useQueryClient();
  const toForm = (w: SantaWish[]) => w.map((x) => ({ title: x.title, url: x.url ?? '', note: x.note ?? '' }));
  const { register, control, handleSubmit, reset, formState } = useForm<WishForm>({
    resolver: zodResolver(makeWishSchema()),
    defaultValues: { wishes: toForm(group.me.wishes) },
  });
  const { fields, append, remove } = useFieldArray({ control, name: 'wishes' });

  const save = useMutation({
    mutationFn: (v: WishForm) => santaApi.saveWishlist(group.id, v.wishes.map((w) => ({ title: w.title, url: w.url || null, note: w.note || null }))),
    onSuccess: ({ items }) => {
      reset({ wishes: toForm(items) });
      qc.setQueryData<SantaGroupDetail>(santaKeys.group(group.id), (g) =>
        g ? { ...g, me: { ...g.me, wishes: items }, members: g.members.map((m) => (m.isMe ? { ...m, wishCount: items.length } : m)) } : g,
      );
      toast.success(t('santa.wishlistSaved'));
    },
    onError: (e) => toast.error(e.message),
  });

  const errors = formState.errors.wishes;
  return (
    <Panel title={t('santa.myWishlist')}>
      <p className="mb-4 text-sm text-muted">{t('santa.myWishlistText')}</p>
      <form onSubmit={handleSubmit((v) => save.mutate(v))} className="space-y-3" noValidate>
        {fields.map((f, i) => (
          <div key={f.id} className="rounded-2xl bg-night-950/40 p-3 ring-1 ring-white/5">
            <div className="flex gap-2">
              <input {...register(`wishes.${i}.title`)} placeholder={t('santa.wishTitlePlaceholder')} aria-label={t('santa.wishTitle')} className="input" maxLength={120} />
              <button type="button" onClick={() => remove(i)} className="rounded-xl px-3 text-muted hover:text-berry-400" aria-label={t('santa.removeWish')}>
                <Trash2 className="size-4" />
              </button>
            </div>
            {errors?.[i]?.title && <p className="mt-1 text-xs text-berry-400">{errors[i]?.title?.message}</p>}
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              <input {...register(`wishes.${i}.url`)} placeholder="https://…" aria-label={t('santa.wishUrl')} className="input text-sm" inputMode="url" />
              <input {...register(`wishes.${i}.note`)} placeholder={t('santa.wishNotePlaceholder')} aria-label={t('santa.wishNote')} className="input text-sm" maxLength={300} />
            </div>
            {errors?.[i]?.url && <p className="mt-1 text-xs text-berry-400">{errors[i]?.url?.message}</p>}
          </div>
        ))}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <Button variant="ghost" size="sm" icon={<Plus className="size-4" />} disabled={fields.length >= 15} onClick={() => append({ title: '', url: '', note: '' })}>
            {t('santa.addWish')}
          </Button>
          <Button type="submit" size="sm" loading={save.isPending} disabled={!formState.isDirty}>
            {t('santa.saveWishlist')}
          </Button>
        </div>
      </form>
    </Panel>
  );
}

// ───────────────────────────── Recipient reveal ─────────────────────────────

export function RecipientCard({ group }: { group: SantaGroupDetail }) {
  const recipient = group.me.recipient!;
  const storageKey = `catw-santa-revealed-${group.id}-${group.drawnAt}`;
  const [revealed, setRevealed] = useState(() => localStorage.getItem(storageKey) === '1');
  const invalidate = useInvalidateGroup(group.id);
  const gift = useMutation({ mutationFn: (v: boolean) => santaApi.setGift(group.id, v), onSuccess: invalidate, onError: (e) => toast.error(e.message) });

  const reveal = () => {
    localStorage.setItem(storageKey, '1');
    setRevealed(true);
  };

  return (
    <section className="[perspective:1400px]">
      <motion.div animate={{ rotateY: revealed ? 180 : 0 }} transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }} style={{ transformStyle: 'preserve-3d' }} className="relative">
        {/* Front: sealed envelope */}
        <button
          onClick={reveal}
          style={{ backfaceVisibility: 'hidden' }}
          className={cn(
            'absolute inset-0 flex flex-col items-center justify-center rounded-3xl border border-gold-400/40 bg-[radial-gradient(circle_at_50%_30%,rgba(229,196,130,0.25),transparent_60%),linear-gradient(150deg,#7d2230,#3d0f19)] p-8 text-center',
            revealed && 'pointer-events-none',
          )}
        >
          <motion.span animate={{ scale: [1, 1.08, 1], rotate: [0, -4, 4, 0] }} transition={{ duration: 2.4, repeat: Infinity }}>
            <IconOrb icon={Gift} tone="gold" size="xl" />
          </motion.span>
          <p className="eyebrow mt-4">{t('santa.revealEyebrow')}</p>
          <p className="mt-2 font-display text-2xl text-champagne">{t('santa.revealTap')}</p>
        </button>

        {/* Back: the recipient */}
        <div style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }} className={cn('rounded-3xl border border-gold-400/30 bg-night-850 p-6 sm:p-8', !revealed && 'invisible')}>
          <p className="eyebrow">{t('santa.revealYouGive')}</p>
          <div className="mt-4 flex items-center gap-4">
            <Avatar user={recipient.user} size={64} />
            <p className="font-display text-4xl text-champagne">{recipient.user.displayName}</p>
          </div>
          <p className="eyebrow mb-3 mt-6">{t('santa.theirWishlist')}</p>
          {recipient.wishes.length ? <WishList wishes={recipient.wishes} /> : <p className="text-sm text-muted">{t('santa.theirWishlistEmpty')}</p>}
          <label className="mt-6 flex cursor-pointer items-center gap-3 rounded-xl bg-night-950/40 px-4 py-3 text-sm">
            <input type="checkbox" checked={group.me.giftSent} disabled={gift.isPending} onChange={(e) => gift.mutate(e.target.checked)} className="size-4 accent-[#5fae8a]" />
            <span className={group.me.giftSent ? 'text-pine-400' : 'text-ink/85'}>{group.me.giftSent ? t('santa.giftSent') : t('santa.giftNotSent')}</span>
          </label>
        </div>
        {/* Keeps the front the same height as the back */}
        {!revealed && <div className="min-h-72" aria-hidden />}
      </motion.div>
    </section>
  );
}

// ───────────────────────────── Anonymous chat ─────────────────────────────

export function ChatPanel({ group, thread }: { group: SantaGroupDetail; thread: SantaThread }) {
  const qc = useQueryClient();
  const { data: messages, isLoading } = useSantaChat(group.id, thread, group.status === 'DRAWN');
  const [body, setBody] = useState('');
  const endRef = useRef<HTMLDivElement>(null);
  const title = thread === 'recipient' ? t('santa.chatRecipientTitle', { name: group.me.recipient?.user.displayName }) : t('santa.chatSantaTitle');
  const hint = thread === 'recipient' ? t('santa.chatRecipientHint') : t('santa.chatSantaHint');
  const otherName = thread === 'santa' ? t('santa.fromSanta') : group.me.recipient?.user.displayName;

  useEffect(() => {
    // Braces matter: newer Chromium returns a Promise from scrollIntoView, which React would treat as a cleanup.
    endRef.current?.scrollIntoView({ block: 'nearest' });
  }, [messages?.length]);

  const send = useMutation({
    mutationFn: () => santaApi.send(group.id, thread, body.trim()),
    onSuccess: (m) => {
      qc.setQueryData<SantaMessage[]>(santaKeys.chat(group.id, thread), (old = []) => [...old, m]);
      setBody('');
    },
    onError: (e) => toast.error(e.message),
  });

  return (
    <Panel title={title} className="flex flex-col">
      <p className="-mt-2 mb-4 text-xs text-muted">{hint}</p>
      <div className="max-h-80 min-h-40 flex-1 space-y-2 overflow-y-auto rounded-2xl bg-night-950/40 p-3">
        {isLoading ? (
          <Spinner className="py-6" />
        ) : messages?.length ? (
          messages.map((m) => (
            <div key={m.id} className={cn('flex', m.mine ? 'justify-end' : 'justify-start')}>
              <div className={cn('max-w-[85%] rounded-2xl px-3.5 py-2 text-sm', m.mine ? 'rounded-br-sm bg-gold-400/90 text-night-950' : 'rounded-bl-sm bg-night-700 text-ink')}>
                {!m.mine && <p className="mb-0.5 text-[11px] font-semibold text-gold-300">{otherName}</p>}
                <p className="whitespace-pre-line">{m.body}</p>
                <p className={cn('mt-0.5 text-[10px]', m.mine ? 'text-night-950/60' : 'text-muted')}>{timeAgo(m.createdAt)}</p>
              </div>
            </div>
          ))
        ) : (
          <p className="py-8 text-center text-sm text-muted">{t('santa.chatEmpty')}</p>
        )}
        <div ref={endRef} />
      </div>
      <form
        className="mt-3 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          if (body.trim()) send.mutate();
        }}
      >
        <input value={body} onChange={(e) => setBody(e.target.value)} maxLength={1000} placeholder={t('santa.chatPlaceholder')} aria-label={t('santa.chatPlaceholder')} className="input" />
        <Button type="submit" loading={send.isPending} disabled={!body.trim()} icon={<Send className="size-4" />} aria-label={t('santa.send')} className="px-4">
          <span className="sr-only sm:not-sr-only">{t('santa.send')}</span>
        </Button>
      </form>
    </Panel>
  );
}
