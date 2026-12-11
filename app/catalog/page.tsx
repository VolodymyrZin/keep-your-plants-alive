import CatalogIntro from '../components/CatalogPage/CatalogIntro/CatalogIntro';
import Pagination from '../components/CatalogPage/Pagination/Pagination';
import PlantFilters from '../components/CatalogPage/PlantFilters/PlantFilters';
import PlantList from '../components/CatalogPage/PlantsList/PlantsList';
import css from './page.module.css';
export default function CatalogPage() {
  return (
    <main className={css.main}>
      <CatalogIntro />
      <PlantFilters />
      <PlantList />
      <Pagination />
    </main>
  );
}
