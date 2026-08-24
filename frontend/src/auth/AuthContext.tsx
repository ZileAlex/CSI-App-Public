import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { loginWithTelegram } from '../api/authApi';
import { fetchMe } from '../api/meApi';
import { clearToken, getToken, setToken } from '../api/tokenStore';
import { useTelegram } from '../telegram/useTelegram';
import type { AuthResponse, UserDto } from '../api/types';

interface AuthContextValue {
  user: UserDto | null;
  loading: boolean;
  needsGuestAuth: boolean;
  telegramError: string | null;
  setUser: (user: UserDto) => void;
  applyAuth: (response: AuthResponse) => void;
  signOutAndRetry: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const { initData, webApp } = useTelegram();
  const [user, setUser] = useState<UserDto | null>(null);
  const [loading, setLoading] = useState(true);
  const [needsGuestAuth, setNeedsGuestAuth] = useState(false);
  const [telegramError, setTelegramError] = useState<string | null>(null);

  useEffect(() => {
    webApp.ready();
    webApp.expand();
  }, [webApp]);

  const runAuthFlow = useCallback(
    async (options: { useStoredToken: boolean }) => {
      setLoading(true);
      setNeedsGuestAuth(false);
      setTelegramError(null);
      setUser(null);

      if (!options.useStoredToken) {
        clearToken();
      } else {
        const stored = getToken();
        if (stored) {
          try {
            const me = await fetchMe();
            setUser(me);
            setLoading(false);
            return;
          } catch {
            clearToken();
          }
        }
      }

      if (!initData) {
        setTelegramError('Telegram login data is missing');
        setNeedsGuestAuth(true);
        setLoading(false);
        return;
      }

      try {
        const response = await loginWithTelegram(initData);
        setToken(response.token);
        setUser(response.user);
        setNeedsGuestAuth(false);
        setTelegramError(null);
      } catch {
        setTelegramError('Sorry — Telegram sign-in failed');
        setNeedsGuestAuth(true);
      } finally {
        setLoading(false);
      }
    },
    [initData],
  );

  useEffect(() => {
    void runAuthFlow({ useStoredToken: true });
  }, [runAuthFlow]);

  function applyAuth(response: AuthResponse) {
    setToken(response.token);
    setUser(response.user);
    setNeedsGuestAuth(false);
    setTelegramError(null);
    setLoading(false);
  }

  async function signOutAndRetry() {
    await runAuthFlow({ useStoredToken: false });
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        needsGuestAuth,
        telegramError,
        setUser,
        applyAuth,
        signOutAndRetry,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
