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
  openModal: (modal: ModalStoreType, speciesId?: string | null) => void;
  closeModal: () => void;
}
export const useModalStore = create<ModalStore>()(set => ({
  value: null,
  speciesId: null,
  openModal: (modal, speciesId = null) =>
    set({ value: modal, speciesId: speciesId }),
  closeModal: () => set({ value: null, speciesId: null }),
}));
