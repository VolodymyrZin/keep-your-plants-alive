import { ReactNode, useEffect } from 'react';
import css from './ModalOverlay.module.css';
import { useModalStore } from '@/store/modalStore';
export interface ModalOverlayProps {
  children: ReactNode;
}
export default function ModalOverlay({ children }: ModalOverlayProps) {
  const closeModal = useModalStore(state => state.closeModal);
  const handleCloseModal = () => {
    closeModal();
  };
  const handleStopPropagation = (
    event: React.MouseEvent<Element, MouseEvent>
  ) => event.stopPropagation();
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeModal();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [closeModal]);

  return (
    <div onClick={handleCloseModal} className={css.backdrop}>
      <div onClick={handleStopPropagation} className={css.modalContent}>
        {children}
      </div>
    </div>
  );
}
