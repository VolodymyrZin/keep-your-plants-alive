import Link from 'next/link';
import css from './Logo.module.css';
export default function Logo() {
  return (
    <Link href='/' className={css.logo}>
      <span className={css.logoText}>Keep your plants alive</span>
    </Link>
  );
}
