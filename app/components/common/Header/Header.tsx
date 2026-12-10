import Link from 'next/link';
import Logo from '../Logo/Logo';
import css from './Header.module.css';
export default function Header() {
  return (
    <header className={css.header}>
      <div className="container">
        <div className={css.headerContainer}>
          <Logo variant="header" />
          <nav className={css.nav}>
            <ul className={css.navList}>
              <li className={css.navItem}>
                <Link href="/" className={css.navLink}>
                  Home
                </Link>
              </li>
              <li className={css.navItem}>
                <Link href="/catalog" className={css.navLink}>
                  Catalog
                </Link>
              </li>
            </ul>
          </nav>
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
        </div>
      </div>
    </header>
  );
}
