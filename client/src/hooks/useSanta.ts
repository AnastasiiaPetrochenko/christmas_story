import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { santaApi } from '@/api';
import { getSocket } from '@/lib/socket';
import { useIsAuthenticated } from '@/stores/auth';
import { toast } from '@/stores/toast';
import { t } from '@/i18n';
import type { SantaMessage, SantaThread } from '@/types/api';

export const santaKeys = {
  groups: ['santa', 'groups'] as const,
  group: (id: string) => ['santa', 'group', id] as const,
  chat: (id: string, thread: SantaThread) => ['santa', 'chat', id, thread] as const,
  invite: (code: string) => ['santa', 'invite', code] as const,
};

export const useSantaGroups = () => {
  const authed = useIsAuthenticated();
  return useQuery({ queryKey: santaKeys.groups, queryFn: () => santaApi.groups().then((r) => r.items), enabled: authed });
};

export const useSantaGroup = (id: string) => useQuery({ queryKey: santaKeys.group(id), queryFn: () => santaApi.group(id), enabled: Boolean(id) });

export const useSantaChat = (id: string, thread: SantaThread, enabled: boolean) =>
  useQuery({ queryKey: santaKeys.chat(id, thread), queryFn: () => santaApi.messages(id, thread).then((r) => r.items), enabled });

/**
 * Live Secret Santa updates (mounted once in the layout): refreshes groups when
 * something changes and delivers anonymous chat messages instantly.
 */
export function useSantaRealtime() {
  const qc = useQueryClient();
  const authed = useIsAuthenticated();
  const location = useLocation();

  useEffect(() => {
    if (!authed) return;
    const socket = getSocket();
    const onChanged = (p: { groupId: string; reason: string }) => {
      qc.invalidateQueries({ queryKey: santaKeys.groups });
      qc.invalidateQueries({ queryKey: santaKeys.group(p.groupId) });
      if (p.reason === 'drawn') toast.success(t('santa.drawnToast'));
    };
    const onMessage = (p: { groupId: string; thread: SantaThread; message: SantaMessage }) => {
      qc.setQueryData<SantaMessage[]>(santaKeys.chat(p.groupId, p.thread), (old) =>
        old ? (old.some((m) => m.id === p.message.id) ? old : [...old, p.message]) : old,
      );
      if (!window.location.pathname.startsWith(`/santa/${p.groupId}`)) toast.info(t('santa.newMessage'));
    };
    socket.on('santa:changed', onChanged);
    socket.on('santa:message', onMessage);
    return () => {
      socket.off('santa:changed', onChanged);
      socket.off('santa:message', onMessage);
    };
  }, [authed, qc, location.pathname]);
}
