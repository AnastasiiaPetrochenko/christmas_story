import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { dailyApi } from '@/api';
import type { DailyRound } from '@/types/api';

export const dailyKeys = { today: ['daily', 'today'] as const, stats: ['daily', 'stats'] as const };

export const useDailyToday = () => useQuery({ queryKey: dailyKeys.today, queryFn: dailyApi.today, staleTime: 60_000, refetchOnWindowFocus: true });
export const useDailyStats = (enabled = true) => useQuery({ queryKey: dailyKeys.stats, queryFn: dailyApi.stats, enabled });

export const GUEST_PLAYED_KEY = 'catw-daily-guest-played';

/** 🟩 correct · 🟨 correct with a hint · 🟥 missed */
export const tile = (r: DailyRound) => (r.correct ? (r.hinted ? '🟨' : '🟩') : '🟥');
export const emojiGrid = (rounds: DailyRound[]) => rounds.map(tile).join('');
/** Visual state of a round for the styled result tiles. */
export const tileState = (r: DailyRound) => (r.correct ? (r.hinted ? 'hint' : 'correct') : 'miss') as 'correct' | 'hint' | 'miss';

/** Ticks down to the next daily challenge; calls onDone when it reaches zero. */
export function useCountdown(seconds: number | undefined, onDone?: () => void) {
  const [deadline, setDeadline] = useState<number | null>(null);
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    if (seconds != null) setDeadline(Date.now() + seconds * 1000);
  }, [seconds]);
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const left = deadline ? Math.max(0, Math.round((deadline - now) / 1000)) : 0;
  useEffect(() => {
    if (deadline && left === 0) onDone?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [left === 0, deadline]);
  const hh = String(Math.floor(left / 3600)).padStart(2, '0');
  const mm = String(Math.floor((left % 3600) / 60)).padStart(2, '0');
  const ss = String(left % 60).padStart(2, '0');
  return `${hh}:${mm}:${ss}`;
}
