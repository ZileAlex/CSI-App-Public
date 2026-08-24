import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Modal } from '../components/Modal';
import { fetchCardSets, fetchRoles } from '../api/catalogApi';
import { createRoom } from '../api/roomApi';

interface CreateRoomModalProps {
  open: boolean;
  onClose: () => void;
  onCreated: (roomId: number) => void;
}

export function CreateRoomModal({ open, onClose, onCreated }: CreateRoomModalProps) {
  const { data: cardSets } = useQuery({ queryKey: ['card-sets'], queryFn: fetchCardSets, enabled: open });
  const { data: roles } = useQuery({ queryKey: ['roles'], queryFn: fetchRoles, enabled: open });

  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [cardSetId, setCardSetId] = useState<number | null>(null);
  const [allowedRoleIds, setAllowedRoleIds] = useState<number[]>([]);
  const [creatorRoleId, setCreatorRoleId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const effectiveCardSetId = cardSetId ?? cardSets?.[0]?.id ?? null;

  function toggleRole(roleId: number) {
    setAllowedRoleIds((prev) => {
      const next = prev.includes(roleId) ? prev.filter((id) => id !== roleId) : [...prev, roleId];
      if (!next.includes(creatorRoleId ?? -1)) {
        setCreatorRoleId(next[0] ?? null);
      }
      return next;
    });
  }

  const canSubmit = name.trim().length > 0 && password.length >= 5 && effectiveCardSetId && allowedRoleIds.length > 0 && creatorRoleId;

  async function handleSubmit() {
    if (!canSubmit || !effectiveCardSetId || !creatorRoleId) return;
    setSubmitting(true);
    setError(null);
    try {
      const room = await createRoom({
        name: name.trim(),
        password,
        cardSetId: effectiveCardSetId,
        allowedRoleIds,
        creatorRoleId,
      });
      onCreated(room.id);
      handleClose();
    } catch {
      setError('Could not create the room');
    } finally {
      setSubmitting(false);
    }
  }

  function handleClose() {
    setName('');
    setPassword('');
    setCardSetId(null);
    setAllowedRoleIds([]);
    setCreatorRoleId(null);
    setError(null);
    onClose();
  }

  return (
    <Modal
      title="Create room"
      open={open}
      onClose={handleClose}
      footer={
        <button className="primary-button" disabled={!canSubmit || submitting} onClick={handleSubmit}>
          Create
        </button>
      }
    >
      <div className="field">
        <label>Room name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} maxLength={64} autoFocus />
      </div>
      <div className="field">
        <label>Password (min 5 characters)</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} minLength={5} />
      </div>
      <div className="field">
        <label>Card set</label>
        <select value={effectiveCardSetId ?? ''} onChange={(e) => setCardSetId(Number(e.target.value))}>
          {cardSets?.map((cs) => (
            <option key={cs.id} value={cs.id}>
              {cs.name}
            </option>
          ))}
        </select>
      </div>
      <div className="field">
        <label>Allowed roles</label>
        <div className="chip-group">
          {roles?.map((role) => (
            <button
              key={role.id}
              className={`chip ${allowedRoleIds.includes(role.id) ? 'chip--selected' : ''}`}
              onClick={() => toggleRole(role.id)}
            >
              {role.name}
            </button>
          ))}
        </div>
      </div>
      {allowedRoleIds.length > 0 && (
        <div className="field">
          <label>Your role</label>
          <div className="chip-group">
            {roles
              ?.filter((r) => allowedRoleIds.includes(r.id))
              .map((role) => (
                <button
                  key={role.id}
                  className={`chip ${creatorRoleId === role.id ? 'chip--selected' : ''}`}
                  onClick={() => setCreatorRoleId(role.id)}
                >
                  {role.name}
                </button>
              ))}
          </div>
        </div>
      )}
      {error && <div className="error-text">{error}</div>}
    </Modal>
  );
}
