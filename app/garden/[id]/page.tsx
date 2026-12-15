import PlantHeader from '@/app/components/PlantCardPage/PlantHeader/PlantHeader';
import CareJournal from '@/app/components/PlantCardPage/CareJournal/CareJournal';
import QuickActions from '@/app/components/PlantCardPage/QuickActions/QuickActions';
import css from './page.module.css';
export default function Page() {
  return (
    <main className={css.main}>
      <PlantHeader />
      <CareJournal />
      <QuickActions />
    </main>
  );
}
