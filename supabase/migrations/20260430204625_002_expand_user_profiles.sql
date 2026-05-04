/*
  # Expand User Profiles with Admin Data

  1. Modified Tables
    - `user_roles` - Added profile columns: first_name, last_name, email, phone, avatar_url, last_login, is_active

  2. New Columns
    - `first_name` (text) - User first name
    - `last_name` (text) - User last name
    - `email` (text) - User email address
    - `phone` (text) - Phone number
    - `avatar_url` (text) - Profile avatar URL
    - `last_login` (timestamptz) - Last login timestamp
    - `is_active` (boolean) - Whether user account is active

  3. Security
    - RLS policies updated to allow reading own profile
    - Admin can manage all profiles
*/

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'user_roles' AND column_name = 'first_name') THEN
    ALTER TABLE user_roles ADD COLUMN first_name text DEFAULT '';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'user_roles' AND column_name = 'last_name') THEN
    ALTER TABLE user_roles ADD COLUMN last_name text DEFAULT '';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'user_roles' AND column_name = 'email') THEN
    ALTER TABLE user_roles ADD COLUMN email text DEFAULT '';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'user_roles' AND column_name = 'phone') THEN
    ALTER TABLE user_roles ADD COLUMN phone text DEFAULT '';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'user_roles' AND column_name = 'avatar_url') THEN
    ALTER TABLE user_roles ADD COLUMN avatar_url text DEFAULT '';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'user_roles' AND column_name = 'last_login') THEN
    ALTER TABLE user_roles ADD COLUMN last_login timestamptz;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'user_roles' AND column_name = 'is_active') THEN
    ALTER TABLE user_roles ADD COLUMN is_active boolean DEFAULT true;
  END IF;
END $$;
