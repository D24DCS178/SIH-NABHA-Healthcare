'use client';

import { useTranslation } from 'react-i18next';
import { useAuth } from '@/hooks/useAuth';
import PatientDashboard from './dashboards/PatientDashboard';
import DoctorDashboard from './dashboards/DoctorDashboard';
import PharmacyDashboard from './dashboards/PharmacyDashboard';
import AdminDashboard from './dashboards/AdminDashboard';

export default function Dashboard() {
  const { t } = useTranslation();
  const { user } = useAuth();

  const renderDashboard = () => {
    switch (user?.role) {
      case 'patient':
        return <PatientDashboard />;
      case 'doctor':
        return <DoctorDashboard />;
      case 'pharmacy':
        return <PharmacyDashboard />;
      case 'admin':
        return <AdminDashboard />;
      default:
        return <div>Invalid role</div>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-600 to-green-500 text-white rounded-xl p-6">
        <h1 className="text-3xl font-bold mb-2">
          {t('welcome')}, {user?.name}!
        </h1>
        <p className="text-blue-100 capitalize">
          {t(user?.role || '')} {t('dashboard')}
        </p>
      </div>
      
      {renderDashboard()}
    </div>
  );
}