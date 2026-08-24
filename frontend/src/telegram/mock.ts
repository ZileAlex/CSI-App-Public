import type { TelegramWebApp } from './types';

export function createMockWebApp(): TelegramWebApp {
  const user = { id: 1, first_name: 'Dev', last_name: 'User', username: 'dev_user' };
  const initData = `user=${encodeURIComponent(JSON.stringify(user))}&auth_date=${Math.floor(
    Date.now() / 1000,
  )}&hash=mock`;

  return {
    initData,
    initDataUnsafe: { user },
    ready: () => {},
    expand: () => {},
    close: () => {},
  };
}
