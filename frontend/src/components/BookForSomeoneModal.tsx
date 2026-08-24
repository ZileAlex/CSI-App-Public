import { useEffect, useState } from 'react';
import { Modal } from './Modal';

interface BookForSomeoneModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (guestName: string) => void;
  submitting?: boolean;
}

export function BookForSomeoneModal({ open, onClose, onConfirm, submitting }: BookForSomeoneModalProps) {
  const [guestName, setGuestName] = useState('');

  useEffect(() => {
    if (open) {
      setGuestName('');
    }
  }, [open]);

  function handleClose() {
    setGuestName('');
    onClose();
  }

  function handleSubmit() {
    const trimmed = guestName.trim();
    if (!trimmed) {
      return;
    }
    onConfirm(trimmed);
  }

  return (
    <Modal
      title="Book for someone"
      open={open}
      onClose={handleClose}
      footer={
        <button
          className="primary-button"
          disabled={!guestName.trim() || submitting}
          onClick={handleSubmit}
        >
          Confirm
        </button>
      }
    >
      <div className="field">
        <label>Guest name</label>
        <input
          value={guestName}
          onChange={(e) => setGuestName(e.target.value)}
          maxLength={128}
          autoFocus
          placeholder="Who will sit here?"
        />
      </div>
    </Modal>
  );
}
