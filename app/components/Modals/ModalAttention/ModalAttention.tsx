'use client';
import { useRouter } from 'next/navigation';
import css from './ModalAttention.module.css';
import { IconX } from '@tabler/icons-react';
import { useModalStore } from '@/store/modalStore';

export default function ModalAttention() {
  const closeModal = useModalStore(state => state.closeModal);
  const router = useRouter();
  const handleLogin = () => {
    router.replace('/login');
    closeModal();
  };
  const handleRegister = () => {
    router.replace('/register');
    closeModal();
  };
  const handleCloseModal = () => {
    closeModal();
  };
  return (
    <div className={css.modalContent}>
      <header className={css.header}>
        <button
          type="button"
          onClick={handleCloseModal}
          className={css.closeBtn}
        >
          <IconX
            stroke={2}
            color="#424844"
            size={16}
            className={css.closeBtnIcon}
          />
        </button>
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
        <button type="button" onClick={handleLogin} className={css.loginBtn}>
          Log in
        </button>
        <button
          type="button"
          onClick={handleRegister}
          className={css.saveChangesBtn}
        >
          Create account
        </button>
      </footer>
    </div>
  );
}
