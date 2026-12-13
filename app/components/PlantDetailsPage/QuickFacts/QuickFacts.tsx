import css from './QuickFacts.module.css';
export default function QuickFacts() {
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
            <span className={css.itemText}>Bright Indirect</span>
          </li>
          <li className={css.quickFactsItem}>
            <svg width={25} height={25} className={css.itemIcon}>
              <use href="/sprite.svg#icon-watering" />
            </svg>
            <h3 className={css.itemTitle}>WATERING</h3>
            <span className={css.itemText}>Every 7 days</span>
          </li>
          <li className={css.quickFactsItem}>
            <svg width={25} height={25} className={css.itemIcon}>
              <use href="/sprite.svg#icon-temperature" />
            </svg>
            <h3 className={css.itemTitle}>TEMPERATURE</h3>
            <span className={css.itemText}>18°C – 27°C</span>
          </li>
          <li className={css.quickFactsItem}>
            <svg width={25} height={25} className={css.itemIcon}>
              <use href="/sprite.svg#icon-humidity" />
            </svg>
            <h3 className={css.itemTitle}>HUMIDITY</h3>
            <span className={css.itemText}>Medium to high</span>
          </li>
          <li className={css.quickFactsItem}>
            <svg width={25} height={25} className={css.itemIcon}>
              <use href="/sprite.svg#icon-soil" />
            </svg>
            <h3 className={css.itemTitle}>SOIL</h3>
            <span className={css.itemText}>Well-draining potting mix</span>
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
              Toxic to pets
            </span>
          </li>
        </ul>
      </div>
    </section>
  );
}
