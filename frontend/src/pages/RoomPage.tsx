import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { ScreenHeader } from '../components/ScreenHeader';
import { Divider } from '../components/Divider';
import { Icon } from '../components/Icon';
import { ParticipantRow } from '../components/ParticipantRow';
import { CardRow } from '../components/CardRow';
import { StatsBar } from '../components/StatsBar';
import type { RoundStats } from '../components/StatsBar';
import { Loading } from '../components/Loading';
import { joinRoom, leaveRoom } from '../api/roomApi';
import { useAuth } from '../auth/AuthContext';
import { useRoomSocket } from '../ws/useRoomSocket';
import type { ParticipantDto } from '../api/types';

function computeStats(participants: ParticipantDto[]): RoundStats | null {
  const voted: { value: string | null; weight: number }[] = [];
  for (const p of participants) {
    if (p.revealedWeight !== null) {
      voted.push({ value: p.revealedValue, weight: p.revealedWeight });
    }
  }
  if (voted.length === 0) {
    return null;
  }
  let min = voted[0];
  let max = voted[0];
  let sum = 0;
  for (const v of voted) {
    if (v.weight < min.weight) {
      min = v;
    }
    if (v.weight > max.weight) {
      max = v;
    }
    sum += v.weight;
  }
  return {
    minValue: min.value,
    maxValue: max.value,
    average: Math.round((sum / voted.length) * 10) / 10,
  };
}

export function RoomPage() {
  const { roomId: roomIdParam } = useParams();
  const roomId = roomIdParam ? Number(roomIdParam) : null;
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { user } = useAuth();

  const { data: initialState, isError } = useQuery({
    queryKey: ['room-join', roomId],
    queryFn: () => joinRoom(roomId!, {}),
    enabled: !!roomId,
    retry: false,
  });

  const { state, vote, reveal, newRound } = useRoomSocket(roomId, initialState ?? null);
  const [selectedCardId, setSelectedCardId] = useState<number | null>(null);
  const [activeFilter, setActiveFilter] = useState<number[]>([]);

  useEffect(() => {
    setSelectedCardId(null);
    setActiveFilter([]);
  }, [state?.currentRound]);

  useEffect(() => {
    if (isError) {
      navigate('/poker');
    }
  }, [isError, navigate]);

  const visibleParticipants = useMemo(() => {
    const participants = state?.participants ?? [];
    if (activeFilter.length === 0) {
      return participants;
    }
    return participants.filter((p) => activeFilter.includes(p.roleId));
  }, [state?.participants, activeFilter]);

  const stats = useMemo(
    () => (state?.revealed ? computeStats(visibleParticipants) : null),
    [state?.revealed, visibleParticipants],
  );

  async function handleExit() {
    if (roomId) {
      await leaveRoom(roomId);
      queryClient.invalidateQueries({ queryKey: ['rooms'] });
    }
    navigate('/poker');
  }

  function handleVote(cardValueId: number) {
    setSelectedCardId(cardValueId);
    vote(cardValueId);
  }

  function selectFilterRole(roleId: number) {
    setActiveFilter((current) => (current.length === 1 && current[0] === roleId ? [] : [roleId]));
  }

  if (!state) {
    return <Loading />;
  }

  const isCreator = state.creatorUserId === user?.id;
  const rolesInRoom = state.allowedRoles;

  return (
    <div className="screen">
      <ScreenHeader
        title={state.name}
        sublabel={`Code: ${state.code}`}
        right={
          <button className="icon-button" onClick={handleExit} aria-label="Leave room">
            <Icon name="exit" />
          </button>
        }
      />
      <Divider />
      <div className="screen__body">
        {visibleParticipants.map((p) => (
          <ParticipantRow key={p.participantId} participant={p} />
        ))}
      </div>
      <Divider />
      <div className="screen__footer">
        {state.revealed && (
          <>
            <div className="chip-group" style={{ marginBottom: 4 }}>
              {rolesInRoom.map((role) => (
                <button
                  key={role.id}
                  className={`chip ${activeFilter.includes(role.id) ? 'chip--selected' : ''}`}
                  onClick={() => selectFilterRole(role.id)}
                >
                  {role.name}
                </button>
              ))}
            </div>
            {stats && <StatsBar stats={stats} />}
          </>
        )}

        <CardRow
          values={state.cardSet.values}
          selectedId={selectedCardId}
          onSelect={handleVote}
          disabled={state.revealed}
        />

        {isCreator && (
          <button className="primary-button" onClick={state.revealed ? newRound : reveal}>
            {state.revealed ? 'New round' : 'Reveal'}
          </button>
        )}
      </div>
    </div>
  );
}
