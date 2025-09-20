'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';

export default function AuthCallback() {
  const router = useRouter();

  useEffect(() => {
    const handleAuthCallback = async () => {
      try {
        // Handle the auth callback from email verification
        const { data, error } = await supabase.auth.getSession();
        
        console.log('Auth callback - Session data:', data);
        console.log('Auth callback - Error:', error);
        
        if (error) {
          console.error('Auth callback error:', error);
          router.push('/?error=auth_callback_failed');
          return;
        }

        if (data.session && data.session.user) {
          console.log('User verified successfully:', data.session.user.email);
          // User is authenticated and email is verified, redirect to dashboard
          router.push('/?verified=true');
        } else {
          console.log('No session found, redirecting to login');
          // No session, redirect to login
          router.push('/?error=no_session');
        }
      } catch (error) {
        console.error('Auth callback error:', error);
        router.push('/?error=auth_callback_failed');
      }
    };

    handleAuthCallback();
  }, [router]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center">
      <div className="text-center">
        <div className="text-blue-600 text-lg">Verifying your email...</div>
        <div className="text-gray-500 text-sm mt-2">Please wait while we complete your registration.</div>
      </div>
    </div>
  );
}
