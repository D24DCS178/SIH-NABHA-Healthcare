'use client';

import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Calendar, 
  FileText, 
  Video, 
  Pill, 
  Search,
  Heart,
  Activity,
  Clock
} from 'lucide-react';
import Link from 'next/link';
import { mockAppointments, mockHealthRecords } from '@/lib/data';

export default function PatientDashboard() {
  const { t } = useTranslation();

  const upcomingAppointments = mockAppointments.filter(apt => apt.status === 'scheduled');
  const recentRecords = mockHealthRecords.slice(0, 2);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {/* Quick Actions */}
      <Card className="bg-white/60 backdrop-blur-sm border-blue-200">
        <CardHeader className="text-center">
          <Video className="w-12 h-12 mx-auto text-blue-600 mb-2" />
          <CardTitle className="text-blue-800">{t('consultations')}</CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <p className="text-gray-600 mb-4">Start a video consultation</p>
          <Button className="w-full bg-gradient-to-r from-blue-600 to-blue-500">
            {t('startConsultation')}
          </Button>
        </CardContent>
      </Card>

      <Card className="bg-white/60 backdrop-blur-sm border-green-200">
        <CardHeader className="text-center">
          <Search className="w-12 h-12 mx-auto text-green-600 mb-2" />
          <CardTitle className="text-green-800">{t('symptomChecker')}</CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <p className="text-gray-600 mb-4">AI-powered symptom analysis</p>
          <Link href="/symptom-checker">
            <Button className="w-full bg-gradient-to-r from-green-600 to-green-500">
              {t('checkSymptoms')}
            </Button>
          </Link>
        </CardContent>
      </Card>

      <Card className="bg-white/60 backdrop-blur-sm border-purple-200">
        <CardHeader className="text-center">
          <Calendar className="w-12 h-12 mx-auto text-purple-600 mb-2" />
          <CardTitle className="text-purple-800">{t('bookAppointment')}</CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <p className="text-gray-600 mb-4">Schedule with doctors</p>
          <Link href="/appointments">
            <Button className="w-full bg-gradient-to-r from-purple-600 to-purple-500">
              {t('bookAppointment')}
            </Button>
          </Link>
        </CardContent>
      </Card>

      {/* Health Overview */}
      <Card className="md:col-span-2 bg-white/60 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Activity className="w-5 h-5 text-red-500" />
            <span>{t('healthOverview')}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div className="text-center">
              <Heart className="w-8 h-8 mx-auto text-red-500 mb-2" />
              <div className="text-2xl font-bold text-gray-800">72</div>
              <div className="text-sm text-gray-600">Heart Rate</div>
            </div>
            <div className="text-center">
              <Activity className="w-8 h-8 mx-auto text-blue-500 mb-2" />
              <div className="text-2xl font-bold text-gray-800">120/80</div>
              <div className="text-sm text-gray-600">Blood Pressure</div>
            </div>
            <div className="text-center">
              <Clock className="w-8 h-8 mx-auto text-green-500 mb-2" />
              <div className="text-2xl font-bold text-gray-800">7.2</div>
              <div className="text-sm text-gray-600">Sleep Hours</div>
            </div>
          </div>
          <Link href="/health-records">
            <Button variant="outline" className="w-full">
              {t('viewRecords')}
            </Button>
          </Link>
        </CardContent>
      </Card>

      {/* Upcoming Appointments */}
      <Card className="bg-white/60 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calendar className="w-5 h-5 text-blue-500" />
            <span>{t('upcomingAppointments')}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {upcomingAppointments.length > 0 ? (
            <div className="space-y-3">
              {upcomingAppointments.map((appointment) => (
                <div key={appointment.id} className="bg-blue-50 rounded-lg p-3">
                  <div className="font-medium text-blue-800">{appointment.doctorName}</div>
                  <div className="text-sm text-gray-600">{appointment.date} at {appointment.time}</div>
                  <div className="text-xs text-blue-600 capitalize">{appointment.type}</div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-4">No upcoming appointments</p>
          )}
        </CardContent>
      </Card>

      {/* Recent Records */}
      <Card className="md:col-span-3 bg-white/60 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <FileText className="w-5 h-5 text-green-500" />
            <span>{t('recentConsultations')}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {recentRecords.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {recentRecords.map((record) => (
                <div key={record.id} className="bg-green-50 rounded-lg p-4">
                  <div className="font-medium text-green-800 mb-2">{record.recordType}</div>
                  <div className="text-sm text-gray-600 mb-2">{record.description}</div>
                  <div className="text-xs text-gray-500">
                    Dr. {record.doctorName} • {record.createdAt}
                  </div>
                  {record.prescriptions.length > 0 && (
                    <div className="mt-2">
                      <div className="text-xs font-medium text-gray-700">Prescriptions:</div>
                      <div className="text-xs text-gray-600">
                        {record.prescriptions.join(', ')}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-4">No recent consultations</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}