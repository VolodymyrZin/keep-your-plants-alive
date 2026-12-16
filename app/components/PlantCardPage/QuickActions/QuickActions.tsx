import { IconTrash } from '@tabler/icons-react';
import css from './QuickActions.module.css';
export default function QuickActions() {
  return (
    <section className={css.quickActionsSection}>
      <div className="container">
        <ul className={css.buttonList}>
          <li className={css.buttonItem}>
            <button type="button" className={css.markWateredBtn}>
              <svg
                width={16}
                height={20}
                aria-hidden="true"
                className={css.dropIcon}
              >
                <use href="/sprite.svg#icon-drop-white" />
              </svg>
              Mark watered
            </button>
          </li>
          <li className={css.buttonItem}>
            <button type="button" className={css.editInfoBtn}>
              <svg
                width={16}
                height={20}
                aria-hidden="true"
                className={css.pensilIcon}
              >
                <use href="/sprite.svg#icon-pensil-brown" />
              </svg>
              Edit info
            </button>
          </li>
          <li className={css.buttonItem}>
            <button type="button" className={css.removePlantBtn}>
              <IconTrash stroke={2} />
              Remove from garden
            </button>
          </li>
        </ul>
      </div>
    </section>
  );
}
