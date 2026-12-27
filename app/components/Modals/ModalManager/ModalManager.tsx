'use client';
import { useModalStore } from '@/store/modalStore';
import ModalAttention from '../ModalAttention/ModalAttention';
import ModalAddPlant from '../ModalAddPlant/ModalAddPlant';
import ModalEditPlant from '../ModalEditPlant/ModalEditPlant';
import ModalApproveAction from '../ModalApproveAction/ModalApproveAction';
import ModalOverlay from '../ModalOverlay/ModalOverlay';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
export default function ModalManager() {
  const value = useModalStore(state => state.value);
  const plantId = useModalStore(state => state.plantId);
  const closeModal = useModalStore(state => state.closeModal);
  const pathname = usePathname();
  useEffect(() => {
    closeModal();
  }, [pathname, closeModal]);
  let modalContent;
  switch (value) {
    case 'attention':
      modalContent = <ModalAttention />;
      break;
    case 'addPlant':
      modalContent = <ModalAddPlant />;
      break;
    case 'editPlant':
      if (plantId) {
        modalContent = <ModalEditPlant id={plantId} />;
      }
      break;
    case 'approveAction':
      if (plantId) {
        modalContent = <ModalApproveAction id={plantId} />;
      }
      break;
    default:
      modalContent = null;
  }
  if (!modalContent) return null;

  return <ModalOverlay>{modalContent}</ModalOverlay>;
}
