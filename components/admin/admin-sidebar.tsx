"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  Calendar,
  Users,
  Trophy,
  Megaphone,
  Settings,
  LogOut,
  Menu,
  BarChart3,
  Shield,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

interface AdminSidebarProps {
  userRole?: string
}

export function AdminSidebar({ userRole = "Manager" }: AdminSidebarProps) {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  const menuItems = [
    {
      label: "Dashboard",
      href: "/admin",
      icon: LayoutDashboard,
      roles: ["Super Admin", "Manager", "Moderator", "Support"],
    },
    {
      label: "Analytics",
      href: "/admin/analytics",
      icon: BarChart3,
      roles: ["Super Admin", "Manager"],
    },
    {
      label: "Bookings",
      href: "/admin/bookings",
      icon: Calendar,
      roles: ["Super Admin", "Manager", "Support"],
    },
    {
      label: "Users",
      href: "/admin/users",
      icon: Users,
      roles: ["Super Admin", "Manager", "Support"],
    },
    {
      label: "Tournaments",
      href: "/admin/tournaments",
      icon: Trophy,
      roles: ["Super Admin", "Manager"],
    },
    {
      label: "Updates",
      href: "/admin/updates",
      icon: Megaphone,
      roles: ["Super Admin", "Manager", "Moderator"],
    },
    {
      label: "Admin Users",
      href: "/admin/admin-users",
      icon: Shield,
      roles: ["Super Admin"],
    },
    {
      label: "Settings",
      href: "/admin/settings",
      icon: Settings,
      roles: ["Super Admin"],
    },
  ]

  const filteredItems = menuItems.filter((item) => item.roles.includes(userRole))

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="p-6 border-b border-border">
        <h2 className="text-xl font-bold text-primary">Ascend Admin</h2>
        <p className="text-xs text-muted-foreground mt-1">Role: {userRole}</p>
      </div>

      <nav className="flex-1 overflow-y-auto p-4 space-y-2">
        {filteredItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href

          return (
            <Link key={item.href} href={item.href}>
              <Button
                variant={isActive ? "default" : "ghost"}
                className={cn("w-full justify-start gap-3", isActive && "bg-primary text-white")}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </Button>
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t border-border space-y-2">
        <Button variant="outline" className="w-full justify-start gap-3 bg-transparent">
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </Button>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 bg-background border-r border-border flex-col">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar */}
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger asChild className="md:hidden">
          <Button variant="ghost" size="icon" className="fixed top-4 left-4 z-40">
            <Menu className="w-6 h-6" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-64 p-0">
          <SidebarContent />
        </SheetContent>
      </Sheet>
    </>
  )
}
