import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BookingForm } from "@/components/booking-form"
import { AvailabilityCalendar } from "@/components/availability-calendar"

export default function BookingsPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Book Your Turf Slot</h1>
            <p className="text-lg text-muted-foreground max-w-2xl text-balance">
              Reserve your preferred time slot at our state-of-the-art football turf. Check availability and book
              instantly.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <BookingForm />
            </div>
            <div>
              <AvailabilityCalendar />
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}
