import { AdminHeader } from "@/components/admin/admin-header"
import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { UsersManager } from "@/components/admin/users-manager"

export default function UsersPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar userRole="Manager" />
      <div className="flex-1 md:ml-0">
        <AdminHeader title="User Management" subtitle="View and manage user information" />
        <main className="p-4 md:p-6">
          <UsersManager />
        </main>
      </div>
    </div>
  )
}
