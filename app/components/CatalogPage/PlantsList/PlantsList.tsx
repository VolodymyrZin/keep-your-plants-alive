import Link from 'next/link';
import css from './PlantsList.module.css';
import Image from 'next/image';
import { IconArrowRight } from '@tabler/icons-react';
export default function PlantsList() {
  return (
    <section className={css.plantsListSection}>
      <div className="container">
        <ul className={css.plantsList}>
          <li className={css.plantsListItem}>
            <div className={css.imageWrapper}>
              <span className={css.difficultyBadge}>Medium</span>
              <Image
                src="/images/plant.avif"
                width={335}
                height={335}
                alt="Plant image"
                className={css.image}
              />
            </div>
            <div className={css.plantInfo}>
              <div className={css.plantInfoWrapper}>
                <h3 className={css.plantTitle}>Calathea</h3>
                <div className={css.iconsWrapper}>
                  <svg width={17} height={17}>
                    <use href="/sprite.svg#icon-full_sun" />
                  </svg>
                  <svg width={17} height={17}>
                    <use href="/sprite.svg#icon-droplet" />
                  </svg>
                </div>
              </div>
              <span className={css.plantText}>Calathea orbifolia</span>
              <Link href={`/catalog/1`} className={css.plantDetails}>
                Intricate
                <IconArrowRight stroke={2} />
              </Link>
            </div>
          </li>
          <li className={css.plantsListItem}>
            {' '}
            <div className={css.imageWrapper}>
              <span className={css.difficultyBadge}>Medium</span>
              <Image
                src="/images/plant.avif"
                width={335}
                height={335}
                alt="Plant image"
                className={css.image}
              />
            </div>
            <div className={css.plantInfo}>
              <div className={css.plantInfoWrapper}>
                <h3 className={css.plantTitle}>Calathea</h3>
                <div className={css.iconsWrapper}>
                  <svg width={17} height={17}>
                    <use href="/sprite.svg#icon-full_sun" />
                  </svg>
                  <svg width={17} height={17}>
                    <use href="/sprite.svg#icon-droplet" />
                  </svg>
                </div>
              </div>
              <span className={css.plantText}>Calathea orbifolia</span>
              <Link href={`/catalog/`} className={css.plantDetails}>
                Intricate
                <IconArrowRight stroke={2} />
              </Link>
            </div>
          </li>
          <li className={css.plantsListItem}>
            {' '}
            <div className={css.imageWrapper}>
              <span className={css.difficultyBadge}>Medium</span>
              <Image
                src="/images/plant.avif"
                width={335}
                height={335}
                alt="Plant image"
                className={css.image}
              />
            </div>
            <div className={css.plantInfo}>
              <div className={css.plantInfoWrapper}>
                <h3 className={css.plantTitle}>Calathea</h3>
                <div className={css.iconsWrapper}>
                  <svg width={17} height={17}>
                    <use href="/sprite.svg#icon-full_sun" />
                  </svg>
                  <svg width={17} height={17}>
                    <use href="/sprite.svg#icon-droplet" />
                  </svg>
                </div>
              </div>
              <span className={css.plantText}>Calathea orbifolia</span>
              <Link href={`/catalog/`} className={css.plantDetails}>
                Intricate
                <IconArrowRight stroke={2} />
              </Link>
            </div>
          </li>
          <li className={css.plantsListItem}>
            <div className={css.imageWrapper}>
              <span className={css.difficultyBadge}>Medium</span>
              <Image
                src="/images/plant.avif"
                width={335}
                height={335}
                alt="Plant image"
                className={css.image}
              />
            </div>
            <div className={css.plantInfo}>
              <div className={css.plantInfoWrapper}>
                <h3 className={css.plantTitle}>Calathea</h3>
                <div className={css.iconsWrapper}>
                  <svg width={17} height={17}>
                    <use href="/sprite.svg#icon-full_sun" />
                  </svg>
                  <svg width={17} height={17}>
                    <use href="/sprite.svg#icon-droplet" />
                  </svg>
                </div>
              </div>
              <span className={css.plantText}>Calathea orbifolia</span>
              <Link href={`/catalog/`} className={css.plantDetails}>
                Intricate
                <IconArrowRight stroke={2} />
              </Link>
            </div>
          </li>
          <li className={css.plantsListItem}>
            {' '}
            <div className={css.imageWrapper}>
              <span className={css.difficultyBadge}>Medium</span>
              <Image
                src="/images/plant.avif"
                width={335}
                height={335}
                alt="Plant image"
                className={css.image}
              />
            </div>
            <div className={css.plantInfo}>
              <div className={css.plantInfoWrapper}>
                <h3 className={css.plantTitle}>Calathea</h3>
                <div className={css.iconsWrapper}>
                  <svg width={17} height={17}>
                    <use href="/sprite.svg#icon-full_sun" />
                  </svg>
                  <svg width={17} height={17}>
                    <use href="/sprite.svg#icon-droplet" />
                  </svg>
                </div>
              </div>
              <span className={css.plantText}>Calathea orbifolia</span>
              <Link href={`/catalog/`} className={css.plantDetails}>
                Intricate
                <IconArrowRight stroke={2} />
              </Link>
            </div>
          </li>
          <li className={css.plantsListItem}>
            {' '}
            <div className={css.imageWrapper}>
              <span className={css.difficultyBadge}>Medium</span>
              <Image
                src="/images/plant.avif"
                width={335}
                height={335}
                alt="Plant image"
                className={css.image}
              />
            </div>
            <div className={css.plantInfo}>
              <div className={css.plantInfoWrapper}>
                <h3 className={css.plantTitle}>Calathea</h3>
                <div className={css.iconsWrapper}>
                  <svg width={17} height={17}>
                    <use href="/sprite.svg#icon-full_sun" />
                  </svg>
                  <svg width={17} height={17}>
                    <use href="/sprite.svg#icon-droplet" />
                  </svg>
                </div>
              </div>
              <span className={css.plantText}>Calathea orbifolia</span>
              <Link href={`/catalog/`} className={css.plantDetails}>
                Intricate
                <IconArrowRight stroke={2} />
              </Link>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
