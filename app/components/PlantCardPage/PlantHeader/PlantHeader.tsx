'use client';
import { useQuery } from '@tanstack/react-query';
import css from './PlantHeader.module.css';
import Image from 'next/image';
import Link from 'next/link';
import { getPlantById } from '@/lib/api/garden';
import Loader from '../../common/Loader/Loader';
import { useEffect } from 'react';
import toast from 'react-hot-toast';
import { capitalizeFirstChar } from '@/app/utils/capitalizeFirstChar';
export interface PlantHeaderProps {
  id: string;
}

export default function PlantHeader({ id }: PlantHeaderProps) {
  const { data, isError, isLoading } = useQuery({
    queryKey: ['plant', id],
    queryFn: () => getPlantById(id),
  });
  useEffect(() => {
    if (isError) {
      toast.error('Error happened during loading the plant. Try again');
    }
  }, [isError]);
  return (
    <>
      {isLoading && <Loader />}
      {data && !isError && !isLoading ? (
        <section className={css.plantHeaderSection}>
          <div className="container">
            <div className={css.imgWrapper}>
              <Image
                src={data.photoUrl ?? '/images/plant.avif'}
                fill
                alt={data.nickname ?? 'Plant image'}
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
                        &gt; {capitalizeFirstChar(data.nickname)}
                      </span>
                    </li>
                  </ul>
                </nav>
                <h1 className={css.plantName}>
                  {capitalizeFirstChar(data.nickname)}
                </h1>
                <p className={css.plantLatinName}>
                  {capitalizeFirstChar(data.speciesName)}
                </p>
                <ul className={css.plantMetaList}>
                  <li className={css.plantMetaItem}>
                    <svg width={18} height={18} className={css.metaIcon}>
                      <use href="/sprite.svg#icon-window" />
                    </svg>
                    <span className={css.metaValue}>
                      In the {data.location}
                    </span>
                  </li>
                  <li className={css.plantMetaItem}>
                    <svg width={18} height={20} className={css.metaIcon}>
                      <use href="/sprite.svg#icon-calendar" />
                    </svg>
                    <span className={css.metaValue}>
                      Since{' '}
                      {new Date(data.acquiredAt).toLocaleDateString('en-US', {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </span>
                  </li>
                  <li className={css.plantMetaItem}>
                    <svg width={16} height={20} className={css.metaIcon}>
                      <use href="/sprite.svg#icon-drop" />
                    </svg>
                    <span className={css.metaValue}>
                      Water every {data.wateringFrequencyDays} days
                    </span>
                  </li>
                </ul>
              </div>
              <ul className={css.wateringDataList}>
                <li className={css.wateringDataItem}>
                  <h3 className={css.wateringDataTitle}>LAST WATERED</h3>
                  <p className={css.wateringDataText}>
                    {data && data.wateringLogs.length > 0
                      ? Math.floor(
                          (new Date().getTime() -
                            new Date(
                              data.wateringLogs[0]?.wateredAt
                            ).getTime()) /
                            1000 /
                            3600 /
                            24
                        ) +
                        ' ' +
                        'days ago'
                      : 'Not watered yet'}
                  </p>
                </li>
                <li className={css.wateringDataItem}>
                  <h3 className={css.wateringDataTitle}>MOISTURE LEVEL</h3>
                  <div className={css.moistureBar}>
                    <div className={css.moistureProgress} />
                  </div>
                  <p className={`${css.wateringDataText} ${css.small}`}>
                    Optimal
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </section>
      ) : (
        ''
      )}
    </>
  );
}
