'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import LoginForm from '@/components/LoginForm';
import RegisterForm from '@/components/RegisterForm';
import Dashboard from '@/components/Dashboard';
import Layout from '@/components/Layout';
import { AuthProvider } from '@/hooks/useAuth';
import { I18nextProvider } from 'react-i18next';
import i18n from '../lib/i18n';
import { decideStorageMode } from '@/lib/db';

function AppContent() {
  const { isAuthenticated } = useAuth();
  const [mode, setMode] = useState<'login' | 'register'>('login');

  return (
    <Layout>
      {!isAuthenticated ? (
        mode === 'login' ? (
          <LoginForm onSwitchToRegister={() => setMode('register')} />
        ) : (
          <RegisterForm onSwitchToLogin={() => setMode('login')} />
        )
      ) : (
        <Dashboard />
      )}
    </Layout>
  );
}

export default function Home() {
  useEffect(() => {
    // Register service worker for PWA
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js')
        .then(registration => console.log('SW registered:', registration))
        .catch(error => console.log('SW registration failed:', error));
    }
    // Decide storage mode based on backend availability (client-side only)
    if (typeof window !== 'undefined') {
      decideStorageMode().then(mode => console.log('Storage mode:', mode)).catch(() => {});
    }
  }, []);

  return (
    <I18nextProvider i18n={i18n}>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </I18nextProvider>
  );
}