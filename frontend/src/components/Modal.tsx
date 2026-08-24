import type { ReactNode } from 'react';
import { Divider } from './Divider';
import { Icon } from './Icon';
import './Modal.css';

interface ModalProps {
  title: string;
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  footer?: ReactNode;
}

export function Modal({ title, open, onClose, children, footer }: ModalProps) {
  if (!open) {
    return null;
  }

  return (
    <div className="modal__backdrop" onClick={onClose}>
      <div className="modal__sheet" onClick={(e) => e.stopPropagation()}>
        <div className="modal__header">
          <span className="modal__title">{title}</span>
          <button className="icon-button" onClick={onClose} aria-label="Close">
            <Icon name="close" size={16} />
          </button>
        </div>
        <Divider />
        <div className="modal__body">{children}</div>
        {footer && (
          <>
            <Divider />
            <div className="modal__footer">{footer}</div>
          </>
        )}
      </div>
    </div>
  );
}
