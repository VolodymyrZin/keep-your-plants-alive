import { ReactNode } from 'react';
import css from './ModalOverlay.module.css';
export interface ModalOverlayProps {
  children: ReactNode;
}
export default function ModalOverlay({ children }: ModalOverlayProps) {
  return (
    <div className={css.backdrop}>
      <div className={css.modalContent}>{children}</div>
    </div>
  );
}
