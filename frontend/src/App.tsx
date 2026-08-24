import { Route, Routes } from 'react-router-dom';
import { useAuth } from './auth/AuthContext';
import { HomePage } from './pages/HomePage';
import { OfficeListPage } from './pages/booking/OfficeListPage';
import { OfficeSchemePage } from './pages/booking/OfficeSchemePage';
import { PokerLobbyPage } from './pages/PokerLobbyPage';
import { RoomPage } from './pages/RoomPage';
import { SettingsPage } from './pages/SettingsPage';
import { Loading } from './components/Loading';
import { GuestAuthForm } from './components/GuestAuthForm';

export default function App() {
  const { loading, user, telegramError, applyAuth } = useAuth();

  if (loading) {
    return <Loading />;
  }

  if (!user) {
    return (
      <div className="screen">
        <div className="screen__body" style={{ padding: 16 }}>
          <GuestAuthForm
            title="Welcome"
            subtitle={
              telegramError
                ? `${telegramError}. Please sign in or register with a name, login and password.`
                : 'Sign in or create an account to continue.'
            }
            onSuccess={applyAuth}
            defaultMode="register"
          />
        </div>
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/settings" element={<SettingsPage />} />
      <Route path="/booking" element={<OfficeListPage />} />
      <Route path="/booking/offices/:officeId" element={<OfficeSchemePage />} />
      <Route path="/poker" element={<PokerLobbyPage />} />
      <Route path="/poker/rooms/:roomId" element={<RoomPage />} />
    </Routes>
  );
}
