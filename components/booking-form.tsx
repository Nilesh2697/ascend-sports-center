"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { createClient } from "@/lib/supabase/client"
import { AlertCircle, CheckCircle } from "lucide-react"

export function BookingForm() {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")
  const [formData, setFormData] = useState({
    user_name: "",
    user_email: "",
    user_phone: "",
    turf_id: "turf-1",
    booking_date: "",
    start_time: "",
    end_time: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const calculateDuration = () => {
    if (!formData.start_time || !formData.end_time) return 0
    const [startHour, startMin] = formData.start_time.split(":").map(Number)
    const [endHour, endMin] = formData.end_time.split(":").map(Number)
    const startTotalMin = startHour * 60 + startMin
    const endTotalMin = endHour * 60 + endMin
    return (endTotalMin - startTotalMin) / 60
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    setSuccess(false)

    try {
      const duration = calculateDuration()
      if (duration <= 0) {
        setError("End time must be after start time")
        setLoading(false)
        return
      }

      const supabase = createClient()
      const { error: insertError } = await supabase.from("turf_bookings").insert({
        user_name: formData.user_name,
        user_email: formData.user_email,
        user_phone: formData.user_phone,
        turf_id: formData.turf_id,
        booking_date: formData.booking_date,
        start_time: formData.start_time,
        end_time: formData.end_time,
        duration_hours: duration,
        price: duration * 500,
        status: "confirmed",
      })

      if (insertError) throw insertError

      setSuccess(true)
      setFormData({
        user_name: "",
        user_email: "",
        user_phone: "",
        turf_id: "turf-1",
        booking_date: "",
        start_time: "",
        end_time: "",
      })

      setTimeout(() => setSuccess(false), 5000)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create booking")
    } finally {
      setLoading(false)
    }
  }

  const duration = calculateDuration()
  const price = duration > 0 ? duration * 500 : 0

  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle>Book Your Slot</CardTitle>
        <CardDescription>Fill in your details and select your preferred time</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name */}
          <div>
            <Label htmlFor="user_name">Full Name</Label>
            <Input
              id="user_name"
              name="user_name"
              value={formData.user_name}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
              className="mt-2"
            />
          </div>

          {/* Email */}
          <div>
            <Label htmlFor="user_email">Email Address</Label>
            <Input
              id="user_email"
              name="user_email"
              type="email"
              value={formData.user_email}
              onChange={handleChange}
              placeholder="your@email.com"
              required
              className="mt-2"
            />
          </div>

          {/* Phone */}
          <div>
            <Label htmlFor="user_phone">Phone Number</Label>
            <Input
              id="user_phone"
              name="user_phone"
              value={formData.user_phone}
              onChange={handleChange}
              placeholder="Your phone number"
              required
              className="mt-2"
            />
          </div>

          {/* Turf Selection */}
          <div>
            <Label htmlFor="turf_id">Select Turf</Label>
            <select
              id="turf_id"
              name="turf_id"
              value={formData.turf_id}
              onChange={handleChange}
              className="w-full mt-2 px-3 py-2 border border-border rounded-md bg-background text-foreground"
            >
              <option value="turf-1">Turf 1 - Premium (₹500/hour)</option>
              <option value="turf-2">Turf 2 - Standard (₹400/hour)</option>
              <option value="turf-3">Turf 3 - Economy (₹300/hour)</option>
            </select>
          </div>

          {/* Date */}
          <div>
            <Label htmlFor="booking_date">Booking Date</Label>
            <Input
              id="booking_date"
              name="booking_date"
              type="date"
              value={formData.booking_date}
              onChange={handleChange}
              required
              className="mt-2"
            />
          </div>

          {/* Time Selection */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="start_time">Start Time</Label>
              <Input
                id="start_time"
                name="start_time"
                type="time"
                value={formData.start_time}
                onChange={handleChange}
                required
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="end_time">End Time</Label>
              <Input
                id="end_time"
                name="end_time"
                type="time"
                value={formData.end_time}
                onChange={handleChange}
                required
                className="mt-2"
              />
            </div>
          </div>

          {/* Price Summary */}
          {duration > 0 && (
            <div className="bg-accent/10 border border-accent rounded-lg p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-foreground">Duration:</span>
                <span className="font-semibold">{duration} hours</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-foreground">Total Price:</span>
                <span className="text-2xl font-bold text-primary">₹{price}</span>
              </div>
            </div>
          )}

          {/* Messages */}
          {success && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-semibold text-green-900">Booking Confirmed!</p>
                <p className="text-sm text-green-800">Your turf slot has been successfully booked.</p>
              </div>
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-semibold text-red-900">Error</p>
                <p className="text-sm text-red-800">{error}</p>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            {loading ? "Processing..." : `Confirm Booking - ₹${price}`}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
