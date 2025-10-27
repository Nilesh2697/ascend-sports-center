"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, CheckCircle, AlertCircle } from "lucide-react"

interface SlotStatus {
  time: string
  status: "available" | "booked" | "maintenance"
  bookedBy?: string
}

export function RealTimeSlotDisplay({ turfId, bookingDate }: { turfId: string; bookingDate: string }) {
  const [slots, setSlots] = useState<SlotStatus[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchSlots = async () => {
      try {
        const response = await fetch(`/api/slots/availability?turf_id=${turfId}&date=${bookingDate}`)
        const data = await response.json()
        setSlots(data.slots || [])
      } catch (error) {
        console.error("[v0] Error fetching slots:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchSlots()

    // Poll for updates every 30 seconds
    const interval = setInterval(fetchSlots, 30000)
    return () => clearInterval(interval)
  }, [turfId, bookingDate])

  if (loading) {
    return (
      <Card className="border-border">
        <CardHeader>
          <CardTitle>Available Slots</CardTitle>
          <CardDescription>Loading slot availability...</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="animate-pulse space-y-2">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-10 bg-muted rounded" />
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  const availableCount = slots.filter((s) => s.status === "available").length
  const bookedCount = slots.filter((s) => s.status === "booked").length

  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle>Available Slots</CardTitle>
        <CardDescription>
          {availableCount} available • {bookedCount} booked
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {slots.map((slot, idx) => (
            <div
              key={idx}
              className={`p-3 rounded-lg border-2 transition-all ${
                slot.status === "available"
                  ? "border-green-200 bg-green-50 hover:border-green-400"
                  : slot.status === "booked"
                    ? "border-red-200 bg-red-50 cursor-not-allowed"
                    : "border-yellow-200 bg-yellow-50"
              }`}
            >
              <div className="flex items-center gap-2 mb-1">
                <Clock className="w-4 h-4" />
                <span className="font-semibold text-sm">{slot.time}</span>
              </div>
              <div className="flex items-center gap-2">
                {slot.status === "available" ? (
                  <>
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <Badge variant="outline" className="text-xs">
                      Available
                    </Badge>
                  </>
                ) : slot.status === "booked" ? (
                  <>
                    <AlertCircle className="w-4 h-4 text-red-600" />
                    <Badge variant="outline" className="text-xs">
                      Booked
                    </Badge>
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-4 h-4 text-yellow-600" />
                    <Badge variant="outline" className="text-xs">
                      Maintenance
                    </Badge>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
