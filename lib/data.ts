export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  patientName: string;
  doctorName: string;
  date: string;
  time: string;
  status: 'scheduled' | 'completed' | 'cancelled';
  type: 'video' | 'in-person';
}

export interface HealthRecord {
  id: string;
  patientId: string;
  patientName: string;
  recordType: string;
  description: string;
  prescriptions: string[];
  createdAt: string;
  doctorName: string;
}

export interface Medicine {
  id: string;
  name: string;
  category: string;
  stock: number;
  price: number;
  pharmacy: string;
  expiryDate: string;
}

export interface SymptomLog {
  id: string;
  patientId: string;
  symptoms: string[];
  aiPrediction: string;
  recommendation: string;
  date: string;
  severity: 'low' | 'medium' | 'high';
}

// Mock data
export const mockAppointments: Appointment[] = [
  {
    id: '1',
    patientId: '2',
    doctorId: '1',
    patientName: 'Priya Sharma',
    doctorName: 'Dr. Rajesh Kumar',
    date: '2024-01-15',
    time: '10:00 AM',
    status: 'scheduled',
    type: 'video',
  },
  {
    id: '2',
    patientId: '2',
    doctorId: '1',
    patientName: 'Priya Sharma',
    doctorName: 'Dr. Rajesh Kumar',
    date: '2024-01-10',
    time: '2:00 PM',
    status: 'completed',
    type: 'video',
  },
];

export const mockHealthRecords: HealthRecord[] = [
  {
    id: '1',
    patientId: '2',
    patientName: 'Priya Sharma',
    recordType: 'Consultation',
    description: 'Regular checkup and blood pressure monitoring',
    prescriptions: ['Aspirin 75mg', 'Vitamin D supplements'],
    createdAt: '2024-01-10',
    doctorName: 'Dr. Rajesh Kumar',
  },
  {
    id: '2',
    patientId: '2',
    patientName: 'Priya Sharma',
    recordType: 'Lab Report',
    description: 'Blood test results - Normal parameters',
    prescriptions: [],
    createdAt: '2024-01-08',
    doctorName: 'Dr. Rajesh Kumar',
  },
];

export const mockMedicines: Medicine[] = [
  {
    id: '1',
    name: 'Paracetamol 500mg',
    category: 'Pain Relief',
    stock: 150,
    price: 25,
    pharmacy: 'Pharmacy One',
    expiryDate: '2025-06-15',
  },
  {
    id: '2',
    name: 'Amoxicillin 250mg',
    category: 'Antibiotic',
    stock: 75,
    price: 120,
    pharmacy: 'Pharmacy One',
    expiryDate: '2024-12-30',
  },
  {
    id: '3',
    name: 'Aspirin 75mg',
    category: 'Heart Health',
    stock: 200,
    price: 15,
    pharmacy: 'Pharmacy One',
    expiryDate: '2025-03-20',
  },
  {
    id: '4',
    name: 'Vitamin D3',
    category: 'Supplements',
    stock: 0,
    price: 180,
    pharmacy: 'Pharmacy One',
    expiryDate: '2024-11-15',
  },
];

export const mockSymptomLogs: SymptomLog[] = [
  {
    id: '1',
    patientId: '2',
    symptoms: ['Headache', 'Fever', 'Body ache'],
    aiPrediction: 'Possible viral fever',
    recommendation: 'Rest, hydration, and monitor temperature. Consult doctor if symptoms persist.',
    date: '2024-01-12',
    severity: 'medium',
  },
];