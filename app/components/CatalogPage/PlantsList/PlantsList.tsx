'use client';
import Link from 'next/link';
import css from './PlantsList.module.css';
import Image from 'next/image';
import { IconArrowRight } from '@tabler/icons-react';
import { useQuery } from '@tanstack/react-query';
import { getPlants } from '@/lib/api/catalog';
import { useSearchParams } from 'next/navigation';
import type {
  DifficultyType,
  LightType,
  PlantsCatalogParams,
  SortByType,
  ToxicToPets,
  WateringFrequencyType,
} from '@/types/plant';
import EmptyState from '../EmptyStatePage/EmptyState/EmptyState';
import Loader from '../../common/Loader/Loader';
import { useEffect } from 'react';
import toast from 'react-hot-toast';
import { capitalizeFirstChar } from '@/app/utils/capitalizeFirstChar';

export default function PlantsList() {
  const searchParams = useSearchParams();
  const copySearchParams = new URLSearchParams(searchParams.toString());

  const page = Number(copySearchParams.get('page') ?? 1);
  const limit = Number(copySearchParams.get('limit') ?? 12);
  const search = copySearchParams.get('search') ?? undefined;
  const light = (copySearchParams.get('light') as LightType) || undefined;
  const wateringFrequency =
    (copySearchParams.get('wateringFrequency') as WateringFrequencyType) ||
    undefined;
  const toxicToPets =
    copySearchParams.get('toxicToPets') !== null
      ? copySearchParams.get('toxicToPets') === 'true'
        ? true
        : false
      : undefined;
  const difficulty =
    (copySearchParams.get('difficulty') as DifficultyType) || undefined;
  const sortBy = (copySearchParams.get('sortBy') as SortByType) || undefined;
  const allowedLights: LightType[] = [
    'full_sun',
    'bright_indirect',
    'low_light',
  ];

  const allowedWateringFrequencies: WateringFrequencyType[] = [
    'daily',
    'weekly',
    'bi_weekly',
    'monthly',
  ];

  const allowedDifficulties: DifficultyType[] = ['easy', 'medium', 'hard'];

  const allowedSortOptions: SortByType[] = ['difficulty', 'popularity'];
  const params: PlantsCatalogParams = {
    page,
    limit,
    search,
    light: light && allowedLights.includes(light) ? light : undefined,
    wateringFrequency:
      wateringFrequency &&
      allowedWateringFrequencies.includes(wateringFrequency)
        ? wateringFrequency
        : undefined,
    toxicToPets,
    difficulty:
      difficulty && allowedDifficulties.includes(difficulty)
        ? difficulty
        : undefined,
    sortBy: sortBy && allowedSortOptions.includes(sortBy) ? sortBy : undefined,
  };

  const {
    data: { plants, totalPages, currentPage, totalItems } = {
      plants: [],
      totalPages: 0,
      currentPage: 1,
      totalItems: 0,
    },
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['plants', params],
    queryFn: () => getPlants(params),
  });
  useEffect(() => {
    if (isError) toast.error('Error happened during loading plants');
  }, [isError]);
  return (
    <section className={css.plantsListSection}>
      <div className="container">
        {isLoading && <Loader />}
        {!isLoading && !isError && plants.length === 0 && <EmptyState />}
        {!isLoading && !isError && plants.length > 0 && (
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
        )}
      </div>
    </section>
  );
}
