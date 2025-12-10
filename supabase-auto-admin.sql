-- Auto-assign admin role to first user
-- Run this AFTER running supabase-roles-schema.sql

-- Create a trigger function to automatically assign admin role to first user
CREATE OR REPLACE FUNCTION auto_assign_first_admin()
RETURNS TRIGGER AS $$
BEGIN
  -- Check if this is the first user (no roles exist yet)
  IF NOT EXISTS (SELECT 1 FROM user_roles LIMIT 1) THEN
    INSERT INTO user_roles (user_id, role)
    VALUES (NEW.id, 'admin');
  ELSE
    -- Assign client role to subsequent users
    INSERT INTO user_roles (user_id, role)
    VALUES (NEW.id, 'client');
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger on auth.users table
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION auto_assign_first_admin();

-- To manually promote a user to admin:
-- UPDATE user_roles SET role = 'admin' WHERE user_id = 'user-uuid-here';

-- To manually demote an admin to client:
-- UPDATE user_roles SET role = 'client' WHERE user_id = 'user-uuid-here';

-- To check all user roles:
-- SELECT u.email, ur.role, ur.created_at
-- FROM auth.users u
-- LEFT JOIN user_roles ur ON u.id = ur.user_id;
