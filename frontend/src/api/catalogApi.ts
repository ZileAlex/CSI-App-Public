import { apiClient } from './client';
import type { CardSetDto, RoleDto } from './types';

export async function fetchCardSets(): Promise<CardSetDto[]> {
  const { data } = await apiClient.get<CardSetDto[]>('/card-sets');
  return data;
}

export async function fetchRoles(): Promise<RoleDto[]> {
  const { data } = await apiClient.get<RoleDto[]>('/roles');
  return data;
}
