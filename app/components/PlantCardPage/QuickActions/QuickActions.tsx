'use client';
import { IconTrash } from '@tabler/icons-react';
import css from './QuickActions.module.css';
import { useModalStore } from '@/store/modalStore';
import ModalApproveAction from '../../Modals/ModalApproveAction/ModalApproveAction';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { waterPlant } from '@/lib/api/garden';
import { PlantDetailsResponse } from '@/types/plant';
import toast from 'react-hot-toast';
export interface QuickActionsProps {
  id: string;
}
export default function QuickActions({ id }: QuickActionsProps) {
  const openModal = useModalStore(state => state.openModal);
  const queryClient = useQueryClient();
  const { isPending, mutate } = useMutation({
    mutationFn: () => waterPlant(id),
    onMutate: async () => {
      await queryClient.cancelQueries({
        queryKey: ['plant', id],
      });
      const previousCache = queryClient.getQueryData<PlantDetailsResponse>([
        'plant',
        id,
      ]);
      queryClient.setQueryData<PlantDetailsResponse>(['plant', id], old => {
        if (!old) return old;
        const newRecord = {
          wateredAt: new Date().toISOString(),
          _id: crypto.randomUUID(),
        };
        return {
          ...old,
          wateringLogs: [newRecord, ...old.wateringLogs],
          nextWateringAt: new Date(
            Date.now() + old.wateringFrequencyDays * 1000 * 3600 * 24
          ).toISOString(),
        };
      });
      return { previousCache };
    },
    onSuccess: data => {
      queryClient.setQueryData<PlantDetailsResponse>(['plant', id], old => {
        if (!old) return old;

        return {
          ...old,
          nextWateringAt: data.nextWateringAt,
          wateringLogs: [
            {
              wateredAt: new Date().toISOString(),
              _id: crypto.randomUUID(),
            },
            ...old.wateringLogs,
          ],
        };
      });
    },
    onError: (error, plantId, context) => {
      if (context?.previousCache) {
        queryClient.setQueryData<PlantDetailsResponse>(
          ['plant', id],
          context.previousCache
        );
      }
      toast.error("Couldn't save. Try again");
    },
    onSettled: () =>
      queryClient.invalidateQueries({
        queryKey: ['plant', id],
      }),
  });
  return (
    <section className={css.quickActionsSection}>
      <div className="container">
        <ul className={css.buttonList}>
          <li className={css.buttonItem}>
            <button
              type="button"
              onClick={() => mutate()}
              disabled={isPending}
              className={css.markWateredBtn}
            >
              <svg
                width={16}
                height={20}
                aria-hidden="true"
                className={css.dropIcon}
              >
                <use href="/sprite.svg#icon-drop-white" />
              </svg>
              {isPending ? 'Marking...' : 'Mark watered'}
            </button>
          </li>
          <li className={css.buttonItem}>
            <button
              type="button"
              onClick={() => openModal('editPlant', null, id)}
              className={css.editInfoBtn}
            >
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
            <button
              type="button"
              onClick={() => openModal('approveAction', null, id)}
              className={css.removePlantBtn}
            >
              <IconTrash stroke={2} />
              Remove from garden
            </button>
          </li>
        </ul>
      </div>
    </section>
  );
}
