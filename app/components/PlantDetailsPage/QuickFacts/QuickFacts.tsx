import css from './QuickFacts.module.css';
export interface QuickFactsProps {
  light: string;
  wateringFrequencyDays: number;
  temperatureMin: number;
  temperatureMax: number;
  humidity: string;
  soilType: string;
  toxicToPets: boolean;
}
export default function QuickFacts({
  light,
  wateringFrequencyDays,
  temperatureMin,
  temperatureMax,
  humidity,
  soilType,
  toxicToPets,
}: QuickFactsProps) {
  return (
    <section className={css.quickFactsSection}>
      <div className="container">
        <h2 className={css.quickFactsTitle}>Care Requirements</h2>
        <ul className={css.quickFactsList}>
          <li className={css.quickFactsItem}>
            <svg width={25} height={25} className={css.itemIcon}>
              <use href="/sprite.svg#icon-sun" />
            </svg>
            <h3 className={css.itemTitle}>SUNLIGHT</h3>
            <span className={css.itemText}>{light}</span>
          </li>
          <li className={css.quickFactsItem}>
            <svg width={25} height={25} className={css.itemIcon}>
              <use href="/sprite.svg#icon-watering" />
            </svg>
            <h3 className={css.itemTitle}>WATERING</h3>
            <span className={css.itemText}>
              Every {wateringFrequencyDays} days
            </span>
          </li>
          <li className={css.quickFactsItem}>
            <svg width={25} height={25} className={css.itemIcon}>
              <use href="/sprite.svg#icon-temperature" />
            </svg>
            <h3 className={css.itemTitle}>TEMPERATURE</h3>
            <span className={css.itemText}>
              {temperatureMin}°C – {temperatureMax}°C
            </span>
          </li>
          <li className={css.quickFactsItem}>
            <svg width={25} height={25} className={css.itemIcon}>
              <use href="/sprite.svg#icon-humidity" />
            </svg>
            <h3 className={css.itemTitle}>HUMIDITY</h3>
            <span className={css.itemText}>{humidity}</span>
          </li>
          <li className={css.quickFactsItem}>
            <svg width={25} height={25} className={css.itemIcon}>
              <use href="/sprite.svg#icon-soil" />
            </svg>
            <h3 className={css.itemTitle}>SOIL</h3>
            <span className={css.itemText}>{soilType}</span>
          </li>
          <li className={`${css.quickFactsItem} ${css.atention}`}>
            <svg
              width={25}
              height={25}
              className={`${css.itemIcon} ${css.atention}`}
            >
              <use href="/sprite.svg#icon-atention" />
            </svg>
            <h3 className={`${css.itemTitle} ${css.atention}`}>PETS</h3>
            <span className={`${css.itemText} ${css.atention}`}>
              {toxicToPets ? 'Toxic to pets' : 'Safe for pets'}
            </span>
          </li>
        </ul>
      </div>
    </section>
  );
}
