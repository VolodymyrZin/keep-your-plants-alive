'use client';
import { getPlants, waterPlant } from '@/lib/api/garden';
import css from './MyPlants.module.css';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { GardenFilter, Plant } from '@/types/plant';
import toast from 'react-hot-toast';
import { formatDate } from '@/app/utils/formatDate';
import EmptyState from './EmptyState/EmptyState';
import {
  useQuery,
  useMutation,
  QueryClient,
  useQueryClient,
} from '@tanstack/react-query';
import Loader from '../../common/Loader/Loader';
import { useModalStore } from '@/store/modalStore';
import Link from 'next/link';
export default function MyPlants() {
  const [activeFilter, setActiveFilter] = useState<GardenFilter>('all');
  const openModal = useModalStore(state => state.openModal);

  const {
    data: plants = [],
    error,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['plants', activeFilter],
    queryFn: () => getPlants(activeFilter),
  });
  const queryClient = useQueryClient();

  const { isPending, mutate } = useMutation({
    mutationFn: waterPlant,
    onSuccess: (data, plantId) => {
      toast.success('Watering logged, nextWateringAt updated');
      queryClient.invalidateQueries({ queryKey: ['userStats'] });
      queryClient.setQueryData<Plant[]>(['plants', activeFilter], old =>
        old?.map(plant =>
          plant._id === plantId
            ? { ...plant, nextWateringAt: data.nextWateringAt }
            : plant
        )
      );
    },
    onError: (error, plantId, context) => {
      if (context?.previousPlants) {
        queryClient.setQueryData<Plant[]>(
          ['plants', activeFilter],
          context.previousPlants
        );
      }
      toast.error("Couldn't save. Try again");
    },
    onMutate: async (plantId: string) => {
      await queryClient.cancelQueries({ queryKey: ['plants', activeFilter] });
      const previousPlants = queryClient.getQueryData<Plant[]>([
        'plants',
        activeFilter,
      ]);
      queryClient.setQueryData<Plant[]>(['plants', activeFilter], old =>
        old?.map(plant =>
          plant._id === plantId
            ? {
                ...plant,
                nextWateringAt: new Date(
                  Date.now() + plant.wateringFrequencyDays * 24 * 60 * 60 * 1000
                ).toISOString(),
              }
            : plant
        )
      );
      return { previousPlants };
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: ['plants'] }),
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
            <button
              type="button"
              onClick={() => openModal('addPlant')}
              className={css.addPlantBtn}
            >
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
                <Link href={`/garden/${plant._id}`}>
                  <div className={css.imgWrapper}>
                    <Image
                      src={plant.photoUrl}
                      fill
                      sizes=""
                      loading="eager"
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
                  </div>
                </Link>
                <button
                  type="button"
                  disabled={isPending}
                  onClick={() => {
                    console.log('clicked', plant._id);
                    mutate(plant._id);
                  }}
                  className={css.markBtn}
                >
                  Mark as watered
                </button>
              </li>
            ))}
          {!isLoading && !isError && plants.length === 0 && <EmptyState />}
        </ul>
      </div>
    </section>
  );
}
