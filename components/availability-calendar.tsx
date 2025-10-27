"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock } from "lucide-react"

export function AvailabilityCalendar() {
  const timeSlots = [
    { time: "06:00 - 08:00", available: true, price: "₹1000" },
    { time: "08:00 - 10:00", available: true, price: "₹1000" },
    { time: "10:00 - 12:00", available: false, price: "₹1000" },
    { time: "12:00 - 14:00", available: true, price: "₹1000" },
    { time: "14:00 - 16:00", available: true, price: "₹1000" },
    { time: "16:00 - 18:00", available: false, price: "₹1000" },
    { time: "18:00 - 20:00", available: true, price: "₹1000" },
    { time: "20:00 - 22:00", available: true, price: "₹1000" },
  ]

  return (
    <Card className="border-border sticky top-24">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="w-5 h-5" />
          Available Slots
        </CardTitle>
        <CardDescription>Today's availability</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {timeSlots.map((slot, index) => (
            <div key={index} className="flex items-center justify-between p-3 border border-border rounded-lg">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-medium">{slot.time}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">{slot.price}</span>
                <Badge variant={slot.available ? "default" : "secondary"}>
                  {slot.available ? "Available" : "Booked"}
                </Badge>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 bg-primary/5 rounded-lg border border-primary/20">
          <p className="text-sm text-foreground">
            <span className="font-semibold">Pricing:</span> ₹500/hour for Turf 1, ₹400/hour for Turf 2, ₹300/hour for
            Turf 3
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
