import css from './page.module.css';
import MyPlants from '../components/GardenPage/MyPlants/MyPlants';
import UserCard from '../components/GardenPage/UserCard/UserCard';
export default function Page() {
  return (
    <main className={css.main} data-layout="garden">
      <MyPlants />
      <UserCard />
    </main>
  );
}
