import Link from 'next/link';
import Image from 'next/image';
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
          {/* <ul className={css.accList}>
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
          </ul> */}
          <div className={css.imageWrapper}>
            <Image
              src="/images/plant.avif"
              width={40}
              height={40}
              alt="user photo"
              className={css.image}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
