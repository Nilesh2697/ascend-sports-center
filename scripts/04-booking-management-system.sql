-- Create booking activity log table for admin tracking
CREATE TABLE IF NOT EXISTS booking_activity_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID REFERENCES turf_bookings(id) ON DELETE CASCADE,
  admin_id UUID REFERENCES admin_users(id) ON DELETE SET NULL,
  action TEXT NOT NULL, -- 'created', 'cancelled', 'modified', 'viewed'
  previous_status TEXT,
  new_status TEXT,
  reason TEXT,
  ip_address TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create user activity log table for tracking user actions
CREATE TABLE IF NOT EXISTS user_activity_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES user_profiles(id) ON DELETE CASCADE,
  action TEXT NOT NULL, -- 'login', 'booking_created', 'booking_cancelled', 'profile_updated'
  booking_id UUID REFERENCES turf_bookings(id) ON DELETE SET NULL,
  details JSONB,
  ip_address TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create real-time slot availability tracking
CREATE TABLE IF NOT EXISTS slot_availability_cache (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  turf_id TEXT NOT NULL,
  booking_date DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  is_available BOOLEAN DEFAULT TRUE,
  booked_by UUID REFERENCES user_profiles(id) ON DELETE SET NULL,
  last_updated TIMESTAMP DEFAULT NOW(),
  UNIQUE(turf_id, booking_date, start_time, end_time)
);

-- Create booking cancellation history
CREATE TABLE IF NOT EXISTS booking_cancellations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID REFERENCES turf_bookings(id) ON DELETE CASCADE,
  user_id UUID REFERENCES user_profiles(id) ON DELETE CASCADE,
  cancelled_by TEXT, -- 'user' or 'admin'
  cancellation_reason TEXT,
  refund_amount NUMERIC,
  refund_status TEXT DEFAULT 'pending', -- 'pending', 'processed', 'failed'
  cancelled_at TIMESTAMP DEFAULT NOW()
);

-- Create admin access log for security audit
CREATE TABLE IF NOT EXISTS admin_access_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_id UUID REFERENCES admin_users(id) ON DELETE CASCADE,
  action TEXT NOT NULL,
  resource_type TEXT, -- 'bookings', 'users', 'settings'
  resource_id TEXT,
  ip_address TEXT,
  user_agent TEXT,
  status TEXT DEFAULT 'success', -- 'success', 'failed', 'unauthorized'
  created_at TIMESTAMP DEFAULT NOW()
);

-- Enable RLS on all new tables
ALTER TABLE booking_activity_log ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_activity_log ENABLE ROW LEVEL SECURITY;
ALTER TABLE slot_availability_cache ENABLE ROW LEVEL SECURITY;
ALTER TABLE booking_cancellations ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_access_log ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for booking_activity_log
CREATE POLICY "Admins can view booking activity logs"
  ON booking_activity_log FOR SELECT
  USING (auth.uid() IN (SELECT user_id FROM admin_users));

CREATE POLICY "Admins can insert booking activity logs"
  ON booking_activity_log FOR INSERT
  WITH CHECK (auth.uid() IN (SELECT user_id FROM admin_users));

-- Create RLS policies for user_activity_log
CREATE POLICY "Users can view their own activity"
  ON user_activity_log FOR SELECT
  USING (user_id = auth.uid());

CREATE POLICY "Admins can view all user activity"
  ON user_activity_log FOR SELECT
  USING (auth.uid() IN (SELECT user_id FROM admin_users));

-- Create RLS policies for slot_availability_cache
CREATE POLICY "Everyone can view slot availability"
  ON slot_availability_cache FOR SELECT
  USING (TRUE);

CREATE POLICY "System can update slot availability"
  ON slot_availability_cache FOR UPDATE
  USING (TRUE);

-- Create RLS policies for booking_cancellations
CREATE POLICY "Users can view their own cancellations"
  ON booking_cancellations FOR SELECT
  USING (user_id = auth.uid());

CREATE POLICY "Admins can view all cancellations"
  ON booking_cancellations FOR SELECT
  USING (auth.uid() IN (SELECT user_id FROM admin_users));

-- Create RLS policies for admin_access_log
CREATE POLICY "Admins can view access logs"
  ON admin_access_log FOR SELECT
  USING (auth.uid() IN (SELECT user_id FROM admin_users));

-- Create indexes for performance
CREATE INDEX idx_booking_activity_log_booking_id ON booking_activity_log(booking_id);
CREATE INDEX idx_booking_activity_log_admin_id ON booking_activity_log(admin_id);
CREATE INDEX idx_booking_activity_log_created_at ON booking_activity_log(created_at DESC);
CREATE INDEX idx_user_activity_log_user_id ON user_activity_log(user_id);
CREATE INDEX idx_user_activity_log_created_at ON user_activity_log(created_at DESC);
CREATE INDEX idx_slot_availability_cache_turf_date ON slot_availability_cache(turf_id, booking_date);
CREATE INDEX idx_booking_cancellations_user_id ON booking_cancellations(user_id);
CREATE INDEX idx_admin_access_log_admin_id ON admin_access_log(admin_id);
CREATE INDEX idx_admin_access_log_created_at ON admin_access_log(created_at DESC);
