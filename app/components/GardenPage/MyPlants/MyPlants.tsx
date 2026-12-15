import EmptyState from './EmptyState/EmptyState';
import css from './MyPlants.module.css';
import Image from 'next/image';
export default function MyPlants() {
  return (
    <section className={css.myPlantsSection}>
      <div className="container">
        <header className={css.myPlantsHeader}>
          <div className={css.myPlantsInfo}>
            <h2 className={css.myPlantsTitle}>My plants</h2>
            <button type="button" className={css.addPlantBtn}>
              + Add plant
            </button>
          </div>
          <ul className={css.tabsFiltersList}>
            <li className={css.tabsFiltersItem}>
              <button type="button" className={css.tabBtn}>
                All plants
              </button>
            </li>
            <li className={css.tabsItem}>
              <button type="button" className={css.tabBtn}>
                Need water today
              </button>
            </li>
            <li className={css.tabsItem}>
              <button type="button" className={css.tabBtn}>
                Need care soon
              </button>
            </li>
          </ul>
        </header>
        <ul className={css.myPlantsList}>
          <li className={css.myPlantsItem}>
            <div className={css.imgWrapper}>
              <Image
                src="/images/plant.avif"
                fill
                alt="Plant image"
                className={css.image}
              />
            </div>
            <div className={css.plantDetails}>
              <div className={css.plantDetailsInfo}>
                <div className={css.namesWrapper}>
                  <h3 className={css.commonName}>Phyllis</h3>
                  <span className={css.scientificName}>
                    Philodendron Brasil
                  </span>
                </div>
                <div className={css.healthBadge}>
                  <span className={css.healthBadgeText}>Healthy</span>
                </div>
              </div>
              <div className={css.nextWateringWrapper}>
                <svg
                  width={10}
                  height={12}
                  aria-hidden="true"
                  className={css.dropIcon}
                >
                  <use href="sprite.svg#icon-drop" />
                </svg>
                Next watering: Oct 24
              </div>
              <button type="button" className={css.markBtn}>
                Mark as watered
              </button>
            </div>
          </li>
          <li className={css.myPlantsItem}>
            <div className={css.imgWrapper}>
              <Image
                src="/images/plant.avif"
                fill
                alt="Plant image"
                className={css.image}
              />
            </div>
            <div className={css.plantDetails}>
              <div className={css.plantDetailsInfo}>
                <div className={css.namesWrapper}>
                  <h3 className={css.commonName}>Phyllis</h3>
                  <span className={css.scientificName}>
                    Philodendron Brasil
                  </span>
                </div>
                <div className={css.healthBadge}>
                  <span className={css.badgeText}>Healthy</span>
                </div>
              </div>
              <div className={css.nextWateringWrapper}>
                <svg
                  width={10}
                  height={12}
                  aria-hidden="true"
                  className={css.dropIcon}
                >
                  <use href="sprite.svg#icon-drop" />
                </svg>
                Next watering: Oct 24
              </div>
              <button type="button" className={`${css.markBtn} ${css.brown}`}>
                Mark as watered
              </button>
            </div>
          </li>
          <li className={css.myPlantsItem}>
            <div className={css.imgWrapper}>
              <Image
                src="/images/plant.avif"
                fill
                alt="Plant image"
                className={css.image}
              />
            </div>
            <div className={css.plantDetails}>
              <div className={css.plantDetailsInfo}>
                <div className={css.namesWrapper}>
                  <h3 className={css.commonName}>Phyllis</h3>
                  <span className={css.scientificName}>
                    Philodendron Brasil
                  </span>
                </div>
                <div className={css.healthBadge}>
                  <span className={css.badgeText}>Healthy</span>
                </div>
              </div>
              <div className={css.nextWateringWrapper}>
                <svg
                  width={10}
                  height={12}
                  aria-hidden="true"
                  className={css.dropIcon}
                >
                  <use href="sprite.svg#icon-drop" />
                </svg>
                Next watering: Oct 24
              </div>
              <button type="button" className={css.markBtn}>
                Mark as watered
              </button>
            </div>
          </li>
        </ul>
        {/* <EmptyState /> */}
      </div>
    </section>
  );
}
