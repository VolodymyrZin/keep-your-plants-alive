import ModalAddPlant from '../ModalAddPlant/ModalAddPlant';
import ModalApproveAction from '../ModalApproveAction/ModalApproveAction';
import ModalAttention from '../ModalAttention/ModalAttention';
import ModalEditPlant from '../ModalEditPlant/ModalEditPlant';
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
