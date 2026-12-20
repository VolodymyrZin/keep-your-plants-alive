import { IconX } from '@tabler/icons-react';
import css from './ModalApproveAction.module.css';

export default function ModalApproveAction() {
  return (
    <div className={css.modalContent}>
      <header className={css.header}>
        <IconX
          stroke={2}
          color="#424844"
          size={16}
          className={css.closeBtnIcon}
        />
      </header>
      <div className={css.infoBox}>
        <svg width={36} height={40} className={css.plantIcon}>
          <use href="/sprite.svg#icon-plant-in-pot" />
        </svg>
        <h1 className={css.title}>Sign in to start your garden</h1>
        <p className={css.text}>
          Create a free account to track care, log watering and never lose a
          plant again.
        </p>
      </div>
      <footer className={css.footer}>
        <button type="button" className={css.loginBtn}>
          Log in
        </button>
        <button type="button" className={css.saveChangesBtn}>
          Create account
        </button>
      </footer>
    </div>
  );
}
