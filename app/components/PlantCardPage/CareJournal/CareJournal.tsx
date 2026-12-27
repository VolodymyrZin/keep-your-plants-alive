import {
  IconCirclePlus,
  IconScissors,
  IconSunFilled,
} from '@tabler/icons-react';
import css from './CareJournal.module.css';
export interface CareJournalProps {
  id: string;
}
export default function CareJournal({ id }: CareJournalProps) {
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
          <ul className={css.careList}>
            <li className={css.careItem}>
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
                  <span className={css.careDate}>May 12, 2024</span>
                  <span className={css.careAction}>Watered</span>
                </div>
              </div>
              <span className={css.careStatus}>Routine</span>
            </li>
            <li className={css.careItem}>
              <div className={css.careMain}>
                <div className={css.iconWrapper}>
                  <IconScissors
                    stroke={2}
                    color="#964824"
                    className={css.careIcon}
                  />
                </div>
                <div className={css.careInfo}>
                  <span className={css.careDate}>May 05, 2024</span>
                  <span className={css.careAction}>
                    Pruned yellowing leaves
                  </span>
                </div>
              </div>
              <span className={css.careStatus}>Maintenance</span>
            </li>
            <li className={css.careItem}>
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
                  <span className={css.careDate}>April 28, 2024</span>
                  <span className={css.careAction}>Watered</span>
                </div>
              </div>
              <span className={css.careStatus}>Routine</span>
            </li>
            <li className={css.careItem}>
              <div className={css.careMain}>
                <div className={css.iconWrapper}>
                  <IconSunFilled
                    color="#424844"
                    size={28}
                    className={css.careIcon}
                  />
                </div>
                <div className={css.careInfo}>
                  <span className={css.careDate}>May 05, 2024</span>
                  <span className={css.careAction}>
                    Pruned yellowing leaves
                  </span>
                </div>
              </div>
              <span className={css.careStatus}>Maintenance</span>
            </li>
          </ul>
          <button type="button" className={css.viewAllHistoryBtn}>
            View all history
          </button>
        </div>
      </div>
    </section>
  );
}
