import { createClient } from "@/lib/supabase/server"
import type { Database } from "@/lib/supabase/types"

type TurfBooking = Database["public"]["Tables"]["turf_bookings"]["Row"]
type BookingActivityLog = Database["public"]["Tables"]["booking_activity_log"]["Row"]

export async function logBookingActivity(
  bookingId: string,
  adminId: string,
  action: string,
  previousStatus?: string,
  newStatus?: string,
  reason?: string,
  ipAddress?: string,
) {
  const supabase = await createClient()

  const { error } = await supabase.from("booking_activity_log").insert({
    booking_id: bookingId,
    admin_id: adminId,
    action,
    previous_status: previousStatus,
    new_status: newStatus,
    reason,
    ip_address: ipAddress,
  })

  if (error) {
    console.error("[v0] Error logging booking activity:", error)
    throw error
  }
}

export async function logUserActivity(
  userId: string,
  action: string,
  bookingId?: string,
  details?: Record<string, unknown>,
  ipAddress?: string,
) {
  const supabase = await createClient()

  const { error } = await supabase.from("user_activity_log").insert({
    user_id: userId,
    action,
    booking_id: bookingId,
    details,
    ip_address: ipAddress,
  })

  if (error) {
    console.error("[v0] Error logging user activity:", error)
    throw error
  }
}

export async function getBookingActivityLog(bookingId: string) {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("booking_activity_log")
    .select("*")
    .eq("booking_id", bookingId)
    .order("created_at", { ascending: false })

  if (error) {
    console.error("[v0] Error fetching booking activity log:", error)
    throw error
  }

  return data
}

export async function getAllBookingActivityLogs(limit = 100, offset = 0) {
  const supabase = await createClient()

  const { data, error, count } = await supabase
    .from("booking_activity_log")
    .select("*", { count: "exact" })
    .order("created_at", { ascending: false })
    .range(offset, offset + limit - 1)

  if (error) {
    console.error("[v0] Error fetching all booking activity logs:", error)
    throw error
  }

  return { data, count }
}

export async function getUserActivityLog(userId: string, limit = 50) {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("user_activity_log")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(limit)

  if (error) {
    console.error("[v0] Error fetching user activity log:", error)
    throw error
  }

  return data
}

export async function cancelBooking(
  bookingId: string,
  userId: string,
  cancelledBy: "user" | "admin",
  reason: string,
  adminId?: string,
  ipAddress?: string,
) {
  const supabase = await createClient()

  // Get booking details
  const { data: booking, error: bookingError } = await supabase
    .from("turf_bookings")
    .select("*")
    .eq("id", bookingId)
    .single()

  if (bookingError) throw bookingError

  // Calculate refund (full refund if cancelled 24 hours before)
  const bookingDateTime = new Date(`${booking.booking_date}T${booking.start_time}`)
  const now = new Date()
  const hoursUntilBooking = (bookingDateTime.getTime() - now.getTime()) / (1000 * 60 * 60)
  const refundAmount = hoursUntilBooking >= 24 ? booking.price : booking.price * 0.5

  // Update booking status
  const { error: updateError } = await supabase
    .from("turf_bookings")
    .update({ status: "cancelled", updated_at: new Date().toISOString() })
    .eq("id", bookingId)

  if (updateError) throw updateError

  // Log cancellation
  const { error: cancellationError } = await supabase.from("booking_cancellations").insert({
    booking_id: bookingId,
    user_id: userId,
    cancelled_by: cancelledBy,
    cancellation_reason: reason,
    refund_amount: refundAmount,
    refund_status: "pending",
  })

  if (cancellationError) throw cancellationError

  // Log activity
  if (adminId) {
    await logBookingActivity(bookingId, adminId, "cancelled", "confirmed", "cancelled", reason, ipAddress)
  }

  await logUserActivity(userId, "booking_cancelled", bookingId, { reason, refundAmount }, ipAddress)

  return { success: true, refundAmount }
}

export async function getSlotAvailability(turf_id: string, booking_date: string) {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("slot_availability_cache")
    .select("*")
    .eq("turf_id", turf_id)
    .eq("booking_date", booking_date)
    .order("start_time", { ascending: true })

  if (error) {
    console.error("[v0] Error fetching slot availability:", error)
    throw error
  }

  return data
}

export async function logAdminAccess(
  adminId: string,
  action: string,
  resourceType: string,
  resourceId?: string,
  ipAddress?: string,
  userAgent?: string,
  status: "success" | "failed" | "unauthorized" = "success",
) {
  const supabase = await createClient()

  const { error } = await supabase.from("admin_access_log").insert({
    admin_id: adminId,
    action,
    resource_type: resourceType,
    resource_id: resourceId,
    ip_address: ipAddress,
    user_agent: userAgent,
    status,
  })

  if (error) {
    console.error("[v0] Error logging admin access:", error)
    throw error
  }
}
