import { useEffect, useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { adventApi } from '@/api';
import { useIsAuthenticated } from '@/stores/auth';
import type { AdventCalendar } from '@/types/api';

const storageKey = (year: number) => `catw-advent-${year}`;

function readLocal(year: number): number[] {
  try {
    const v = JSON.parse(localStorage.getItem(storageKey(year)) ?? '[]');
    return Array.isArray(v) ? v.filter((n) => Number.isInteger(n)) : [];
  } catch {
    return [];
  }
}

export const useAdventCalendar = () =>
  useQuery({ queryKey: ['advent'], queryFn: adventApi.calendar, staleTime: 5 * 60_000, refetchOnWindowFocus: true });

export const useAdventDoor = (day: number | null) =>
  useQuery({ queryKey: ['advent', 'door', day], queryFn: () => adventApi.door(day!), enabled: day != null, staleTime: Infinity });

/**
 * Which doors this visitor has opened. Signed-in progress lives on the server;
 * guests keep theirs in localStorage (and it is synced up after they sign in).
 */
export function useAdventProgress(calendar: AdventCalendar | undefined) {
  const authed = useIsAuthenticated();
  const qc = useQueryClient();
  const year = calendar?.year ?? new Date().getFullYear();
  const [local, setLocal] = useState<number[]>(() => readLocal(year));

  useEffect(() => {
    setLocal(readLocal(year));
  }, [year]);

  const opened = useMemo(() => {
    const set = new Set(local);
    calendar?.doors.forEach((d) => d.opened && set.add(d.day));
    return set;
  }, [calendar, local]);

  const mutation = useMutation({
    mutationFn: adventApi.open,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['advent'], exact: true }),
  });

  // Carry guest progress over to the account once signed in.
  useEffect(() => {
    if (!authed || !calendar) return;
    const pending = local.filter((d) => d <= calendar.unlockedThrough && !calendar.doors[d - 1]?.opened);
    pending.forEach((d) => mutation.mutate(d));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authed, calendar?.year]);

  const markOpened = (day: number) => {
    if (opened.has(day)) return;
    const next = [...new Set([...local, day])].sort((a, b) => a - b);
    localStorage.setItem(storageKey(year), JSON.stringify(next));
    setLocal(next);
    if (authed) mutation.mutate(day);
  };

  return { opened, markOpened };
}
