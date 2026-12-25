'use client';
import { IconHeartFilled } from '@tabler/icons-react';
import css from './AddToGardenBtn.module.css';
import { useModalStore } from '@/store/modalStore';
import { useAuthStore } from '@/store/authStore';
import ModalAttention from '../../Modals/ModalAttention/ModalAttention';
import Loader from '../../common/Loader/Loader';
export interface AddToGardenBtnProps {
  speciesId: string;
}
export default function AddToGardenBtn({ speciesId }: AddToGardenBtnProps) {
  const openModal = useModalStore(state => state.openModal);
  const user = useAuthStore(state => state.user);
  const isCheckingAuth = useAuthStore(state => state.isCheckingAuth);
  const handleAddToGarden = () => {
    return user ? openModal('addPlant', speciesId) : openModal('attention');
  };

  return (
    <section className={css.AddToGardenBtnSection}>
      <div className="container">
        <button
          type="button"
          onClick={handleAddToGarden}
          className={css.addMyGardenBtn}
        >
          <IconHeartFilled />
          Add to my garden
        </button>
      </div>
    </section>
  );
}
