"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { createClient } from "@/lib/supabase/client"
import type { TurfBooking } from "@/lib/supabase/types"
import { Trash2, Eye } from "lucide-react"

export function BookingsManager() {
  const [bookings, setBookings] = useState<TurfBooking[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const supabase = createClient()
        const { data, error } = await supabase
          .from("turf_bookings")
          .select("*")
          .order("created_at", { ascending: false })

        if (error) throw error
        setBookings(data || [])
      } catch (err) {
        console.error("Error fetching bookings:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchBookings()
  }, [])

  const handleDelete = async (id: string) => {
    try {
      const supabase = createClient()
      const { error } = await supabase.from("turf_bookings").delete().eq("id", id)

      if (error) throw error
      setBookings(bookings.filter((b) => b.id !== id))
    } catch (err) {
      console.error("Error deleting booking:", err)
    }
  }

  if (loading) {
    return <div className="text-center py-8">Loading bookings...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">All Bookings</h3>
        <Button className="bg-primary hover:bg-primary/90">Export Report</Button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 font-semibold">Name</th>
              <th className="text-left py-3 px-4 font-semibold">Email</th>
              <th className="text-left py-3 px-4 font-semibold">Date</th>
              <th className="text-left py-3 px-4 font-semibold">Time</th>
              <th className="text-left py-3 px-4 font-semibold">Price</th>
              <th className="text-left py-3 px-4 font-semibold">Status</th>
              <th className="text-left py-3 px-4 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking) => (
              <tr key={booking.id} className="border-b border-border hover:bg-accent/5">
                <td className="py-3 px-4">{booking.user_name}</td>
                <td className="py-3 px-4">{booking.user_email}</td>
                <td className="py-3 px-4">{new Date(booking.booking_date).toLocaleDateString()}</td>
                <td className="py-3 px-4">
                  {booking.start_time} - {booking.end_time}
                </td>
                <td className="py-3 px-4 font-semibold">₹{booking.price}</td>
                <td className="py-3 px-4">
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">
                    {booking.status}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm">
                      <Eye className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(booking.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {bookings.length === 0 && <div className="text-center py-8 text-muted-foreground">No bookings yet</div>}
    </div>
  )
}
