import { useState } from 'react';
import { Modal } from '../components/Modal';
import { lookupRoomByCode } from '../api/roomApi';
import type { RoomSummaryDto } from '../api/types';

interface JoinByCodeModalProps {
  open: boolean;
  onClose: () => void;
  onResolved: (room: RoomSummaryDto) => void;
}

export function JoinByCodeModal({ open, onClose, onResolved }: JoinByCodeModalProps) {
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit() {
    setSubmitting(true);
    setError(null);
    try {
      const room = await lookupRoomByCode(code.trim());
      setCode('');
      onResolved(room);
    } catch {
      setError('Room not found');
    } finally {
      setSubmitting(false);
    }
  }

  function handleClose() {
    setCode('');
    setError(null);
    onClose();
  }

  return (
    <Modal
      title="Join by code"
      open={open}
      onClose={handleClose}
      footer={
        <button className="primary-button" disabled={!code.trim() || submitting} onClick={handleSubmit}>
          Continue
        </button>
      }
    >
      <div className="field">
        <label>Room code</label>
        <input
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
          maxLength={16}
          autoFocus
          autoCapitalize="characters"
        />
      </div>
      {error && <div className="error-text">{error}</div>}
    </Modal>
  );
}
