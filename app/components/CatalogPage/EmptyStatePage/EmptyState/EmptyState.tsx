import { IconFilter2, IconSearch, IconX } from '@tabler/icons-react';
import css from './EmptyState.module.css';
import Image from 'next/image';
export interface EmptyStateProps {
  clearFilters: () => void;
}
export default function EmptyState({clearFilters}: EmptyStateProps) {
  return (
    <section className={css.emptyStateSection}>
      <div className="container">
        <div className={css.wrapper}>
          <div className={css.header}>
            <div className={css.headerWrapper}>
              <h1 className={css.title}>Plant Catalog</h1>
              <p className={css.text}>
                Discover the perfect companion for your living space from our
                curated botanical collection.
              </p>
            </div>
            <div className={css.inputWrapper}>
              <IconSearch
                stroke={2}
                size={20}
                color="#727974"
                aria-hidden="true"
                className={css.iconSearch}
              />
              <input
                type="text"
                placeholder="Search plants..."
                className={css.searchInput}
              />
              <button type="button" className={css.filtersBtn}>
                <IconFilter2 stroke={2} size={20} />
                Filters
              </button>
            </div>
          </div>
          <div className={css.filtersWrapper}>
            <ul className={css.filtersList}>
              <li className={css.filtersItem}>
                Low Light
                <IconX stroke={2} size={16} />
              </li>
              <li className={css.filtersItem}>
                Pet Friendly <IconX stroke={2} size={16} />
              </li>
            </ul>
            <button type="button" className={css.clearAllBtn}>
              Clear all
            </button>
          </div>
          <div className={css.imageWrapper}>
            <Image
              src="/images/empty-state-catalog.avif"
              fill
              alt="Empty state image"
              className={css.image}
            />
          </div>
          <div className={css.messageWrapper}>
            <h2 className={css.messageTitle}>No plants match your criteria</h2>
            <p className={css.messageText}>
              Try adjusting the filters or clearing the search to find your next
              green companion.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className={css.clearFiltersBtn}
            >
              Clear filters
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
