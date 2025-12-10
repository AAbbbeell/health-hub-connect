import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Database = {
  appointments: {
    id: string;
    patient: string;
    initials: string;
    time: string;
    type: string;
    mode: 'in-person' | 'video';
    status: 'confirmed' | 'pending' | 'completed';
    created_at: string;
  };
  patients: {
    id: string;
    name: string;
    initials: string;
    email: string;
    phone: string;
    age: number;
    last_visit: string;
    condition: string;
    status: 'active' | 'new' | 'follow-up';
    risk_level: 'low' | 'medium' | 'high';
    created_at: string;
  };
  reminders: {
    id: string;
    title: string;
    description: string;
    time: string;
    icon_name: string;
    category: 'medication' | 'appointment' | 'checkup' | 'lifestyle';
    completed: boolean;
    created_at: string;
  };
};
