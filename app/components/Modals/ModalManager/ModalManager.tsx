import ModalAttention from '../ModalAttention/ModalAttention';
import ModalOverlay from '../ModalOverlay/ModalOverlay';
import css from './ModalManager.module.css';
export default function ModalManager() {
  return (
    <ModalOverlay>
      {/* <ModalAddPlant /> */}
      {/* <ModalEditPlant /> */}
      {/* <ModalApproveAction /> */}
      <ModalAttention />
    </ModalOverlay>
  );
}
