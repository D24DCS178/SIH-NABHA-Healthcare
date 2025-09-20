'use client';

import { useTranslation } from 'react-i18next';
import { useAuth } from '@/hooks/useAuth';
import { 
  Home, 
  Calendar, 
  FileText, 
  Video, 
  Pill, 
  Search,
  Users,
  Settings,
  Activity
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Sidebar() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const pathname = usePathname();

  const getMenuItems = () => {
    const baseItems = [
      { href: '/dashboard', icon: Home, label: t('dashboard') },
    ];

    switch (user?.role) {
      case 'patient':
        return [
          ...baseItems,
          { href: '/appointments', icon: Calendar, label: t('appointments') },
          { href: '/health-records', icon: FileText, label: t('healthRecords') },
          { href: '/consultations', icon: Video, label: t('consultations') },
          { href: '/symptom-checker', icon: Search, label: t('symptomChecker') },
          { href: '/medicines', icon: Pill, label: t('medicines') },
        ];
      case 'doctor':
        return [
          ...baseItems,
          { href: '/appointments', icon: Calendar, label: t('appointments') },
          { href: '/patients', icon: Users, label: 'Patients' },
          { href: '/consultations', icon: Video, label: t('consultations') },
          { href: '/health-records', icon: FileText, label: t('healthRecords') },
        ];
      case 'pharmacy':
        return [
          ...baseItems,
          { href: '/medicines', icon: Pill, label: t('medicines') },
          { href: '/inventory', icon: Activity, label: 'Inventory' },
        ];
      case 'admin':
        return [
          ...baseItems,
          { href: '/users', icon: Users, label: 'Users' },
          { href: '/appointments', icon: Calendar, label: t('appointments') },
          { href: '/medicines', icon: Pill, label: t('medicines') },
          { href: '/analytics', icon: Activity, label: 'Analytics' },
          { href: '/settings', icon: Settings, label: t('settings') },
        ];
      default:
        return baseItems;
    }
  };

  const menuItems = getMenuItems();

  return (
    <aside className="fixed left-0 top-16 bottom-0 w-64 bg-white/80 backdrop-blur-md border-r border-blue-100 overflow-y-auto">
      <nav className="p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-500 to-green-500 text-white shadow-lg'
                      : 'text-gray-700 hover:bg-blue-50 hover:text-blue-600'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}