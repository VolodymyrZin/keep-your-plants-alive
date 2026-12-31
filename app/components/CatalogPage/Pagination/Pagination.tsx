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
  let startPage = Math.max(1, currentPage - 1);
  let endPage = Math.min(totalPages, currentPage + 1);
  if (currentPage <= 2 && totalPages > 3) {
    startPage = 1;
    endPage = 3;
  } else if (currentPage >= totalPages - 1 && totalPages > 3) {
    startPage = totalPages - 2;
    endPage = totalPages;
  }
  const pages = Array.from(
    { length: endPage - startPage + 1 },
    (_, index) => index + startPage
  );
  return (
    <section className={css.paginationSection}>
      <div className="container">
        <ul className={css.paginationList}>
          <li className={css.paginationItem}>
            <button
              type="button"
              aria-label="Previous page"
              disabled={currentPage <= 1}
              onClick={() => onPageChange(currentPage - 1)}
              aria-current="page"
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
              {startPage > 1 && (
                <li className={css.paginationItem}>
                  <button
                    type="button"
                    onClick={() => onPageChange(1)}
                    className={`${css.paginationBtn} ${currentPage === 1 ? css.activePage : ''}`}
                  >
                    1
                  </button>
                </li>
              )}
              {startPage - 1 > 1 && <li className={css.paginationItem}>...</li>}
              {pages.map(page => (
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
              ))}
              {totalPages - endPage > 1 && (
                <li className={css.paginationItem}>...</li>
              )}
              {endPage < totalPages && (
                <li className={css.paginationItem}>
                  <button
                    type="button"
                    onClick={() => onPageChange(totalPages)}
                    className={`${css.paginationBtn} ${currentPage === totalPages ? css.activePage : ''}`}
                  >
                    {totalPages}
                  </button>
                </li>
              )}
            </>
          )}
          <li className={css.paginationItem}>
            <button
              type="button"
              aria-label="Next page"
              disabled={currentPage >= totalPages}
              onClick={() => onPageChange(currentPage + 1)}
              aria-current="page"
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
