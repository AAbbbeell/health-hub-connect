# Supabase Integration Setup Guide

## Overview
This project has been migrated from using mockup data to using Supabase as the database backend. All appointment, patient, and reminder data is now stored and retrieved from Supabase.

## Prerequisites
- A Supabase account (sign up at https://supabase.com)
- Node.js or Bun installed on your machine

## Setup Instructions

### 1. Install Dependencies

First, install the Supabase client library:

```bash
npm install @supabase/supabase-js
# or if using bun
bun add @supabase/supabase-js
```

### 2. Create a Supabase Project

1. Go to https://supabase.com and sign in
2. Create a new project
3. Wait for the project to finish setting up

### 3. Set Up Environment Variables

1. Copy `.env.example` to `.env` or `.env.local`:
   ```bash
   cp .env.example .env.local
   ```

2. Fill in your Supabase credentials in `.env.local`:
   - `VITE_SUPABASE_URL`: Your project URL (found in Project Settings → API)
   - `VITE_SUPABASE_ANON_KEY`: Your anonymous/public key (found in Project Settings → API)

### 4. Create Database Tables

1. Go to your Supabase project dashboard
2. Navigate to the SQL Editor
3. Copy the contents of `supabase-schema.sql`
4. Paste and run the SQL script in the SQL Editor

This will create:
- `appointments` table with 5 sample appointments
- `patients` table with 5 sample patients
- `reminders` table with 5 sample reminders
- Row Level Security (RLS) policies for public access

### 5. Run the Application

```bash
npm run dev
# or if using bun
bun run dev
```

The application should now load data from Supabase!

## Database Schema

### Appointments Table
- `id` (UUID, Primary Key)
- `patient` (TEXT)
- `initials` (TEXT)
- `time` (TEXT)
- `type` (TEXT)
- `mode` (TEXT: 'in-person' or 'video')
- `status` (TEXT: 'confirmed', 'pending', or 'completed')
- `created_at` (TIMESTAMP)

### Patients Table
- `id` (UUID, Primary Key)
- `name` (TEXT)
- `initials` (TEXT)
- `email` (TEXT, Unique)
- `phone` (TEXT)
- `age` (INTEGER)
- `last_visit` (TEXT)
- `condition` (TEXT)
- `status` (TEXT: 'active', 'new', or 'follow-up')
- `risk_level` (TEXT: 'low', 'medium', or 'high')
- `created_at` (TIMESTAMP)

### Reminders Table
- `id` (UUID, Primary Key)
- `title` (TEXT)
- `description` (TEXT)
- `time` (TEXT)
- `icon_name` (TEXT: 'Pill', 'Syringe', 'Heart', or 'Droplet')
- `category` (TEXT: 'medication', 'appointment', 'checkup', or 'lifestyle')
- `completed` (BOOLEAN)
- `created_at` (TIMESTAMP)

## Features

### React Query Integration
The application uses `@tanstack/react-query` for efficient data fetching and caching:
- Automatic refetching on window focus
- Optimistic updates for mutations
- Loading and error states

### Custom Hooks
Located in `src/hooks/useSupabase.ts`:
- `useAppointments()` - Fetch all appointments
- `useAddAppointment()` - Add a new appointment
- `useUpdateAppointment()` - Update an existing appointment
- `usePatients()` - Fetch all patients
- `useAddPatient()` - Add a new patient
- `useReminders()` - Fetch all reminders
- `useToggleReminder()` - Toggle reminder completion status
- `useAddReminder()` - Add a new reminder

## Security Notes

⚠️ **Important**: The current RLS policies allow public access to all tables. This is suitable for development but **should be modified for production**.

For production, you should:
1. Implement authentication (Supabase Auth)
2. Update RLS policies to restrict access based on user roles
3. Add proper authorization checks

Example of more secure RLS policy:
```sql
-- Only allow authenticated users to read their own data
CREATE POLICY "Users can read their own appointments" 
ON appointments FOR SELECT 
USING (auth.uid() = user_id);
```

## Troubleshooting

### "Missing Supabase environment variables" Error
- Make sure `.env.local` exists with the correct variables
- Restart the development server after creating/updating `.env.local`

### "Error loading [data]" Message
- Check that you've run the SQL schema script in Supabase
- Verify your Supabase URL and API key are correct
- Check the browser console for detailed error messages
- Ensure your Supabase project is active and not paused

### Data Not Updating
- Check that RLS policies are correctly set up
- Verify the mutation hooks are being called correctly
- Check the Network tab in browser DevTools for API errors

## Next Steps

Consider implementing:
1. User authentication with Supabase Auth
2. Real-time subscriptions for live data updates
3. More advanced CRUD operations (delete, bulk updates)
4. Pagination for large datasets
5. Advanced filtering and search capabilities
6. File storage for patient documents using Supabase Storage
