import CatalogIntro from '../components/CatalogPage/CatalogIntro/CatalogIntro';
import EmptyState from '../components/CatalogPage/EmptyStatePage/EmptyState/EmptyState';
import Pagination from '../components/CatalogPage/Pagination/Pagination';
import PlantFilters from '../components/CatalogPage/PlantFilters/PlantFilters';
import PlantList from '../components/CatalogPage/PlantsList/PlantsList';
import css from './page.module.css';
export default function CatalogPage() {
  return (
    <main className={css.main} data-layout="catalog">
      <div className={css.mainWrapper}>
        <CatalogIntro />
        <div className={css.catalogContent}>
          <PlantFilters />
          <div className={css.plantsContent}>
            <PlantList />
            <Pagination />
            <EmptyState />
          </div>
        </div>
      </div>
    </main>
  );
}
