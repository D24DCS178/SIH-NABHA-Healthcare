import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  }
})

// Database types
export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          user_id: string
          name: string
          role: 'patient' | 'doctor' | 'admin' | 'asha worker' | 'pharmacy' | 'lab'
          language: string
          phone?: string
          age?: number
          gender?: string
          address?: string
          city?: string
          specialization?: string
          medical_registration_number?: string
          years_of_experience?: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          role: 'patient' | 'doctor' | 'admin' | 'asha worker' | 'pharmacy' | 'lab'
          language?: string
          phone?: string
          age?: number
          gender?: string
          address?: string
          city?: string
          specialization?: string
          medical_registration_number?: string
          years_of_experience?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          role?: 'patient' | 'doctor' | 'admin' | 'asha worker' | 'pharmacy' | 'lab'
          language?: string
          phone?: string
          age?: number
          gender?: string
          address?: string
          city?: string
          specialization?: string
          medical_registration_number?: string
          years_of_experience?: number
          created_at?: string
          updated_at?: string
        }
      }
    }
  }
}

// Auth helper functions
export const signUpWithEmail = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${window.location.origin}/auth/callback`
    }
  })
  return { data, error }
}

export const signInWithEmail = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password
  })
  return { data, error }
}

export const signOut = async () => {
  const { error } = await supabase.auth.signOut()
  return { error }
}

export const getCurrentUser = async () => {
  const { data: { user } } = await supabase.auth.getUser()
  return user
}

export const getCurrentSession = async () => {
  const { data: { session } } = await supabase.auth.getSession()
  return session
}
