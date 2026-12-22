'use client';
import { getCurrentUser, refreshSession } from '@/lib/api/auth';
import { useAuthStore } from '@/store/authStore';
import { useEffect } from 'react';
import type { ReactNode } from 'react';
import Loader from '../common/Loader/Loader';

export interface AuthProviderProps {
  children: ReactNode;
}
export default function AuthProvider({ children }: AuthProviderProps) {
  const isCheckingAuth = useAuthStore(state => state.isCheckingAuth);
  const setIsCheckingAuth = useAuthStore(state => state.setIsCheckingAuth);
  const setUser = useAuthStore(state => state.setUser);
  const clearUser = useAuthStore(state => state.clearUser);
  useEffect(() => {
    const checkSession = async () => {
      try {
        await refreshSession();
        const user = await getCurrentUser();
        setUser(user);
      } catch (error) {
        console.error(error);
        clearUser();
      } finally {
        setIsCheckingAuth(false);
      }
    };
    checkSession();
  }, [clearUser, setIsCheckingAuth, setUser]);
  return <>{isCheckingAuth ? <Loader /> : children}</>;
}
