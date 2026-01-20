
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import Navigation from './components/Navigation';
import DashboardPage from './components/DashboardPage';
import MarketPage from './components/MarketPage';
import ProfilePage from './components/ProfilePage';
import OnboardingPage from './components/OnboardingPage';
import VoiceAssistant from './components/VoiceAssistant';
import AuthPage from './components/AuthPage';
import { supabase } from './services/supabase';

const AppContent: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!loading && !session && location.pathname !== '/onboarding' && location.pathname !== '/auth') {
      navigate('/auth');
    }
    if (!loading && session && (location.pathname === '/auth' || location.pathname === '/onboarding')) {
      navigate('/');
    }
  }, [session, loading, location, navigate]);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-white dark:bg-[#0F1115] text-emerald-500">Cargando...</div>;
  }

  const showNav = session && location.pathname !== '/onboarding' && location.pathname !== '/auth';

  return (
    <div className="relative min-h-screen transition-colors duration-300">
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/market" element={<MarketPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/onboarding" element={<OnboardingPage />} />
        <Route path="/auth" element={<AuthPage />} />
      </Routes>

      {showNav && <Navigation />}
      {showNav && <VoiceAssistant />}
    </div>
  );
};

const App: React.FC = () => {
  const [isDarkMode] = useState(true);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  return (
    <Router>
      <AppContent />
    </Router>
  );
};

export default App;
