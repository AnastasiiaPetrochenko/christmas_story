import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { PrivateProfile } from '@/types/api';

interface AuthState {
  token: string | null;
  user: PrivateProfile | null;
  setSession: (token: string, user: PrivateProfile) => void;
  setUser: (user: PrivateProfile) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      setSession: (token, user) => set({ token, user }),
      setUser: (user) => set({ user }),
      logout: () => set({ token: null, user: null }),
    }),
    { name: 'catw-auth' },
  ),
);

export const useCurrentUser = () => useAuthStore((s) => s.user);
export const useIsAuthenticated = () => useAuthStore((s) => Boolean(s.token));
