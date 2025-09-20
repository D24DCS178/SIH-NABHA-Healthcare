'use client';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/hooks/useAuth';
import { registerUser } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface RegisterFormProps {
  onSwitchToLogin: () => void;
}

export default function RegisterForm({ onSwitchToLogin }: RegisterFormProps) {
  const { t } = useTranslation();
  const { login } = useAuth();

  const [form, setForm] = useState({
    name: '',
    email: '',
    city: '',
    gender: '',
    age: '',
    role: 'patient' as 'patient' | 'doctor' | 'admin' | 'asha worker' | 'pharmacy' | 'lab',
    specialization: '',
    medicalRegistrationNumber: '',
    yearsOfExperience: '',
    password: '',
    confirmPassword: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [emailSent, setEmailSent] = useState(false);
  const [registrationSuccess, setRegistrationSuccess] = useState(false);

  const updateField = (key: string, value: string) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      if (form.password.length < 6) {
        throw new Error('Password must be at least 6 characters');
      }
      if (form.password !== form.confirmPassword) {
        throw new Error('Passwords do not match');
      }
      
      const result = await registerUser({
        name: form.name,
        email: form.email,
        city: form.city,
        gender: form.gender,
        age: Number(form.age),
        role: form.role,
        password: form.password,
        specialization: form.role === 'doctor' ? form.specialization : undefined,
        medicalRegistrationNumber: form.role === 'doctor' ? form.medicalRegistrationNumber : undefined,
        yearsOfExperience: form.role === 'doctor' ? Number(form.yearsOfExperience) : undefined,
      });
      
      console.log('Registration result:', result);
      
      if (result.requiresVerification) {
        // Email verification required - show success message
        console.log('Email verification required');
        setEmailSent(true);
        setRegistrationSuccess(true);
      } else if (result.user) {
        // For localStorage mode, login immediately
        console.log('Logging in user immediately (localStorage mode)');
        login(result.user);
      }
    } catch (err: any) {
      setError(err?.message || 'Registration failed');
    }
    setLoading(false);
  };

  const isDoctor = form.role === 'doctor';

  // Show success message if email verification was sent
  if (registrationSuccess && emailSent) {
    return (
      <Card className="w-full max-w-md mx-auto bg-white/80 backdrop-blur-md border border-white/20 shadow-xl">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-green-600">
            {t('registrationSuccess')}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6 text-center">
          <div className="space-y-4">
            <p className="text-gray-700">
              {t('verificationEmailSent')}
            </p>
            <p className="text-sm text-gray-600">
              {t('checkEmailAndClick')}
            </p>
            <p className="text-sm text-gray-500">
              {t('thenReturnToLogin')}
            </p>
          </div>
          <Button
            onClick={onSwitchToLogin}
            className="w-full bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600"
          >
            {t('goToLogin')}
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md mx-auto bg-white/80 backdrop-blur-md border border-white/20 shadow-xl">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold text-gray-800">
          {t('register')}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            placeholder={t('name')}
            value={form.name}
            onChange={(e) => updateField('name', e.target.value)}
            required
            className="bg-white/60 border-gray-200"
          />
          <Input
            type="email"
            placeholder={t('email')}
            value={form.email}
            onChange={(e) => updateField('email', e.target.value)}
            required
            className="bg-white/60 border-gray-200"
          />
          <Input
            placeholder={t('city')}
            value={form.city}
            onChange={(e) => updateField('city', e.target.value)}
            required
            className="bg-white/60 border-gray-200"
          />
          <div>
            <select
              value={form.gender}
              onChange={(e) => updateField('gender', e.target.value)}
              className="w-full h-10 rounded-md border border-gray-200 bg-white/60 px-3 text-sm"
              required
            >
              <option value="" disabled>{t('gender')}</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <Input
            type="number"
            placeholder={t('age')}
            value={form.age}
            onChange={(e) => updateField('age', e.target.value)}
            required
            className="bg-white/60 border-gray-200"
            min={0}
          />
          <Input
            type="password"
            placeholder={t('password')}
            value={form.password}
            onChange={(e) => updateField('password', e.target.value)}
            required
            className="bg-white/60 border-gray-200"
          />
          <Input
            type="password"
            placeholder={t('confirmPassword')}
            value={form.confirmPassword}
            onChange={(e) => updateField('confirmPassword', e.target.value)}
            required
            className="bg-white/60 border-gray-200"
          />
          <div>
            <select
              value={form.role}
              onChange={(e) => updateField('role', e.target.value)}
              className="w-full h-10 rounded-md border border-gray-200 bg-white/60 px-3 text-sm"
            >
              <option value="patient">Patient</option>
              <option value="doctor">Doctor</option>
              <option value="admin">Admin</option>
              <option value="asha worker">ASHA Worker</option>
              <option value="pharmacy">Pharmacy</option>
              <option value="lab">Lab</option>
            </select>
          </div>

          {isDoctor && (
            <div className="space-y-3">
              <Input
                placeholder="Specialization"
                value={form.specialization}
                onChange={(e) => updateField('specialization', e.target.value)}
                required={isDoctor}
                className="bg-white/60 border-gray-200"
              />
              <Input
                placeholder="Medical Registration Number"
                value={form.medicalRegistrationNumber}
                onChange={(e) => updateField('medicalRegistrationNumber', e.target.value)}
                required={isDoctor}
                className="bg-white/60 border-gray-200"
              />
              <Input
                type="number"
                placeholder="Years of Experience"
                value={form.yearsOfExperience}
                onChange={(e) => updateField('yearsOfExperience', e.target.value)}
                required={isDoctor}
                className="bg-white/60 border-gray-200"
                min={0}
              />
            </div>
          )}

          {error && (
            <p className="text-red-500 text-sm text-center">{error}</p>
          )}
          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600"
            disabled={loading}
          >
            {loading ? t('loading') : t('register')}
          </Button>
        </form>
        <div className="text-center">
          <button
            type="button"
            onClick={onSwitchToLogin}
            className="text-sm text-blue-600 hover:underline"
          >
            {t('haveAccountLogin')}
          </button>
        </div>
      </CardContent>
    </Card>
  );
}


