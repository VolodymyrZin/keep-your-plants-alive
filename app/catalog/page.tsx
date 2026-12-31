import CatalogClient from './CatalogClient';
import css from './page.module.css';
export default function CatalogPage() {
  return (
    <main className={css.main} data-layout="catalog">
      <div className={css.mainWrapper}>
        <CatalogClient />
      </div>
    </main>
  );
}
