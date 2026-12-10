import css from './FeatureCards.module.css';
import {
  IconCalendarMonth,
  IconPlant,
  IconZoomCheck,
} from '@tabler/icons-react';
export default function FeatureCards() {
  return (
    <section className={css.featureSection}>
      <div className="container">
        <h2 className="visuallyHidden">Plant care features</h2>
        <ul className={css.featureList}>
          <li className={css.featureItem}>
            <div className={`${css.iconWrapper} ${css.blueIcon}`}>
              <IconZoomCheck stroke={2} size={24} aria-hidden="true" />
            </div>
            <h3 className={css.featureItemTitle}>Find your plant</h3>
            <p className={css.featureItemText}>
              Browse a comprehensive catalog of houseplants and discover species
              that match your specific home lighting and humidity conditions
              perfectly.
            </p>
          </li>
          <li className={css.featureItem}>
            <div className={`${css.iconWrapper} ${css.redIcon}`}>
              <IconCalendarMonth stroke={2} size={24} aria-hidden="true" />
            </div>
            <h3 className={css.featureItemTitle}>Schedule care</h3>
            <p className={css.featureItemText}>
              Set a customized watering rhythm for every individual plant.
              Receive gentle reminders and stop guessing when your green friends
              need a drink.
            </p>
          </li>
          <li className={css.featureItem}>
            <div className={`${css.iconWrapper} ${css.greenIcon}`}>
              <IconPlant stroke={2} size={24} aria-hidden="true" />
            </div>
            <h3 className={css.featureItemTitle}>Track growth</h3>
            <p className={css.featureItemText}>
              Log every watering and misting session. Watch your care streak
              grow alongside your plants and keep a digital diary of their
              beautiful progress.
            </p>
          </li>
        </ul>
      </div>
    </section>
  );
}
