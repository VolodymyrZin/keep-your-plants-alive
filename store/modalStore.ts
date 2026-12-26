import { create } from 'zustand';

export type ModalStoreType =
  | 'attention'
  | 'addPlant'
  | 'editPlant'
  | 'approveAction'
  | null;
export interface ModalStore {
  value: ModalStoreType;
  speciesId: string | null;
  plantId: string | null;
  openModal: (
    modal: ModalStoreType,
    speciesId?: string | null,
    plantId?: string | null
  ) => void;
  closeModal: () => void;
}
export const useModalStore = create<ModalStore>()(set => ({
  value: null,
  speciesId: null,
  plantId: null,
  openModal: (modal, speciesId = null, plantId = null) =>
    set({ value: modal, speciesId: speciesId, plantId: plantId }),
  closeModal: () => set({ value: null, speciesId: null, plantId: null }),
}));
