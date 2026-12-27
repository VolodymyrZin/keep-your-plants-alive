'use client';
import { IconCirclePlus } from '@tabler/icons-react';
import css from './CareJournal.module.css';
import { useQuery } from '@tanstack/react-query';
import { getPlantById } from '@/lib/api/garden';
import { useEffect } from 'react';
import toast from 'react-hot-toast';
import Loader from '../../common/Loader/Loader';
export interface CareJournalProps {
  id: string;
}
export default function CareJournal({ id }: CareJournalProps) {
  const {
    data: cares,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['plant', id],
    queryFn: () => getPlantById(id),
  });
  useEffect(() => {
    if (isError) {
      toast.error('Error happened during loading care journal data. Try again');
    }
  }, [isError]);
  return (
    <section className={css.careJournalSection}>
      <div className="container">
        <div className={css.careJournalContent}>
          <div className={css.titleWrapper}>
            <h2 className={css.careTitle}>Care journal</h2>
            <button type="button" className={css.addEntryBtn}>
              <IconCirclePlus stroke={2} size={20} />
              Add entry
            </button>
          </div>
          {isLoading && <Loader />}
          {cares && !isError && !isLoading && cares.wateringLogs.length > 0 && (
            <ul className={css.careList}>
              {cares.wateringLogs.map(care => (
                <li key={care._id} className={css.careItem}>
                  <div className={css.careMain}>
                    <div className={css.iconWrapper}>
                      <svg
                        width={16}
                        height={20}
                        aria-hidden="true"
                        className={css.careIcon}
                      >
                        <use href="/sprite.svg#icon-drop-green" />
                      </svg>
                    </div>
                    <div className={css.careInfo}>
                      <span className={css.careDate}>
                        {new Date(care.wateredAt).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </span>
                      <span className={css.careAction}>Watered</span>
                    </div>
                  </div>
                  <span className={css.careStatus}>Routine</span>
                </li>
              ))}
            </ul>
          )}
          {cares && cares.wateringLogs && cares.wateringLogs.length === 0 && (
            <p className={css.careListEmpty}>
              Start logging care — your first action will appear here.
            </p>
          )}
          <button type="button" className={css.viewAllHistoryBtn}>
            View all history
          </button>
        </div>
      </div>
    </section>
  );
}
