import css from './NotFound.module.css';
import Link from 'next/link';
export default function NotFound() {
  return (
    <div className={css.wrapper}>
      <h1 className={css.statusCode}>404</h1>
      <h3 className={css.statusTitle}>Page not found</h3>
      <span className={css.statusText}>
        Sorry, we couldn&apos;t find the page you&apos;re looking for.
      </span>
      <Link href="/" className={css.goHomeLink}>
        GO TO HOME
      </Link>
    </div>
  );
}
