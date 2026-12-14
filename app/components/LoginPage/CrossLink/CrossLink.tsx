import Link from 'next/link';
import css from './CrossLink.module.css';
export default function CrossLink() {
  return (
    <section className={css.crossLinkSection}>
      <div className="container">
        <span className={css.crossLinkText}>
          Don&apos;t have an account yet?
          <Link href="/register" className={css.crossLink}>
            Register
          </Link>
        </span>
        <span className={css.forgotPasswordText}>Forgot your password?</span>
      </div>
    </section>
  );
}
