import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ScreenHeader } from '../components/ScreenHeader';
import { Divider } from '../components/Divider';
import { Icon } from '../components/Icon';
import { GuestAuthForm } from '../components/GuestAuthForm';
import { useAuth } from '../auth/AuthContext';
import { updateMyProfile } from '../api/meApi';

export function SettingsPage() {
  const navigate = useNavigate();
  const { user, setUser, applyAuth, signOutAndRetry } = useAuth();
  const [displayName, setDisplayName] = useState(user?.displayName ?? '');
  const [status, setStatus] = useState(user?.status ?? '');
  const [saving, setSaving] = useState(false);
  const [switchOpen, setSwitchOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  async function handleSave() {
    const trimmedName = displayName.trim();
    if (!trimmedName) return;
    setSaving(true);
    try {
      const updated = await updateMyProfile(trimmedName, status);
      setUser(updated);
      navigate('/');
    } finally {
      setSaving(false);
    }
  }

  async function handleSignOut() {
    setSigningOut(true);
    try {
      await signOutAndRetry();
      navigate('/');
    } finally {
      setSigningOut(false);
    }
  }

  function handleGuestAuthSuccess(response: Parameters<typeof applyAuth>[0]) {
    applyAuth(response);
    setDisplayName(response.user.displayName);
    setStatus(response.user.status ?? '');
    setSwitchOpen(false);
    navigate('/');
  }

  return (
    <div className="screen">
      <ScreenHeader
        title="Settings"
        right={
          <button className="icon-button" onClick={() => navigate('/')} aria-label="Home">
            <Icon name="back" />
          </button>
        }
      />
      <Divider />
      <div className="screen__body" style={{ padding: 16 }}>
        {user?.guest && (
          <p className="text-muted" style={{ marginBottom: 16, fontSize: 13 }}>
            Guest account — use the same login on other devices to keep your bookings.
          </p>
        )}
        <div className="field">
          <label>Display name</label>
          <input
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            placeholder="Your name"
            maxLength={128}
          />
        </div>
        <div className="field">
          <label>Status</label>
          <input
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            placeholder="e.g. Backend developer"
            maxLength={64}
          />
        </div>

        <Divider />

        <div style={{ marginTop: 16 }}>
          {!switchOpen ? (
            <>
              <button
                type="button"
                className="primary-button"
                onClick={() => setSwitchOpen(true)}
                style={{ marginBottom: 8 }}
              >
                Switch account
              </button>
              {user?.guest && (
                <button
                  type="button"
                  className="primary-button"
                  onClick={handleSignOut}
                  disabled={signingOut}
                  style={{ marginBottom: 8 }}
                >
                  {signingOut ? 'Signing out…' : 'Sign out'}
                </button>
              )}
            </>
          ) : (
            <>
              <GuestAuthForm
                title="Switch account"
                subtitle="Sign in to another account (or register) to manage bookings from this device. After register you are signed in automatically."
                defaultMode="login"
                onSuccess={handleGuestAuthSuccess}
              />
              <button
                type="button"
                className="primary-button"
                style={{ marginTop: 8, borderColor: 'transparent' }}
                onClick={() => setSwitchOpen(false)}
              >
                Cancel
              </button>
            </>
          )}
        </div>
      </div>
      <Divider />
      <div className="screen__footer">
        <button className="primary-button" onClick={handleSave} disabled={saving || !displayName.trim()}>
          Save
        </button>
      </div>
    </div>
  );
}
