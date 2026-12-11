import css from './CatalogIntro.module.css';
export default function CatalogIntro() {
  return (
    <section className={css.catalogIntroSection}>
      <div className="container">
        <div className={css.catalogIntroInfo}>
          <h1 className={css.catalogIntroTitle}>Plant catalog</h1>
          <span className={css.catalogIntroText}>
            Browse houseplants and find species that fit your space.
          </span>
        </div>
      </div>
    </section>
  );
}
