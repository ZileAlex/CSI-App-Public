import { apiClient } from './client';
import type { RoomStateDto, RoomSummaryDto } from './types';

export interface CreateRoomPayload {
  name: string;
  password: string;
  cardSetId: number;
  allowedRoleIds: number[];
  creatorRoleId: number;
}

export interface JoinRoomPayload {
  password?: string;
  roleId?: number;
}

export async function fetchRooms(): Promise<RoomSummaryDto[]> {
  const { data } = await apiClient.get<RoomSummaryDto[]>('/rooms');
  return data;
}

export async function createRoom(payload: CreateRoomPayload): Promise<RoomStateDto> {
  const { data } = await apiClient.post<RoomStateDto>('/rooms', payload);
  return data;
}

export async function lookupRoomByCode(code: string): Promise<RoomSummaryDto> {
  const { data } = await apiClient.get<RoomSummaryDto>(`/rooms/code/${encodeURIComponent(code)}`);
  return data;
}

export async function fetchRoomState(roomId: number): Promise<RoomStateDto> {
  const { data } = await apiClient.get<RoomStateDto>(`/rooms/${roomId}`);
  return data;
}

export async function joinRoom(roomId: number, payload: JoinRoomPayload): Promise<RoomStateDto> {
  const { data } = await apiClient.post<RoomStateDto>(`/rooms/${roomId}/join`, payload);
  return data;
}

export async function leaveRoom(roomId: number): Promise<void> {
  await apiClient.post(`/rooms/${roomId}/leave`);
}
