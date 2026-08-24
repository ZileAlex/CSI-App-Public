import { useEffect, useState } from 'react';
import { Modal } from '../components/Modal';
import { joinRoom } from '../api/roomApi';
import type { RoleDto, RoomSummaryDto } from '../api/types';

interface JoinRoomFlowProps {
  room: RoomSummaryDto | null;
  onClose: () => void;
  onJoined: (roomId: number) => void;
}

type Step = 'password' | 'role';

export function JoinRoomFlow({ room, onClose, onJoined }: JoinRoomFlowProps) {
  const [step, setStep] = useState<Step>('password');
  const [password, setPassword] = useState('');
  const [roleId, setRoleId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (room?.isMember) {
      submitJoin(null, room);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [room?.id]);

  if (!room) {
    return null;
  }

  async function submitJoin(finalRoleId: number | null, targetRoom = room) {
    if (!targetRoom) return;
    setSubmitting(true);
    setError(null);
    try {
      await joinRoom(targetRoom.id, { password, roleId: finalRoleId ?? undefined });
      onJoined(targetRoom.id);
      reset();
    } catch {
      setError(step === 'password' ? 'Wrong password' : 'Could not join the room');
    } finally {
      setSubmitting(false);
    }
  }

  function reset() {
    setStep('password');
    setPassword('');
    setRoleId(null);
    setError(null);
  }

  function handleClose() {
    reset();
    onClose();
  }

  if (room.isMember) {
    return null;
  }

  return (
    <Modal title={room.name} open onClose={handleClose}>
      {step === 'password' && (
        <PasswordStep
          password={password}
          onChange={setPassword}
          error={error}
          submitting={submitting}
          onSubmit={() => setStep('role')}
        />
      )}
      {step === 'role' && (
        <RoleStep
          roles={room.allowedRoles}
          roleId={roleId}
          onSelect={setRoleId}
          error={error}
          submitting={submitting}
          onBack={() => setStep('password')}
          onSubmit={() => submitJoin(roleId)}
        />
      )}
    </Modal>
  );
}

function PasswordStep({
  password,
  onChange,
  error,
  submitting,
  onSubmit,
}: {
  password: string;
  onChange: (v: string) => void;
  error: string | null;
  submitting: boolean;
  onSubmit: () => void;
}) {
  return (
    <div>
      <div className="field">
        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => onChange(e.target.value)}
          autoFocus
        />
      </div>
      {error && <div className="error-text">{error}</div>}
      <button className="primary-button" disabled={!password || submitting} onClick={onSubmit}>
        Continue
      </button>
    </div>
  );
}

function RoleStep({
  roles,
  roleId,
  onSelect,
  error,
  submitting,
  onBack,
  onSubmit,
}: {
  roles: RoleDto[];
  roleId: number | null;
  onSelect: (id: number) => void;
  error: string | null;
  submitting: boolean;
  onBack: () => void;
  onSubmit: () => void;
}) {
  return (
    <div>
      <div className="field">
        <label>Your role</label>
        <div className="chip-group">
          {roles.map((role) => (
            <button
              key={role.id}
              className={`chip ${roleId === role.id ? 'chip--selected' : ''}`}
              onClick={() => onSelect(role.id)}
            >
              {role.name}
            </button>
          ))}
        </div>
      </div>
      {error && <div className="error-text">{error}</div>}
      <button className="primary-button" disabled={!roleId || submitting} onClick={onSubmit}>
        Join
      </button>
      <button className="primary-button" style={{ marginTop: 8, borderColor: 'transparent' }} onClick={onBack}>
        Back
      </button>
    </div>
  );
}
