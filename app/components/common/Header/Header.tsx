'use client';
import Link from 'next/link';
import Image from 'next/image';
import Logo from '../Logo/Logo';
import css from './Header.module.css';
import { useAuthStore } from '@/store/authStore';
import { usePathname } from 'next/navigation';
export default function Header() {
  const user = useAuthStore(state => state.user);
  const pathname = usePathname();

  return (
    <header className={css.header}>
      <div className="container">
        <div className={css.headerContainer}>
          <Logo variant="header" />
          <nav className={css.nav}>
            <ul className={css.navList}>
              <li className={css.navItem}>
                <Link
                  href="/"
                  className={`${css.navLink} ${pathname === '/' ? css.activeLink : ''}`}
                >
                  Home
                </Link>
              </li>
              <li className={css.navItem}>
                <Link
                  href="/catalog"
                  className={`${css.navLink} ${pathname === '/catalog' ? css.activeLink : ''}`}
                >
                  Catalog
                </Link>
              </li>
            </ul>
          </nav>
          {!user ? (
            <ul className={css.accList}>
              <li className={css.accItem}>
                <Link href="/login" className={css.accLogIn}>
                  Log in
                </Link>
              </li>
              <li className={css.accItem}>
                <Link href="/register" className={css.accSignUp}>
                  Sign up
                </Link>
              </li>
            </ul>
          ) : (
            <Link href="/garden" className={css.imageWrapper}>
              <Image
                src={user.avatarUrl ?? '/images/plant.avif'}
                width={40}
                height={40}
                alt={user.name ?? 'User photo'}
                className={css.image}
              />
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
