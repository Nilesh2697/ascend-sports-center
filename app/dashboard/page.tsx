import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { UserDashboard } from "@/components/user-dashboard"

export default function DashboardPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">My Dashboard</h1>
            <p className="text-lg text-muted-foreground">Manage your bookings and tournament registrations</p>
          </div>

          <UserDashboard />
        </div>
      </div>
      <Footer />
    </main>
  )
}
