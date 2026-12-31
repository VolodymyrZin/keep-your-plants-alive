'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import Pagination from '../components/CatalogPage/Pagination/Pagination';
import PlantsList from '../components/CatalogPage/PlantsList/PlantsList';
import css from './CatalogClient.module.css';
import {
  DifficultyType,
  LightType,
  PlantsCatalogParams,
  SortByType,
  WateringFrequencyType,
} from '@/types/plant';
import { useQuery } from '@tanstack/react-query';
import { getPlants } from '@/lib/api/catalog';
import EmptyState from '../components/CatalogPage/EmptyStatePage/EmptyState/EmptyState';
import CatalogIntro from '../components/CatalogPage/CatalogIntro/CatalogIntro';
import Loader from '../components/common/Loader/Loader';
import PlantFilters from '../components/CatalogPage/PlantFilters/PlantFilters';
import { useEffect } from 'react';
import toast from 'react-hot-toast';

export default function CatalogClient() {
  const router = useRouter();
  const pathname = usePathname();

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
  const handleChoosePage = (page: number) => {
    const copySearchParams = new URLSearchParams(searchParams.toString());
    copySearchParams.set('page', String(page));
    const newUrl = `${pathname}?${copySearchParams.toString()}`;
    router.push(newUrl);
  };
  const handleClearFilters = () => {
    const resetSearchParams = new URLSearchParams();
    resetSearchParams.set('page', String(1));
    resetSearchParams.set('limit', String(limit));
    const resetUrl = `${pathname}?${resetSearchParams.toString()}`;
    router.push(resetUrl);
  };
  useEffect(() => {
    if (isError) {
      toast.error('Error happened during loading plants');
    }
  }, [isError]);
  return (
    <>
      {isLoading && <Loader />}
      {isError && <p className={css.attention}>Please, check connection!</p>}
      {!isLoading && !isError && plants.length === 0 && (
        <EmptyState clearFilters={handleClearFilters} />
      )}
      {!isLoading && !isError && plants.length > 0 && (
        <div className={css.catalogContent}>
          <CatalogIntro />
          <div className={css.plantsContent}>
            <PlantFilters />
            <PlantsList plants={plants} />
          </div>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handleChoosePage}
          />
        </div>
      )}
    </>
  );
}
