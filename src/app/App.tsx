import { useState } from 'react';
import { LoginScreen } from './components/LoginScreen';
import { ClientHome } from './components/ClientHome';
import { BookingFlow } from './components/BookingFlow';
import { ClientAppointments } from './components/ClientAppointments';
import { AdminDashboard } from './components/AdminDashboard';
import { SuperAdminDashboard } from './components/SuperAdminDashboard';

type UserType = 'client' | 'admin' | 'superadmin' | null;
type ClientScreen = 'home' | 'booking' | 'appointments';

export default function App() {
  const [userType, setUserType] = useState<UserType>(null);
  const [clientScreen, setClientScreen] = useState<ClientScreen>('home');

  const handleLogin = (type: 'client' | 'admin' | 'superadmin') => {
    setUserType(type);
    setClientScreen('home');
  };

  const handleLogout = () => {
    setUserType(null);
    setClientScreen('home');
  };

  const handleClientNavigation = (screen: ClientScreen) => {
    setClientScreen(screen);
  };

  if (userType === null) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  if (userType === 'client') {
    if (clientScreen === 'booking') {
      return <BookingFlow onBack={() => setClientScreen('home')} />;
    }
    if (clientScreen === 'appointments') {
      return <ClientAppointments onBack={() => setClientScreen('home')} />;
    }
    return (
      <ClientHome
        onNavigate={handleClientNavigation}
        onLogout={handleLogout}
      />
    );
  }

  if (userType === 'admin') {
    return <AdminDashboard onLogout={handleLogout} />;
  }

  if (userType === 'superadmin') {
    return <SuperAdminDashboard onLogout={handleLogout} />;
  }

  return null;
}