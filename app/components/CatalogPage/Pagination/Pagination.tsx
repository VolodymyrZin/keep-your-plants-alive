import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react';
import css from './Pagination.module.css';
export default function Pagination() {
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
          <li className={css.paginationItem}>
            <button
              type="button"
              aria-current="page"
              className={`${css.paginationBtn} ${css.activePage}`}
            >
              1
            </button>
          </li>
          <li className={css.paginationItem}>
            <button type="button" className={css.paginationBtn}>
              2
            </button>
          </li>
          <li className={css.paginationItem}>
            <button type="button" className={css.paginationBtn}>
              3
            </button>
          </li>
          <li className={css.paginationItem}>...</li>
          <li className={css.paginationItem}>
            <button type="button" className={css.paginationBtn}>
              7
            </button>
          </li>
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
