import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react';
import css from './Pagination.module.css';
export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}
export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  const pages = Array.from(
    { length: Math.min(3, totalPages) },
    (_, index) => index + 1
  );
  return (
    <section className={css.paginationSection}>
      <div className="container">
        <ul className={css.paginationList}>
          <li className={css.paginationItem}>
            <button
              type="button"
              aria-label="Previous page"
              className={css.paginationBtn}
            >
              <IconChevronLeft stroke={2} size={18} />
            </button>
          </li>
          {totalPages <= 3 ? (
            pages.map(page => (
              <li key={page} className={css.paginationItem}>
                <button
                  type="button"
                  onClick={() => onPageChange(page)}
                  aria-current={currentPage === page ? 'page' : undefined}
                  className={`${css.paginationBtn} ${currentPage === page ? css.activePage : ''}`}
                >
                  {page}
                </button>
              </li>
            ))
          ) : (
            <>
              {pages.map(page => (
                <li key={page} className={css.paginationItem}>
                  <button
                    type="button"
                    aria-current={currentPage === page ? 'page' : undefined}
                    className={`${css.paginationBtn} ${currentPage === page ? css.activePage : ''}`}
                  >
                    {page}
                  </button>
                </li>
              ))}
              <li className={css.paginationItem}>...</li>

              <li className={css.paginationItem}>
                <button
                  type="button"
                  className={`${css.paginationBtn} ${currentPage === totalPages ? css.activePage : ''}`}
                >
                  {totalPages}
                </button>
              </li>
            </>
          )}
          <li className={css.paginationItem}>
            <button
              type="button"
              aria-label="Next page"
              className={css.paginationBtn}
            >
              <IconChevronRight stroke={2} size={18} />
            </button>
          </li>
        </ul>
      </div>
    </section>
  );
}
