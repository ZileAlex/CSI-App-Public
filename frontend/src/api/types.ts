export interface UserDto {
  id: number;
  displayName: string;
  status: string | null;
  guest: boolean;
}

export interface RoleDto {
  id: number;
  name: string;
}

export interface CardValueDto {
  id: number;
  value: string;
}

export interface CardSetDto {
  id: number;
  name: string;
  values: CardValueDto[];
}

export interface RoomSummaryDto {
  id: number;
  name: string;
  participantCount: number;
  isMember: boolean;
  allowedRoles: RoleDto[];
}

export type VoteStatus = 'NONE' | 'VOTED' | 'REVEALED';

export interface ParticipantDto {
  participantId: number;
  userId: number;
  displayName: string;
  status: string | null;
  roleId: number;
  roleName: string;
  connected: boolean;
  isCreator: boolean;
  voteStatus: VoteStatus;
  revealedValue: string | null;
  revealedWeight: number | null;
}

export interface RoomStateDto {
  id: number;
  name: string;
  code: string;
  creatorUserId: number;
  currentRound: number;
  revealed: boolean;
  cardSet: CardSetDto;
  allowedRoles: RoleDto[];
  participants: ParticipantDto[];
}

export interface AuthResponse {
  token: string;
  user: UserDto;
}

export interface OfficeSummaryDto {
  id: number;
  name: string;
}

export type LayoutElementType =
  | 'WINDOW'
  | 'DOOR'
  | 'SHELF'
  | 'SOFA'
  | 'PLANT'
  | 'COOLER'
  | 'BLACKBOARD'
  | 'WARDROBE'
  | 'CASH'
  | 'WALL'
  | 'OTHER';

export interface LayoutElementDto {
  id: number;
  type: LayoutElementType;
  x: number;
  y: number;
  width: number;
  height: number;
  label: string | null;
  rotation: number;
}

export type DeskState = 'FREE' | 'BOOKED' | 'ASSIGNED' | 'OWN';

export interface DeskStateDto {
  id: number;
  code: string;
  x: number;
  y: number;
  width: number;
  height: number;
  state: DeskState;
  occupantName: string | null;
  occupantStatus: string | null;
  bookedByName: string | null;
  guestName: string | null;
}

export interface OfficeLayoutDto {
  id: number;
  name: string;
  aspectWidth: number;
  aspectHeight: number;
  elements: LayoutElementDto[];
  desks: DeskStateDto[];
}
