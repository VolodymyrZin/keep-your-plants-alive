import type { User } from '@/types/user';
import { create } from 'zustand';

export interface AuthStore {
  user: User | null;
  isCheckingAuth: boolean;
  setIsCheckingAuth: (isCheckingAuth: boolean) => void;
  setUser: (user: User) => void;
  clearUser: () => void;
}

export const useAuthStore = create<AuthStore>()(set => ({
  user: null,
  isCheckingAuth: true,
  setIsCheckingAuth: isCheckingAuth => set({ isCheckingAuth }),
  setUser: newUser => set({ user: newUser, isCheckingAuth: false }),
  clearUser: () => set({ user: null, isCheckingAuth: false }),
}));
