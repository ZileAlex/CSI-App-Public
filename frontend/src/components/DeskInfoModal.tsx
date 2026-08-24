import { Modal } from './Modal';
import type { DeskStateDto } from '../api/types';

interface DeskInfoModalProps {
  desk: DeskStateDto | null;
  onClose: () => void;
  onCancelBooking: () => void;
  cancelling?: boolean;
}

export function DeskInfoModal({ desk, onClose, onCancelBooking, cancelling }: DeskInfoModalProps) {
  if (!desk) {
    return null;
  }

  const isAssigned = desk.state === 'ASSIGNED';
  const isOwn = desk.state === 'OWN';
  const isGuestBooking = !!desk.guestName;

  return (
    <Modal
      title={`Desk ${desk.code}`}
      open
      onClose={onClose}
      footer={
        isOwn ? (
          <button className="primary-button" onClick={onCancelBooking} disabled={cancelling}>
            Cancel booking
          </button>
        ) : undefined
      }
    >
      {isAssigned ? (
        <p>
          Permanently assigned to <strong>{desk.occupantName}</strong>.
        </p>
      ) : isGuestBooking ? (
        <>
          <p>
            Booked for <strong>{desk.guestName}</strong>.
          </p>
          <p className="text-muted">
            Booked by {desk.bookedByName}
            {isOwn ? ' (you)' : ''}.
          </p>
        </>
      ) : (
        <>
          <p>
            Booked by <strong>{desk.occupantName}</strong>
            {isOwn ? ' (you)' : ''}.
          </p>
          {desk.occupantStatus && <p className="text-muted">{desk.occupantStatus}</p>}
        </>
      )}
    </Modal>
  );
}
