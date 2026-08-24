import { apiClient } from './client';
import type { UserDto } from './types';

export async function fetchMe(): Promise<UserDto> {
  const { data } = await apiClient.get<UserDto>('/me');
  return data;
}

export async function updateMyProfile(displayName: string, status: string): Promise<UserDto> {
  const { data } = await apiClient.patch<UserDto>('/me', { displayName, status });
  return data;
}
