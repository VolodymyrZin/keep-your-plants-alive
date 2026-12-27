'use client';
import { useModalStore } from '@/store/modalStore';
import css from './ModalApproveAction.module.css';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deletePlant } from '@/lib/api/garden';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import axios from 'axios';

export interface ModalApproveActionProps {
  id: string;
}
export default function ModalApproveAction({ id }: ModalApproveActionProps) {
  const queryClient = useQueryClient();
  const closeModal = useModalStore(state => state.closeModal);
  const router = useRouter();
  const { isPending, mutate } = useMutation({
    mutationFn: () => deletePlant(id),
    onSuccess: () => {
      closeModal();
      queryClient.invalidateQueries({ queryKey: ['plants'] });
      toast.success('Plant removed from your garden');
      router.replace('/garden');
    },
    onError: error => {
      console.error(error);
      if (axios.isAxiosError(error) && error.response?.data.message) {
        toast.error(error.response?.data.message);
      } else {
        toast.error('Error happened during removing the plant. Try again');
      }
    },
  });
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
        <button type="button" onClick={closeModal} className={css.cancelBtn}>
          Cancel
        </button>
        <button
          type="button"
          disabled={isPending}
          onClick={() => mutate()}
          className={css.removeBtn}
        >
          {isPending ? 'Removing...' : 'Remove'}
        </button>
      </footer>
    </div>
  );
}
