import { AdminHeader } from "@/components/admin/admin-header"
import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { AdminHelpGuide } from "@/components/admin/admin-help-guide"

export default function HelpPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar userRole="Manager" />
      <div className="flex-1 md:ml-0">
        <AdminHeader title="Help & Documentation" subtitle="Learn how to use the admin panel effectively" />
        <main className="p-4 md:p-6">
          <AdminHelpGuide />
        </main>
      </div>
    </div>
  )
}
