import { useEffect } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { dailyApi, gameApi } from '@/api';
import { useIsAuthenticated } from '@/stores/auth';
import { toast } from '@/stores/toast';
import { t } from '@/i18n';

const PENDING_KEY = 'catw-game-pending';

export const useLeaderboard = (period: 'week' | 'all') =>
  useQuery({ queryKey: ['game', 'leaderboard', period], queryFn: () => gameApi.leaderboard(period), staleTime: 30_000 });

/** Remember a finished guest game so it can be claimed after logging in. */
export const rememberGuestGame = (sessionId: string) => localStorage.setItem(PENDING_KEY, sessionId);

/** Mounted in the layout: once signed in, attach the guest's last game to the account. */
export function usePendingGameClaim() {
  const authed = useIsAuthenticated();
  const qc = useQueryClient();
  // Daily-challenge history (streaks) played as a guest moves to the account too.
  useEffect(() => {
    if (!authed || !localStorage.getItem('catw-daily-guest-played')) return;
    localStorage.removeItem('catw-daily-guest-played');
    dailyApi
      .claim()
      .then(() => qc.invalidateQueries({ queryKey: ['daily'] }))
      .catch(() => undefined);
  }, [authed, qc]);

  useEffect(() => {
    const pending = localStorage.getItem(PENDING_KEY);
    if (!authed || !pending) return;
    localStorage.removeItem(PENDING_KEY);
    gameApi
      .claim(pending)
      .then(() => {
        toast.success(t('game.saved'));
        qc.invalidateQueries({ queryKey: ['game'] });
      })
      .catch(() => undefined);
  }, [authed, qc]);
}
