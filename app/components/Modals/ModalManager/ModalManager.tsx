import ModalAddPlant from '../ModalAddPlant/ModalAddPlant';
import ModalOverlay from '../ModalOverlay/ModalOverlay';
import css from './ModalManager.module.css';
export default function ModalManager() {
  return (
    <ModalOverlay>
      <ModalAddPlant />
    </ModalOverlay>
  );
}
