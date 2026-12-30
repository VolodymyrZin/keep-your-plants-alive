import CatalogIntro from '../components/CatalogPage/CatalogIntro/CatalogIntro';
import EmptyState from '../components/CatalogPage/EmptyStatePage/EmptyState/EmptyState';
import Pagination from '../components/CatalogPage/Pagination/Pagination';
import PlantFilters from '../components/CatalogPage/PlantFilters/PlantFilters';
import PlantList from '../components/CatalogPage/PlantsList/PlantsList';
import CatalogClient from './CatalogClient';
import css from './page.module.css';
export default function CatalogPage() {
  return (
    <main className={css.main} data-layout="catalog">
      <div className={css.mainWrapper}>
        <CatalogClient />
        {/* <div className={css.catalogContent}> */}
        {/* <div className={css.plantsContent}></div> */}
        {/* </div> */}
      </div>
    </main>
  );
}
