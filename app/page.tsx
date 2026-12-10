import FeatureCards from './components/HomePage/FeatureCards/FeatureCards';
import HeroBanner from './components/HomePage/HeroBanner/HeroBanner';
import css from './page.module.css';
export default function HomePage() {
  return (
    <main className={css.main}>      
        <HeroBanner />
        <FeatureCards />
    </main>
  );
}
