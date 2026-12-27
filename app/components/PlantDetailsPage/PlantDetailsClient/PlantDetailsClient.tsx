'use client';
import { useQuery } from '@tanstack/react-query';
import css from './PlantDetailsClient.module.css';
import { getPlantById } from '@/lib/api/catalog';
import Loader from '../../common/Loader/Loader';
import toast from 'react-hot-toast';
import { useEffect } from 'react';
import HeroPhoto from '../HeroPhoto/HeroPhoto';
import Names from '../Names/Names';
import Description from '../Description/Description';
import AddToGardenBtn from '../AddToGardenBtn/AddToGardenBtn';
import QuickFacts from '../QuickFacts/QuickFacts';
import GrowthStory from '../GrowthStory/GrowthStory';
import { formatEnumValue } from '@/app/utils/formatEnumValue';
import { capitalizeFirstChar } from '@/app/utils/capitalizeFirstChar';
export interface PlantDetailsClientProps {
  id: string;
}
export default function PlantDetailsClient({ id }: PlantDetailsClientProps) {
  const { isLoading, isError, data } = useQuery({
    queryKey: ['catalogPlant', id],
    queryFn: () => getPlantById(id),
  });
  useEffect(() => {
    if (isError) {
      toast.error('something happened');
    }
  }, [isError]);
  if (isLoading) {
    return <Loader />;
  }
  if (!data) {
    return null;
  }
  return (
    <main className={css.main}>
      <div className={css.plantOverview}>
        <HeroPhoto photoUrl={data.photoUrl} />
        <div className={css.plantInfo}>
          <Names
            commonName={data.commonName}
            scientificName={data.scientificName}
          />
          <Description description={data.description} />
          <AddToGardenBtn speciesId={data._id} />
        </div>
      </div>
      <QuickFacts
        light={formatEnumValue(data.light)}
        wateringFrequencyDays={data.wateringFrequencyDays}
        temperatureMin={data.temperatureMin}
        temperatureMax={data.temperatureMax}
        humidity={capitalizeFirstChar(data.humidity)}
        soilType={capitalizeFirstChar(data.soilType)}
        toxicToPets={data.toxicToPets}
      />
      <GrowthStory />
    </main>
  );
}
