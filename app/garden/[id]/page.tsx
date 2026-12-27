import PlantHeader from '@/app/components/PlantCardPage/PlantHeader/PlantHeader';
import CareJournal from '@/app/components/PlantCardPage/CareJournal/CareJournal';
import QuickActions from '@/app/components/PlantCardPage/QuickActions/QuickActions';
import css from './page.module.css';
export interface PageProps {
  params: Promise<{ id: string }>;
}
export default async function Page({ params }: PageProps) {
  const { id } = await params;
  return (
    <main className={css.main}>
      <PlantHeader id={id} />
      <QuickActions id={id} />
      <CareJournal id={id} />
    </main>
  );
}
