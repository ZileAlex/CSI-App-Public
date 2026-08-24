import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ScreenHeader } from '../components/ScreenHeader';
import { Divider } from '../components/Divider';
import { List } from '../components/List';
import { ListButton } from '../components/ListButton';
import { Icon } from '../components/Icon';
import { PokerHelpModal } from '../components/PokerHelpModal';
import { fetchRooms } from '../api/roomApi';
import type { RoomSummaryDto } from '../api/types';
import { CreateRoomModal } from './CreateRoomModal';
import { JoinByCodeModal } from './JoinByCodeModal';
import { JoinRoomFlow } from './JoinRoomFlow';

export function PokerLobbyPage() {
  const navigate = useNavigate();
  const { data: rooms } = useQuery({ queryKey: ['rooms'], queryFn: fetchRooms, refetchInterval: 5000 });

  const [createOpen, setCreateOpen] = useState(false);
  const [joinByCodeOpen, setJoinByCodeOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [activeRoom, setActiveRoom] = useState<RoomSummaryDto | null>(null);

  function goToRoom(roomId: number) {
    navigate(`/poker/rooms/${roomId}`);
  }

  return (
    <div className="screen">
      <ScreenHeader
        title="Poker"
        right={
          <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <button className="icon-button" onClick={() => setHelpOpen(true)} aria-label="Help">
              <Icon name="help" />
            </button>
            <button className="icon-button" onClick={() => navigate('/')} aria-label="Home">
              <Icon name="back" />
            </button>
          </span>
        }
      />
      <Divider />
      <div className="screen__body">
        {rooms && rooms.length > 0 ? (
          <List>
            {rooms.map((room) => (
              <ListButton
                key={room.id}
                label={room.name}
                sublabel={`${room.participantCount} participant${room.participantCount === 1 ? '' : 's'}`}
                onClick={() => setActiveRoom(room)}
              />
            ))}
          </List>
        ) : (
          <div style={{ padding: 16 }} className="text-muted">
            No active rooms yet
          </div>
        )}
      </div>
      <Divider />
      <div className="screen__footer">
        <button className="primary-button" onClick={() => setJoinByCodeOpen(true)}>
          Join by code
        </button>
        <button className="primary-button" onClick={() => setCreateOpen(true)}>
          Create room
        </button>
      </div>

      <CreateRoomModal open={createOpen} onClose={() => setCreateOpen(false)} onCreated={goToRoom} />
      <JoinByCodeModal
        open={joinByCodeOpen}
        onClose={() => setJoinByCodeOpen(false)}
        onResolved={(room) => {
          setJoinByCodeOpen(false);
          setActiveRoom(room);
        }}
      />
      <JoinRoomFlow room={activeRoom} onClose={() => setActiveRoom(null)} onJoined={goToRoom} />
      <PokerHelpModal open={helpOpen} onClose={() => setHelpOpen(false)} />
    </div>
  );
}
