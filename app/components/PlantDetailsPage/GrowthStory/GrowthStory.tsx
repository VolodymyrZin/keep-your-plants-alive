import css from './GrowthStory.module.css';
export default function GrowthStory() {
  return (
    <section className={css.growthStorySection}>
      <div className="container">
        <h2 className={css.growthStoryTitle}>A Legacy of Growth</h2>
        <p className={css.growthStoryText}>
          In its natural habitat, the Monstera deliciosa is an epiphytic
          climber, using aerial roots to anchor itself to larger trees and reach
          for the canopy. In the home, it requires a moss pole or trellis to
          truly thrive and show its potential. The &apos;delicious&apos; part of
          its name comes from the rare, corn-like fruit it produces in the wild,
          which is said to taste like a combination of pineapple and banana.
        </p>
      </div>
    </section>
  );
}
