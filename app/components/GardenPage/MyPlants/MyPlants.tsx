'use client';
import { getPlants } from '@/lib/api/garden';
import css from './MyPlants.module.css';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { GardenFilter } from '@/types/plant';
import toast from 'react-hot-toast';
import { formatDate } from '@/lib/api/utils/formatDate';
import EmptyState from './EmptyState/EmptyState';
import { useQuery } from '@tanstack/react-query';
import Loader from '../../common/Loader/Loader';
export default function MyPlants() {
  const [activeFilter, setActiveFilter] = useState<GardenFilter>('all');

  const {
    data: plants = [],
    error,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['plants', activeFilter],
    queryFn: () => getPlants(activeFilter),
  });
  const handleFilterChange = (filter: GardenFilter) => {
    setActiveFilter(filter);
  };

  useEffect(() => {
    if (isError) {
      toast.error("Couldn't load plants. Try again");
    }
  }, [isError, error]);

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
              <button
                type="button"
                aria-pressed={activeFilter === 'all'}
                onClick={() => handleFilterChange('all')}
                className={`${css.tabBtn} ${activeFilter === 'all' ? css.active : ''}`}
              >
                All plants
              </button>
            </li>
            <li className={css.tabsFiltersItem}>
              <button
                type="button"
                aria-pressed={activeFilter === 'today'}
                onClick={() => handleFilterChange('today')}
                className={`${css.tabBtn} ${activeFilter === 'today' ? css.active : ''}`}
              >
                Need water today
              </button>
            </li>
            <li className={css.tabsFiltersItem}>
              <button
                type="button"
                aria-pressed={activeFilter === 'soon'}
                onClick={() => handleFilterChange('soon')}
                className={`${css.tabBtn} ${activeFilter === 'soon' ? css.active : ''}`}
              >
                Need care soon
              </button>
            </li>
          </ul>
        </header>
        <ul className={css.myPlantsList}>
          {isLoading && <Loader />}
          {!isLoading &&
            plants.length > 0 &&
            plants.map(plant => (
              <li key={plant._id} className={css.myPlantsItem}>
                <div className={css.imgWrapper}>
                  <Image
                    src={plant.photoUrl}
                    fill
                    alt={plant.nickname}
                    className={css.image}
                  />
                </div>
                <div className={css.plantDetails}>
                  <div className={css.plantDetailsInfo}>
                    <div className={css.namesWrapper}>
                      <h3 className={css.commonName}>{plant.nickname}</h3>
                      <span className={css.scientificName}>
                        {plant.speciesName}
                      </span>
                    </div>
                    <div className={css.healthBadge}>
                      <span className={css.healthBadgeText}>
                        {plant.healthStatus.charAt(0).toUpperCase() +
                          plant.healthStatus.slice(1).replace('_', ' ')}
                      </span>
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
                    Next watering: {formatDate(plant.nextWateringAt)}
                  </div>
                  <button type="button" className={css.markBtn}>
                    Mark as watered
                  </button>
                </div>
              </li>
            ))}
          {!isLoading && !isError && plants.length === 0 && <EmptyState />}
        </ul>
      </div>
    </section>
  );
}
