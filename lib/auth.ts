export interface User {
  id: string;
  name: string;
  email: string;
  role: 'patient' | 'doctor' | 'admin' | 'asha worker' | 'pharmacy' | 'lab';
  language: string;
  phone?: string;
  age?: number;
  gender?: string;
  address?: string;
  city?: string;
  // Doctor-specific fields
  specialization?: string;
  medicalRegistrationNumber?: string;
  yearsOfExperience?: number;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

// Mock authentication - in production, this would connect to your backend
export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Dr. Rajesh Kumar',
    email: 'dr.rajesh@healthcare-nabha.com',
    role: 'doctor',
    language: 'hi',
    phone: '+91 9876543210',
  },
  {
    id: '2',
    name: 'Priya Sharma',
    email: 'priya.sharma@gmail.com',
    role: 'patient',
    language: 'hi',
    phone: '+91 9876543211',
    age: 28,
    gender: 'Female',
    address: 'Nabha, Punjab',
  },
  {
    id: '3',
    name: 'Pharmacy One',
    email: 'pharmacy@nabha.com',
    role: 'pharmacy',
    language: 'pa',
    phone: '+91 9876543212',
  },
  {
    id: '4',
    name: 'Admin User',
    email: 'admin@healthcare-nabha.com',
    role: 'admin',
    language: 'en',
  },
];

export const authenticate = async (email: string, password: string): Promise<User | null> => {
  // Check if Supabase is configured
  const { getStorageMode } = await import('./db');
  const storageMode = getStorageMode();
  
  if (storageMode === 'database') {
    try {
      const { signInWithEmail, supabase } = await import('./supabase');
      
      // Use Supabase Auth for authentication
      const { data: authData, error: authError } = await signInWithEmail(email, password);
      
      if (authError || !authData.user) {
        return null;
      }
      
      // Get user profile from profiles table
      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('user_id', authData.user.id)
        .single();
      
      if (profileError || !profile) {
        return null;
      }
      
      return {
        id: profile.id,
        name: profile.name,
        email: authData.user.email!,
        role: profile.role,
        language: profile.language,
        phone: profile.phone,
        age: profile.age,
        gender: profile.gender,
        address: profile.address,
        city: profile.city,
        specialization: profile.specialization,
        medicalRegistrationNumber: profile.medical_registration_number,
        yearsOfExperience: profile.years_of_experience,
      };
    } catch (error) {
      console.error('Database authentication error:', error);
      return null;
    }
  }
  
  // Fallback to localStorage
  const stored = localStorage.getItem('registeredUsers');
  const registeredUsers: User[] = stored ? JSON.parse(stored) : [];
  const allUsers = [...registeredUsers, ...mockUsers];
  const user = allUsers.find(u => u.email === email);
  if (user && password === 'password123') {
    return user;
  }
  return null;
};

export interface RegisterInput {
  name: string;
  email: string;
  city: string;
  gender: string;
  age: number;
  role: User['role'];
  password: string;
  specialization?: string;
  medicalRegistrationNumber?: string;
  yearsOfExperience?: number;
}

// Register user - uses Supabase Auth if available, falls back to localStorage
export const registerUser = async (input: RegisterInput): Promise<{ user?: User; requiresVerification?: boolean }> => {
  // Check if Supabase is configured
  const { getStorageMode } = await import('./db');
  const storageMode = getStorageMode();
  
  if (storageMode === 'database') {
    try {
      const { signUpWithEmail, supabase } = await import('./supabase');
      
      // Create user account with Supabase Auth (sends verification email)
      const { data: authData, error: authError } = await signUpWithEmail(input.email, input.password);
      
      if (authError) {
        throw new Error(authError.message);
      }
      
      if (!authData.user) {
        throw new Error('Failed to create user account');
      }
      
      // Create user profile in profiles table
      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .insert({
          user_id: authData.user.id,
          name: input.name,
          role: input.role,
          language: 'en',
          age: input.age,
          gender: input.gender,
          city: input.city,
          specialization: input.role === 'doctor' ? input.specialization : undefined,
          medical_registration_number: input.role === 'doctor' ? input.medicalRegistrationNumber : undefined,
          years_of_experience: input.role === 'doctor' ? input.yearsOfExperience : undefined,
        })
        .select()
        .single();
      
      if (profileError) {
        throw new Error(profileError.message);
      }
      
      // Return that verification is required
      return { requiresVerification: true };
    } catch (error: any) {
      console.error('Database registration error:', error);
      throw error;
    }
  }
  
  // Fallback to localStorage
  const stored = localStorage.getItem('registeredUsers');
  const registeredUsers: User[] = stored ? JSON.parse(stored) : [];
  const exists = registeredUsers.find(u => u.email === input.email) || mockUsers.find(u => u.email === input.email);
  if (exists) {
    throw new Error('User already exists');
  }
  const newUser: User = {
    id: `${Date.now()}`,
    name: input.name,
    email: input.email,
    role: input.role,
    language: 'en',
    age: input.age,
    gender: input.gender,
    city: input.city,
    specialization: input.role === 'doctor' ? input.specialization : undefined,
    medicalRegistrationNumber: input.role === 'doctor' ? input.medicalRegistrationNumber : undefined,
    yearsOfExperience: input.role === 'doctor' ? input.yearsOfExperience : undefined,
  };
  registeredUsers.push(newUser);
  localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
  // For demo: we don't persist password, and login uses fixed password
  return { user: newUser };
};