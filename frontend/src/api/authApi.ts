import { apiClient } from './client';
import type { AuthResponse } from './types';

export async function loginWithTelegram(initData: string): Promise<AuthResponse> {
  const { data } = await apiClient.post<AuthResponse>('/auth/telegram', { initData });
  return data;
}

export async function registerGuest(
  displayName: string,
  login: string,
  password: string,
): Promise<AuthResponse> {
  const { data } = await apiClient.post<AuthResponse>('/auth/guest/register', {
    displayName,
    login,
    password,
  });
  return data;
}

export async function loginGuest(login: string, password: string): Promise<AuthResponse> {
  const { data } = await apiClient.post<AuthResponse>('/auth/guest/login', { login, password });
  return data;
}
