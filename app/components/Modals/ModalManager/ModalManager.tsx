'use client';
import { useModalStore } from '@/store/modalStore';
import ModalAttention from '../ModalAttention/ModalAttention';
import ModalOverlay from '../ModalOverlay/ModalOverlay';
import css from './ModalManager.module.css';
import ModalAddPlant from '../ModalAddPlant/ModalAddPlant';
import ModalEditPlant from '../ModalEditPlant/ModalEditPlant';
import ModalApproveAction from '../ModalApproveAction/ModalApproveAction';
export default function ModalManager() {
  const value = useModalStore(state => state.value);
  let modalContent;
  switch (value) {
    case 'attention':
      modalContent = <ModalAttention />;
      break;
    case 'addPlant':
      modalContent = <ModalAddPlant />;
      break;
    case 'editPlant':
      modalContent = <ModalEditPlant />;
      break;
    case 'approveAction':
      modalContent = <ModalApproveAction />;
      break;
    default:
      modalContent = null;
  }
  if (!modalContent) return null;

  return <ModalOverlay>{modalContent}</ModalOverlay>;
}
