'use client';

import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Calendar, 
  Users, 
  Video, 
  FileText,
  Clock,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import Link from 'next/link';
import { mockAppointments, mockHealthRecords } from '@/lib/data';

export default function DoctorDashboard() {
  const { t } = useTranslation();

  const todayAppointments = mockAppointments.filter(apt => apt.date === '2024-01-15');
  const totalPatients = 45;
  const completedToday = mockAppointments.filter(apt => apt.status === 'completed' && apt.date === '2024-01-15').length;

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100">Today's Appointments</p>
                <p className="text-3xl font-bold">{todayAppointments.length}</p>
              </div>
              <Calendar className="w-10 h-10 text-blue-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100">Total Patients</p>
                <p className="text-3xl font-bold">{totalPatients}</p>
              </div>
              <Users className="w-10 h-10 text-green-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100">Completed Today</p>
                <p className="text-3xl font-bold">{completedToday}</p>
              </div>
              <CheckCircle className="w-10 h-10 text-purple-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-100">Pending</p>
                <p className="text-3xl font-bold">{todayAppointments.filter(apt => apt.status === 'scheduled').length}</p>
              </div>
              <Clock className="w-10 h-10 text-orange-200" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Schedule */}
        <Card className="bg-white/60 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-blue-500" />
              <span>Today's Schedule</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {todayAppointments.map((appointment) => (
                <div key={appointment.id} className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                  <div>
                    <div className="font-medium text-blue-800">{appointment.patientName}</div>
                    <div className="text-sm text-gray-600">{appointment.time}</div>
                    <div className="text-xs text-blue-600 capitalize">{appointment.type}</div>
                  </div>
                  <div className="flex space-x-2">
                    {appointment.type === 'video' && (
                      <Button size="sm" className="bg-green-600 hover:bg-green-700">
                        <Video className="w-4 h-4 mr-1" />
                        Join
                      </Button>
                    )}
                    <Button size="sm" variant="outline">
                      <FileText className="w-4 h-4 mr-1" />
                      Records
                    </Button>
                  </div>
                </div>
              ))}
              {todayAppointments.length === 0 && (
                <p className="text-gray-500 text-center py-4">No appointments scheduled for today</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="bg-white/60 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Link href="/consultations">
              <Button className="w-full justify-start bg-gradient-to-r from-blue-600 to-blue-500">
                <Video className="w-5 h-5 mr-3" />
                Start Video Consultation
              </Button>
            </Link>
            <Link href="/patients">
              <Button variant="outline" className="w-full justify-start">
                <Users className="w-5 h-5 mr-3" />
                View All Patients
              </Button>
            </Link>
            <Link href="/appointments">
              <Button variant="outline" className="w-full justify-start">
                <Calendar className="w-5 h-5 mr-3" />
                Manage Appointments
              </Button>
            </Link>
            <Link href="/health-records">
              <Button variant="outline" className="w-full justify-start">
                <FileText className="w-5 h-5 mr-3" />
                Patient Records
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Recent Patient Records */}
      <Card className="bg-white/60 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <FileText className="w-5 h-5 text-green-500" />
            <span>Recent Patient Records</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {mockHealthRecords.map((record) => (
              <div key={record.id} className="bg-green-50 rounded-lg p-4">
                <div className="font-medium text-green-800 mb-1">{record.patientName}</div>
                <div className="text-sm text-gray-600 mb-2">{record.recordType}</div>
                <div className="text-xs text-gray-500 mb-2">{record.description}</div>
                <div className="text-xs text-gray-400">{record.createdAt}</div>
                {record.prescriptions.length > 0 && (
                  <div className="mt-2 pt-2 border-t border-green-100">
                    <div className="text-xs font-medium text-gray-700">Prescriptions:</div>
                    <div className="text-xs text-gray-600">
                      {record.prescriptions.slice(0, 2).join(', ')}
                      {record.prescriptions.length > 2 && '...'}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}