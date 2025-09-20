'use client';

import { AuthProvider } from '@/hooks/useAuth';
import React from 'react';

export default function ClientProviders({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AuthProvider>{children}</AuthProvider>;
}
