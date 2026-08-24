import { Modal } from './Modal';

interface AlertModalProps {
  open: boolean;
  title?: string;
  message: string;
  onClose: () => void;
}

export function AlertModal({ open, title = 'Notice', message, onClose }: AlertModalProps) {
  return (
    <Modal
      title={title}
      open={open}
      onClose={onClose}
      footer={
        <button className="primary-button" onClick={onClose}>
          OK
        </button>
      }
    >
      <p style={{ margin: 0, lineHeight: 1.45 }}>{message}</p>
    </Modal>
  );
}
