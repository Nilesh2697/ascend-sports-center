import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const turfId = searchParams.get("turf_id")
    const date = searchParams.get("date")

    if (!turfId || !date) {
      return NextResponse.json({ error: "Missing parameters" }, { status: 400 })
    }

    const supabase = await createClient()

    // Get all bookings for the date
    const { data: bookings, error: bookingsError } = await supabase
      .from("turf_bookings")
      .select("start_time, end_time, status")
      .eq("turf_id", turfId)
      .eq("booking_date", date)
      .eq("status", "confirmed")

    if (bookingsError) throw bookingsError

    // Generate hourly slots
    const slots = []
    for (let hour = 6; hour < 23; hour++) {
      const timeStr = `${String(hour).padStart(2, "0")}:00`
      const isBooked = bookings?.some((b) => {
        const startHour = Number.parseInt(b.start_time.split(":")[0])
        const endHour = Number.parseInt(b.end_time.split(":")[0])
        return hour >= startHour && hour < endHour
      })

      slots.push({
        time: timeStr,
        status: isBooked ? "booked" : "available",
      })
    }

    return NextResponse.json({ slots })
  } catch (error) {
    console.error("[v0] Error fetching slot availability:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
