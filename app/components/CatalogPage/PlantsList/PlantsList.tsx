'use client';
import Link from 'next/link';
import css from './PlantsList.module.css';
import Image from 'next/image';
import { IconArrowRight } from '@tabler/icons-react';
import type { PlantCatalogResponse } from '@/types/plant';
import { capitalizeFirstChar } from '@/app/utils/capitalizeFirstChar';
export interface PlantsListProps {
  plants: PlantCatalogResponse[];
}
export default function PlantsList({ plants }: PlantsListProps) {
  return (
    <section className={css.plantsListSection}>
      <div className="container">
        <ul className={css.plantsList}>
          {plants.map(plant => (
            <li key={plant._id} className={css.plantsListItem}>
              <div className={css.imageWrapper}>
                <span
                  className={`${css.difficultyBadge} ${plant.difficulty === 'medium' ? css.medium : plant.difficulty === 'hard' ? css.hard : ''}`}
                >
                  {capitalizeFirstChar(plant.difficulty)}
                </span>
                <Image
                  src={plant.photoUrl ? plant.photoUrl : '/images/plant.avif'}
                  fill
                  sizes="335"
                  alt={plant.commonName ? plant.commonName : 'Plant image'}
                  className={css.image}
                />
              </div>
              <div className={css.plantInfo}>
                <div className={css.plantInfoWrapper}>
                  <h3 className={css.plantTitle}>{plant.commonName}</h3>
                  <div className={css.iconsWrapper}>
                    <svg width={17} height={17}>
                      {plant.light === 'full_sun' && (
                        <use href="/sprite.svg#icon-full_sun" />
                      )}
                      {plant.light === 'bright_indirect' && (
                        <use href="/sprite.svg#icon-bright_indirect" />
                      )}
                      {plant.light === 'low_light' && (
                        <use href="/sprite.svg#icon-low_light" />
                      )}
                    </svg>
                    <svg width={17} height={17}>
                      <use href="/sprite.svg#icon-droplet" />
                    </svg>
                  </div>
                </div>
                <span className={css.plantText}>{plant.scientificName}</span>
                <Link
                  href={`/catalog/${plant._id}`}
                  className={css.plantDetails}
                >
                  Intricate
                  <IconArrowRight stroke={2} />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
