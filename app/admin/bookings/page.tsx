import { AdminHeader } from "@/components/admin/admin-header"
import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { EnhancedBookingsManager } from "@/components/admin/enhanced-bookings-manager"

export default function BookingsPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar userRole="Manager" />
      <div className="flex-1 md:ml-0">
        <AdminHeader title="Booking Management" subtitle="View, manage, and cancel turf bookings" />
        <main className="p-4 md:p-6">
          <EnhancedBookingsManager />
        </main>
      </div>
    </div>
  )
}
