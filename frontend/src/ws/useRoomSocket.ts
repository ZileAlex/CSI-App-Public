import { useEffect, useRef, useState } from 'react';
import { Client } from '@stomp/stompjs';
import { WS_URL } from '../config';
import { getToken } from '../api/tokenStore';
import type { RoomStateDto } from '../api/types';

export interface RoomSocket {
  state: RoomStateDto | null;
  connected: boolean;
  vote: (cardValueId: number) => void;
  reveal: () => void;
  newRound: () => void;
}

function absoluteWsUrl(path: string): string {
  if (path.startsWith('ws://') || path.startsWith('wss://')) {
    return path;
  }
  const protocol = window.location.protocol === 'https:' ? 'wss' : 'ws';
  return `${protocol}://${window.location.host}${path}`;
}

export function useRoomSocket(roomId: number | null, initialState: RoomStateDto | null): RoomSocket {
  const [state, setState] = useState<RoomStateDto | null>(initialState);
  const [connected, setConnected] = useState(false);
  const clientRef = useRef<Client | null>(null);

  useEffect(() => {
    if (initialState) {
      setState(initialState);
    }
  }, [roomId, initialState]);

  useEffect(() => {
    if (!roomId) return;

    const client = new Client({
      brokerURL: absoluteWsUrl(WS_URL),
      connectHeaders: { Authorization: `Bearer ${getToken() ?? ''}` },
      reconnectDelay: 3000,
      onConnect: () => {
        setConnected(true);
        client.subscribe(`/topic/rooms/${roomId}`, (message) => {
          setState(JSON.parse(message.body));
        });
        client.publish({ destination: `/app/rooms/${roomId}/enter` });
      },
      onDisconnect: () => setConnected(false),
      onWebSocketClose: () => setConnected(false),
    });

    client.activate();
    clientRef.current = client;

    return () => {
      client.deactivate();
      clientRef.current = null;
    };
  }, [roomId]);

  function send(destination: string, body?: unknown) {
    clientRef.current?.publish({
      destination,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      headers: { 'content-type': 'application/json' },
    });
  }

  return {
    state,
    connected,
    vote: (cardValueId) => roomId && send(`/app/rooms/${roomId}/vote`, { cardValueId }),
    reveal: () => roomId && send(`/app/rooms/${roomId}/reveal`),
    newRound: () => roomId && send(`/app/rooms/${roomId}/new-round`),
  };
}
