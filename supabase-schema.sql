-- Create appointments table
CREATE TABLE IF NOT EXISTS appointments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  patient TEXT NOT NULL,
  initials TEXT NOT NULL,
  time TEXT NOT NULL,
  type TEXT NOT NULL,
  mode TEXT NOT NULL CHECK (mode IN ('in-person', 'video')),
  status TEXT NOT NULL CHECK (status IN ('confirmed', 'pending', 'completed')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create patients table
CREATE TABLE IF NOT EXISTS patients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  initials TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  phone TEXT NOT NULL,
  age INTEGER NOT NULL,
  last_visit TEXT NOT NULL,
  condition TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('active', 'new', 'follow-up')),
  risk_level TEXT NOT NULL CHECK (risk_level IN ('low', 'medium', 'high')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create reminders table
CREATE TABLE IF NOT EXISTS reminders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  time TEXT NOT NULL,
  icon_name TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('medication', 'appointment', 'checkup', 'lifestyle')),
  completed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert mock data for appointments
INSERT INTO appointments (patient, initials, time, type, mode, status) VALUES
  ('John Smith', 'JS', '9:00 AM', 'Annual Checkup', 'in-person', 'completed'),
  ('Emily Davis', 'ED', '10:30 AM', 'Follow-up', 'video', 'confirmed'),
  ('Michael Brown', 'MB', '11:45 AM', 'Consultation', 'in-person', 'confirmed'),
  ('Sarah Wilson', 'SW', '2:00 PM', 'Lab Results Review', 'video', 'pending'),
  ('David Lee', 'DL', '3:30 PM', 'Prescription Renewal', 'in-person', 'pending');

-- Insert mock data for patients
INSERT INTO patients (name, initials, email, phone, age, last_visit, condition, status, risk_level) VALUES
  ('John Smith', 'JS', 'john.smith@email.com', '(555) 123-4567', 45, 'Dec 1, 2024', 'Hypertension', 'active', 'medium'),
  ('Emily Davis', 'ED', 'emily.davis@email.com', '(555) 234-5678', 32, 'Nov 28, 2024', 'Diabetes Type 2', 'follow-up', 'high'),
  ('Michael Brown', 'MB', 'm.brown@email.com', '(555) 345-6789', 58, 'Nov 25, 2024', 'Annual Checkup', 'active', 'low'),
  ('Sarah Wilson', 'SW', 'sarah.w@email.com', '(555) 456-7890', 28, 'Dec 3, 2024', 'Prenatal Care', 'new', 'low'),
  ('David Lee', 'DL', 'david.lee@email.com', '(555) 567-8901', 67, 'Nov 20, 2024', 'Cardiac Monitoring', 'follow-up', 'high');

-- Insert mock data for reminders
INSERT INTO reminders (title, description, time, icon_name, category, completed) VALUES
  ('Take Lisinopril', 'Blood pressure medication - 10mg', '8:00 AM', 'Pill', 'medication', true),
  ('Blood Sugar Check', 'Post-breakfast glucose reading', '9:30 AM', 'Droplet', 'checkup', true),
  ('Flu Vaccination', 'Annual flu shot reminder', '2:00 PM', 'Syringe', 'appointment', false),
  ('Evening Walk', '30 minutes cardio exercise', '6:00 PM', 'Heart', 'lifestyle', false),
  ('Take Metformin', 'Diabetes medication - 500mg', '8:00 PM', 'Pill', 'medication', false);

-- Enable Row Level Security (RLS)
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE patients ENABLE ROW LEVEL SECURITY;
ALTER TABLE reminders ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (you may want to adjust these based on your authentication needs)
CREATE POLICY "Allow public read access on appointments" ON appointments FOR SELECT USING (true);
CREATE POLICY "Allow public insert access on appointments" ON appointments FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update access on appointments" ON appointments FOR UPDATE USING (true);
CREATE POLICY "Allow public delete access on appointments" ON appointments FOR DELETE USING (true);

CREATE POLICY "Allow public read access on patients" ON patients FOR SELECT USING (true);
CREATE POLICY "Allow public insert access on patients" ON patients FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update access on patients" ON patients FOR UPDATE USING (true);
CREATE POLICY "Allow public delete access on patients" ON patients FOR DELETE USING (true);

CREATE POLICY "Allow public read access on reminders" ON reminders FOR SELECT USING (true);
CREATE POLICY "Allow public insert access on reminders" ON reminders FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update access on reminders" ON reminders FOR UPDATE USING (true);
CREATE POLICY "Allow public delete access on reminders" ON reminders FOR DELETE USING (true);
