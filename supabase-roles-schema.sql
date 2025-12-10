-- Add user roles table (run this in Supabase SQL Editor AFTER enabling auth)

-- Create user_roles table to store role information
CREATE TABLE IF NOT EXISTS user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('admin', 'client')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id)
);

-- Enable RLS on user_roles
ALTER TABLE user_roles ENABLE ROW LEVEL SECURITY;

-- Policy: Users can read their own role
CREATE POLICY "Users can read own role" 
ON user_roles FOR SELECT 
USING (auth.uid() = user_id);

-- Policy: Only service role can insert/update roles (you'll need to use service key for admin creation)
CREATE POLICY "Service role can manage roles" 
ON user_roles FOR ALL 
USING (auth.jwt()->>'role' = 'service_role');

-- Function to check if user is admin (useful for other policies)
CREATE OR REPLACE FUNCTION is_admin(user_uuid UUID)
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM user_roles 
    WHERE user_id = user_uuid AND role = 'admin'
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Example: Insert an admin user (replace with your actual user ID after sign up)
-- First, sign up a user via the Auth page, then get their ID from auth.users table
-- Then run: INSERT INTO user_roles (user_id, role) VALUES ('your-user-uuid-here', 'admin');

-- Optional: Update RLS policies on existing tables to allow admins full access
-- Example for patients table:
DROP POLICY IF EXISTS "Allow public read access on patients" ON patients;
DROP POLICY IF EXISTS "Allow public insert access on patients" ON patients;
DROP POLICY IF EXISTS "Allow public update access on patients" ON patients;
DROP POLICY IF EXISTS "Allow public delete access on patients" ON patients;

CREATE POLICY "Admins have full access to patients" 
ON patients FOR ALL 
USING (is_admin(auth.uid()));

CREATE POLICY "Clients can read patients" 
ON patients FOR SELECT 
USING (auth.role() = 'authenticated');

-- Apply similar policies to appointments and reminders
DROP POLICY IF EXISTS "Allow public read access on appointments" ON appointments;
DROP POLICY IF EXISTS "Allow public insert access on appointments" ON appointments;
DROP POLICY IF EXISTS "Allow public update access on appointments" ON appointments;
DROP POLICY IF EXISTS "Allow public delete access on appointments" ON appointments;

CREATE POLICY "Admins have full access to appointments" 
ON appointments FOR ALL 
USING (is_admin(auth.uid()));

CREATE POLICY "Clients can read appointments" 
ON appointments FOR SELECT 
USING (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Allow public read access on reminders" ON reminders;
DROP POLICY IF EXISTS "Allow public insert access on reminders" ON reminders;
DROP POLICY IF EXISTS "Allow public update access on reminders" ON reminders;
DROP POLICY IF EXISTS "Allow public delete access on reminders" ON reminders;

CREATE POLICY "Admins have full access to reminders" 
ON reminders FOR ALL 
USING (is_admin(auth.uid()));

CREATE POLICY "Clients can read reminders" 
ON reminders FOR SELECT 
USING (auth.role() = 'authenticated');

-- IMPORTANT: After running this, create your first admin user:
-- 1. Sign up via /auth page
-- 2. Get your user ID from Supabase Auth dashboard or run: SELECT id, email FROM auth.users;
-- 3. Insert admin role: INSERT INTO user_roles (user_id, role) VALUES ('your-user-id', 'admin');
