import css from './page.module.css';
import HeroPhoto from '@/app/components/PlantDetailsPage/HeroPhoto/HeroPhoto';
import Names from '@/app/components/PlantDetailsPage/Names/Names';
import Description from '@/app/components/PlantDetailsPage/Description/Description';
import QuickFacts from '@/app/components/PlantDetailsPage/QuickFacts/QuickFacts';
import AddToGardenBtn from '@/app/components/PlantDetailsPage/AddToGardenBtn/AddToGardenBtn';
import GrowthStory from '@/app/components/PlantDetailsPage/GrowthStory/GrowthStory';
export default function Page() {
  return (
    <main className={css.main}>
      <div className={css.plantOverview}>
        <HeroPhoto />
        <div className={css.plantInfo}>
          <Names />
          <Description />
          <AddToGardenBtn />
        </div>
      </div>
      <QuickFacts />
      <GrowthStory />
    </main>
  );
}
