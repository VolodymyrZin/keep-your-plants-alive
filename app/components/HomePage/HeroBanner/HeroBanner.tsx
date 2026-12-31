'use client';
import Link from 'next/link';
import css from './HeroBanner.module.css';
import { useAuthStore } from '@/store/authStore';
import Loader from '../../common/Loader/Loader';
export default function HeroBanner() {
  const user = useAuthStore(state => state.user);
  const isCheckingAuth = useAuthStore(state => state.isCheckingAuth);
  return (
    <section className={css.heroSection}>
      <div className="container">
        <div className={css.heroWrapper}>
          <h1 className={css.heroTitle}>Keep your plants alive</h1>
          <p className={css.heroText}>
            Turn your home into a thriving indoor garden. We provide the tools
            and knowledge to help your botanical friends flourish, one drop at a
            time.
          </p>
          {isCheckingAuth ? (
            <Loader />
          ) : (
            <Link
              href={!user ? '/register' : '/garden'}
              className={css.heroRef}
            >
              {user ? 'GO TO MY GARDEN' : 'START YOUR GARDEN'}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
