import Link from 'next/link';
import css from './HeroBanner.module.css';
export default function HeroBanner() {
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
          <Link href="/register" className={css.heroRef}>
            START YOUR GARDEN
          </Link>
        </div>
      </div>
    </section>
  );
}
