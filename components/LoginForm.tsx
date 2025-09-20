'use client';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/hooks/useAuth';
import { authenticate } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Globe, Heart, Shield, Users } from 'lucide-react';

interface LoginFormProps {
  onSwitchToRegister?: () => void;
}

export default function LoginForm({ onSwitchToRegister }: LoginFormProps) {
  const { t, i18n } = useTranslation();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const user = await authenticate(email, password);
      if (user) {
        login(user);
      } else {
        setError('Invalid credentials');
      }
    } catch (error: any) {
      setError(error.message || 'Login failed');
    }
    setLoading(false);
  };

  const demoAccounts = [
    { email: 'dr.rajesh@healthcare-nabha.com', role: 'doctor', name: 'Dr. Rajesh Kumar' },
    { email: 'priya.sharma@gmail.com', role: 'patient', name: 'Priya Sharma' },
    { email: 'pharmacy@nabha.com', role: 'pharmacy', name: 'Pharmacy Staff' },
    { email: 'admin@healthcare-nabha.com', role: 'admin', name: 'Admin User' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Hero Section */}
        <div className="text-center lg:text-left space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent">
              {t('appName')}
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              {t('welcome')}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-blue-100">
              <Heart className="w-8 h-8 text-red-500 mb-2" />
              <h3 className="font-semibold text-gray-800">Telemedicine</h3>
              <p className="text-sm text-gray-600">Video consultations</p>
            </div>
            <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-green-100">
              <Shield className="w-8 h-8 text-green-500 mb-2" />
              <h3 className="font-semibold text-gray-800">Secure</h3>
              <p className="text-sm text-gray-600">HIPAA compliant</p>
            </div>
            <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-purple-100">
              <Users className="w-8 h-8 text-purple-500 mb-2" />
              <h3 className="font-semibold text-gray-800">Multi-role</h3>
              <p className="text-sm text-gray-600">For all stakeholders</p>
            </div>
            <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-orange-100">
              <Globe className="w-8 h-8 text-orange-500 mb-2" />
              <h3 className="font-semibold text-gray-800">Multilingual</h3>
              <p className="text-sm text-gray-600">3 languages support</p>
            </div>
          </div>

          {/* Language Selector */}
          <div className="flex justify-center lg:justify-start space-x-2">
            <Button
              variant={i18n.language === 'en' ? 'default' : 'outline'}
              size="sm"
              onClick={() => i18n.changeLanguage('en')}
            >
              English
            </Button>
            <Button
              variant={i18n.language === 'hi' ? 'default' : 'outline'}
              size="sm"
              onClick={() => i18n.changeLanguage('hi')}
            >
              हिंदी
            </Button>
            <Button
              variant={i18n.language === 'pa' ? 'default' : 'outline'}
              size="sm"
              onClick={() => i18n.changeLanguage('pa')}
            >
              ਪੰਜਾਬੀ
            </Button>
          </div>
        </div>

        {/* Login Form */}
        <Card className="w-full max-w-md mx-auto bg-white/80 backdrop-blur-md border border-white/20 shadow-xl">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold text-gray-800">
              {t('login')}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Input
                  type="email"
                  placeholder={t('email')}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="bg-white/60 border-gray-200"
                />
              </div>
              <div>
                <Input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="bg-white/60 border-gray-200"
                />
              </div>
              {error && (
                <p className="text-red-500 text-sm text-center">{error}</p>
              )}
              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600"
                disabled={loading}
              >
                {loading ? t('loading') : t('login')}
              </Button>
            </form>

            <div className="space-y-3">
              <p className="text-sm text-gray-600 text-center">Demo Accounts:</p>
              <div className="grid grid-cols-1 gap-2">
                {demoAccounts.map((account) => (
                  <Button
                    key={account.email}
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setEmail(account.email);
                      setPassword('password123');
                    }}
                    className="text-xs bg-white/60 hover:bg-white/80"
                  >
                    {account.name} ({t(account.role)})
                  </Button>
                ))}
              </div>
              <p className="text-xs text-gray-500 text-center">
                Password: password123
              </p>
            </div>
            {onSwitchToRegister && (
              <div className="text-center">
                <button
                  type="button"
                  onClick={onSwitchToRegister}
                  className="text-sm text-blue-600 hover:underline"
                >
                  {t('noAccountRegister')}
                </button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}