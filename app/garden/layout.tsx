'use client';
import { useAuthStore } from '@/store/authStore';
import { useEffect, useState, type ReactNode } from 'react';

import { useRouter } from 'next/navigation';

export interface GardenLayoutProps {
  children: ReactNode;
}
export default function GardenLayout({ children }: GardenLayoutProps) {
  const router = useRouter();
  const user = useAuthStore(state => state.user);
  const isCheckingAuth = useAuthStore(state => state.isCheckingAuth);
  useEffect(() => {
    if (!isCheckingAuth && !user) {
      router.replace('/login');
    }
  }, [isCheckingAuth, user, router]);

  return <>{!isCheckingAuth && user && children}</>;
}
