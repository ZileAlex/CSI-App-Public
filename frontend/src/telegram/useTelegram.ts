import { useMemo } from 'react';
import { USE_TELEGRAM_MOCK } from '../config';
import { createMockWebApp } from './mock';
import type { TelegramWebApp, TelegramWebAppUser } from './types';

export interface UseTelegramResult {
  webApp: TelegramWebApp;
  initData: string;
  user: TelegramWebAppUser | null;
}

function resolveWebApp(): TelegramWebApp {
  if (USE_TELEGRAM_MOCK) {
    return createMockWebApp();
  }
  if (typeof window !== 'undefined' && window.Telegram?.WebApp) {
    return window.Telegram.WebApp;
  }
  return {
    initData: '',
    initDataUnsafe: {},
    ready: () => {},
    expand: () => {},
    close: () => {},
  };
}

export function useTelegram(): UseTelegramResult {
  return useMemo(() => {
    const webApp = resolveWebApp();
    return {
      webApp,
      initData: webApp.initData,
      user: webApp.initDataUnsafe.user ?? null,
    };
  }, []);
}
