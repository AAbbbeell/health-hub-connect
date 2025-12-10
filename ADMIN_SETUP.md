# Admin Setup Instructions

## Quick Start (Auto-assign first user as admin)

### 1. Run the database schemas in order:

```sql
-- Step 1: Run the base schema (if not already done)
-- Execute contents of: supabase-schema.sql

-- Step 2: Run the roles schema
-- Execute contents of: supabase-roles-schema.sql

-- Step 3: Run the auto-admin trigger
-- Execute contents of: supabase-auto-admin.sql
```

### 2. Create your first admin user:

1. Start your dev server: `npm run dev` or `bun run dev`
2. Navigate to `/auth`
3. Sign up with your email and password
4. **The first user will automatically be assigned admin role!**
5. You can now access the admin dashboard at `/`

### 3. Subsequent users will be assigned "client" role automatically

All users created after the first one will get the `client` role by default and can only access:
- `/clients` - View all clients
- `/client/:id` - View individual client details

---

## Manual Admin Management

### Check all user roles:
```sql
SELECT u.email, ur.role, ur.created_at
FROM auth.users u
LEFT JOIN user_roles ur ON u.id = ur.user_id;
```

### Promote a user to admin:
```sql
UPDATE user_roles 
SET role = 'admin' 
WHERE user_id = 'user-uuid-here';
```

### Demote an admin to client:
```sql
UPDATE user_roles 
SET role = 'client' 
WHERE user_id = 'user-uuid-here';
```

### Get a user's UUID by email:
```sql
SELECT id, email FROM auth.users WHERE email = 'user@example.com';
```

---

## Troubleshooting

### "Access Denied" error after signing in?

**Cause**: Your user doesn't have a role assigned in the `user_roles` table.

**Solution 1** (If you're the first user):
```sql
-- Run this in Supabase SQL Editor
INSERT INTO user_roles (user_id, role) 
VALUES ('your-user-uuid', 'admin');
```

**Solution 2** (Re-trigger the auto-assign):
1. Delete your user from Supabase Auth dashboard
2. Re-run `supabase-auto-admin.sql` to ensure trigger is active
3. Sign up again - you'll get admin role automatically

**Solution 3** (Check if trigger exists):
```sql
-- Verify the trigger exists
SELECT * FROM pg_trigger WHERE tgname = 'on_auth_user_created';

-- If missing, run supabase-auto-admin.sql again
```

### How to reset and start fresh?

```sql
-- Delete all user roles
DELETE FROM user_roles;

-- Now the next user to sign up will be admin
```

---

## Understanding the Role System

### Admin Users (`role = 'admin'`)
- Full access to admin dashboard (`/`)
- Can view, create, edit, and delete:
  - Appointments
  - Patients
  - Reminders
- Can access client pages

### Client Users (`role = 'client'`)
- Limited to client pages only
- Can view (read-only):
  - All clients list (`/clients`)
  - Individual client details (`/client/:id`)
- Redirected to `/clients` if they try to access admin dashboard

### No Role / Unauthenticated
- Redirected to `/auth` login page
- No access to any protected pages

---

## Security Notes

The current RLS policies in `supabase-roles-schema.sql` enforce:

1. **Admins have full CRUD access** to appointments, patients, and reminders
2. **Clients have read-only access** to appointments, patients, and reminders
3. **Users can only read their own role** from the user_roles table
4. **Only Supabase service role can modify roles** (prevents users from self-promoting)

To customize access further, modify the policies in `supabase-roles-schema.sql`.
