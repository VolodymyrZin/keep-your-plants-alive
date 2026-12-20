import { IconCalendar, IconUpload, IconX } from '@tabler/icons-react';
import css from './ModalAttention.module.css';

export default function ModalAttention() {
  return (
    <div className={css.modalContent}>
      <div className={css.infoBox}>
        <div className={css.iconWrapper}>
          <svg width={36} height={40} className={css.plantIcon}>
            <use href="/sprite.svg#icon-attention-big" />
          </svg>
        </div>
        <div className={css.infoWrapper}>
          <h1 className={css.title}>Remove this plant?</h1>
          <p className={css.text}>
            Care history will be lost. This action can&apos;t be undone.
          </p>
        </div>
      </div>
      <footer className={css.footer}>
        <button type="button" className={css.cancelBtn}>
          Cancel
        </button>
        <button type="button" className={css.removeBtn}>
          Remove
        </button>
      </footer>
    </div>
  );
}
