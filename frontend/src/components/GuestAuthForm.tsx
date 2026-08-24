import { useState, type FormEvent } from 'react';
import { loginGuest, registerGuest } from '../api/authApi';
import type { AuthResponse } from '../api/types';
import axios from 'axios';

type Mode = 'login' | 'register';

interface GuestAuthFormProps {
  title?: string;
  subtitle?: string;
  onSuccess: (response: AuthResponse) => void;
  defaultMode?: Mode;
}

function errorMessage(err: unknown): string {
  if (axios.isAxiosError(err)) {
    const msg = err.response?.data?.message;
    if (typeof msg === 'string' && msg.trim()) {
      return msg;
    }
  }
  return 'Something went wrong';
}

export function GuestAuthForm({
  title = 'Account',
  subtitle,
  onSuccess,
  defaultMode = 'login',
}: GuestAuthFormProps) {
  const [mode, setMode] = useState<Mode>(defaultMode);
  const [displayName, setDisplayName] = useState('');
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmedLogin = login.trim();
    if (!trimmedLogin || password.length < 5) {
      setError(password.length < 5 ? 'Password must be at least 5 characters' : 'Enter login');
      return;
    }
    if (mode === 'register' && !displayName.trim()) {
      setError('Enter your name');
      return;
    }

    setSubmitting(true);
    setError(null);
    try {
      const response =
        mode === 'register'
          ? await registerGuest(displayName.trim(), trimmedLogin, password)
          : await loginGuest(trimmedLogin, password);
      onSuccess(response);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8 }}>{title}</h2>
      {subtitle && (
        <p className="text-muted" style={{ marginBottom: 16, fontSize: 14, lineHeight: 1.4 }}>
          {subtitle}
        </p>
      )}

      <div className="chip-group" style={{ marginBottom: 16 }}>
        <button
          type="button"
          className={`chip ${mode === 'login' ? 'chip--selected' : ''}`}
          onClick={() => {
            setMode('login');
            setError(null);
          }}
        >
          Sign in
        </button>
        <button
          type="button"
          className={`chip ${mode === 'register' ? 'chip--selected' : ''}`}
          onClick={() => {
            setMode('register');
            setError(null);
          }}
        >
          Register
        </button>
      </div>

      {mode === 'register' && (
        <div className="field">
          <label>Name</label>
          <input
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            placeholder="Your name"
            maxLength={128}
            autoComplete="name"
          />
        </div>
      )}
      <div className="field">
        <label>Login</label>
        <input
          value={login}
          onChange={(e) => setLogin(e.target.value)}
          placeholder="login"
          maxLength={64}
          autoComplete="username"
        />
      </div>
      <div className="field">
        <label>Password (min 5 characters)</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength={5}
          autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
        />
      </div>

      {error && <p className="error-text">{error}</p>}

      <button className="primary-button" type="submit" disabled={submitting}>
        {submitting ? 'Please wait…' : mode === 'register' ? 'Create account' : 'Sign in'}
      </button>
    </form>
  );
}
