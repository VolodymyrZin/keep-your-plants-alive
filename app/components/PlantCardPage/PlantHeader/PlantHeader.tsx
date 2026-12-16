import css from './PlantHeader.module.css';
import Image from 'next/image';
import Link from 'next/link';
export default function PlantHeader() {
  return (
    <section className={css.plantHeaderSection}>
      <div className="container">
        <div className={css.imgWrapper}>
          <Image
            src="/images/plant.avif"
            fill
            alt="Plant image"
            className={css.image}
          />
          <span className={css.badge}>
            <svg width={13} height={13} className={css.badgeIcon}>
              <use href="/sprite.svg#icon-leaf" />
            </svg>
            Healthy
          </span>
        </div>
        <div className={css.plantInfo}>
          <div className={css.contentWrapper}>
            <nav className={css.breadcrumbs}>
              <ul className={css.breadcrumbsList}>
                <li className={css.breadcrumbsItem}>
                  <Link href="/garden" className={css.breadcrumbsLink}>
                    My Garden
                  </Link>
                </li>
                <li className={css.breadcrumbsItem}>
                  <span className={`${css.breadcrumbsLink} ${css.current}`}>
                    &gt; Phyllis
                  </span>
                </li>
              </ul>
            </nav>
            <h1 className={css.plantName}>Phyllis</h1>
            <p className={css.plantLatinName}>Philodendron Brasil</p>
            <ul className={css.plantMetaList}>
              <li className={css.plantMetaItem}>
                <svg width={18} height={18} className={css.metaIcon}>
                  <use href="/sprite.svg#icon-window" />
                </svg>
                <span className={css.metaValue}>In the kitchen window</span>
              </li>
              <li className={css.plantMetaItem}>
                <svg width={18} height={20} className={css.metaIcon}>
                  <use href="/sprite.svg#icon-calendar" />
                </svg>
                <span className={css.metaValue}>Since April 2, 2024</span>
              </li>
              <li className={css.plantMetaItem}>
                <svg width={16} height={20} className={css.metaIcon}>
                  <use href="/sprite.svg#icon-drop" />
                </svg>
                <span className={css.metaValue}>Water every 7 days</span>
              </li>
            </ul>
          </div>
          <ul className={css.wateringDataList}>
            <li className={css.wateringDataItem}>
              <h3 className={css.wateringDataTitle}>LAST WATERED</h3>
              <p className={css.wateringDataText}>3 days ago</p>
            </li>
            <li className={css.wateringDataItem}>
              <h3 className={css.wateringDataTitle}>MOISTURE LEVEL</h3>
              <div className={css.moistureBar}>
                <div className={css.moistureProgress} />
              </div>
              <p className={`${css.wateringDataText} ${css.small}`}>Optimal</p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
