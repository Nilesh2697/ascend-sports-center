import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BookingHistory } from "@/components/booking/booking-history"
import { RealTimeSlotDisplay } from "@/components/booking/real-time-slot-display"

export default function UserBookingsPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">My Bookings</h1>
            <p className="text-lg text-muted-foreground">View and manage all your turf bookings</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <BookingHistory />
            </div>
            <div>
              <RealTimeSlotDisplay turfId="turf-1" bookingDate={new Date().toISOString().split("T")[0]} />
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}
