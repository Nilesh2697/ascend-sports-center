-- Admin Roles and Permissions Table
CREATE TABLE IF NOT EXISTS admin_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  role_name TEXT NOT NULL UNIQUE,
  description TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Admin Permissions Table
CREATE TABLE IF NOT EXISTS admin_permissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  permission_name TEXT NOT NULL UNIQUE,
  description TEXT,
  category TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Role Permissions Junction Table
CREATE TABLE IF NOT EXISTS role_permissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  role_id UUID NOT NULL REFERENCES admin_roles(id) ON DELETE CASCADE,
  permission_id UUID NOT NULL REFERENCES admin_permissions(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(role_id, permission_id)
);

-- Admin Users Table
CREATE TABLE IF NOT EXISTS admin_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  role_id UUID NOT NULL REFERENCES admin_roles(id),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  phone TEXT,
  is_active BOOLEAN DEFAULT true,
  last_login TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Admin Activity Log Table
CREATE TABLE IF NOT EXISTS admin_activity_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_id UUID NOT NULL REFERENCES admin_users(id),
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id TEXT,
  changes JSONB,
  ip_address TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Insert default roles
INSERT INTO admin_roles (role_name, description) VALUES
  ('Super Admin', 'Full access to all features'),
  ('Manager', 'Can manage bookings, tournaments, and updates'),
  ('Moderator', 'Can view and moderate content'),
  ('Support', 'Can view bookings and user information')
ON CONFLICT (role_name) DO NOTHING;

-- Insert default permissions
INSERT INTO admin_permissions (permission_name, description, category) VALUES
  ('view_bookings', 'View all turf bookings', 'bookings'),
  ('cancel_bookings', 'Cancel turf bookings', 'bookings'),
  ('refund_bookings', 'Process refunds for bookings', 'bookings'),
  ('view_users', 'View user information', 'users'),
  ('edit_users', 'Edit user details', 'users'),
  ('delete_users', 'Delete user accounts', 'users'),
  ('create_tournaments', 'Create new tournaments', 'tournaments'),
  ('edit_tournaments', 'Edit tournament details', 'tournaments'),
  ('delete_tournaments', 'Delete tournaments', 'tournaments'),
  ('create_updates', 'Create activity updates', 'updates'),
  ('edit_updates', 'Edit activity updates', 'updates'),
  ('delete_updates', 'Delete activity updates', 'updates'),
  ('manage_admins', 'Manage admin users and roles', 'admin'),
  ('view_analytics', 'View analytics and reports', 'analytics'),
  ('export_data', 'Export data and reports', 'analytics')
ON CONFLICT (permission_name) DO NOTHING;

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_admin_users_role ON admin_users(role_id);
CREATE INDEX IF NOT EXISTS idx_admin_activity_log_admin ON admin_activity_log(admin_id);
CREATE INDEX IF NOT EXISTS idx_admin_activity_log_created ON admin_activity_log(created_at DESC);
