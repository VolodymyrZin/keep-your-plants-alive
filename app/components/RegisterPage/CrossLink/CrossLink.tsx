import Link from 'next/link';
import css from './CrossLink.module.css';
export default function CrossLink() {
  return (
    <section className={css.crossLinkSection}>
      <div className="container">
        <span className={css.crossLinkText}>
          Already have an account?
          <Link href="/login" className={css.crossLink}>
            Log in
          </Link>
        </span>
      </div>
    </section>
  );
}
