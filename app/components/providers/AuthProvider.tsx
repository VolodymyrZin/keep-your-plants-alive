'use client';
import { refreshSession } from '@/lib/api/auth';
import { useAuthStore } from '@/store/authStore';
import { useEffect } from 'react';
import type { ReactNode } from 'react';
import Loader from '../common/Loader/Loader';
import axios from 'axios';
import { getCurrentUser } from '@/lib/api/users';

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
        if (axios.isAxiosError(error) && error.response?.status === 401) {
          clearUser();
        } else {
          console.error(error);
          clearUser();
        }
      } finally {
        setIsCheckingAuth(false);
      }
    };
    checkSession();
  }, [clearUser, setIsCheckingAuth, setUser]);
  return <>{isCheckingAuth ? <Loader /> : children}</>;
}
