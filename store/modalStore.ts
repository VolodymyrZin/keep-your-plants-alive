import { create } from 'zustand';

export type ModalStoreType =
  | 'attention'
  | 'addPlant'
  | 'editPlant'
  | 'approveAction'
  | null;
export interface ModalStore {
  value: ModalStoreType;
  openModal: (modal: ModalStoreType) => void;
  closeModal: () => void;
}
export const useModalStore = create<ModalStore>()(set => ({
  value: null,
    openModal: modal => set({ value : modal}),
  closeModal: ()=>set({value: null})
}));
