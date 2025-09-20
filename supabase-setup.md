# Supabase Setup Instructions

## 1. Create Supabase Project
1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Note down your project URL and anon key

## 2. Environment Variables
Create a `.env.local` file in your project root with:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

## 3. Database Schema
Run this SQL in your Supabase SQL Editor:

```sql
-- Create profiles table (linked to Supabase Auth users)
CREATE TABLE profiles (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('patient', 'doctor', 'admin', 'asha worker', 'pharmacy', 'lab')),
  language TEXT DEFAULT 'en',
  phone TEXT,
  age INTEGER,
  gender TEXT,
  address TEXT,
  city TEXT,
  specialization TEXT,
  medical_registration_number TEXT,
  years_of_experience INTEGER,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes
CREATE INDEX idx_profiles_user_id ON profiles(user_id);
CREATE INDEX idx_profiles_role ON profiles(role);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Create policies for profiles
CREATE POLICY "Users can view own profile" ON profiles
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own profile" ON profiles
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Function to automatically create profile when user signs up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (user_id, name, role, language)
  VALUES (NEW.id, NEW.raw_user_meta_data->>'name', NEW.raw_user_meta_data->>'role', 'en');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create profile on user signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Insert some demo users (you'll need to create these through Supabase Auth first)
-- These are just examples - in practice, users will be created through registration
```

## 4. Supabase Auth Configuration
1. Go to Authentication > Settings in your Supabase dashboard
2. Enable email confirmations
3. Set your site URL to your domain (e.g., `http://localhost:3000` for development)
4. Configure email templates if needed

## 5. Test Connection
The app will automatically detect if Supabase is configured and use it instead of localStorage.

## 6. How It Works Now

### Registration Flow:
1. User fills registration form
2. System creates Supabase Auth account (sends verification email)
3. User profile is created in `profiles` table
4. User sees success message with instructions to check email
5. User clicks verification link in email
6. User is redirected to `/auth/callback` page
7. After verification, user can login normally

### Login Flow:
1. User enters email/password
2. System authenticates with Supabase Auth
3. User profile is fetched from `profiles` table
4. User is logged in and redirected to dashboard

### Fallback:
- If Supabase is not configured, system falls back to localStorage
- Demo accounts work in both modes
