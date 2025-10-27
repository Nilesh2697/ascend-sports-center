"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Calendar, Trophy, User, LogOut } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

export function UserDashboard() {
  const router = useRouter()

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push("/")
  }

  const upcomingBookings = [
    {
      id: 1,
      date: "2025-10-28",
      time: "18:00 - 20:00",
      turf: "Turf 1",
      price: "₹1000",
      status: "confirmed",
    },
    {
      id: 2,
      date: "2025-11-01",
      time: "10:00 - 12:00",
      turf: "Turf 2",
      price: "₹800",
      status: "confirmed",
    },
  ]

  const tournaments = [
    {
      id: 1,
      name: "Futsal 6 Season-III",
      team: "Phoenix United",
      status: "registered",
      date: "Nov 1-2, 2025",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Bookings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">8</div>
            <p className="text-xs text-muted-foreground mt-1">All time</p>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Tournaments Joined</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">2</div>
            <p className="text-xs text-muted-foreground mt-1">Active</p>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Spent</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">₹7,800</div>
            <p className="text-xs text-muted-foreground mt-1">This year</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle>My Activities</CardTitle>
          <CardDescription>Manage your bookings and registrations</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="bookings" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="bookings" className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span className="hidden sm:inline">Bookings</span>
              </TabsTrigger>
              <TabsTrigger value="tournaments" className="flex items-center gap-2">
                <Trophy className="w-4 h-4" />
                <span className="hidden sm:inline">Tournaments</span>
              </TabsTrigger>
              <TabsTrigger value="profile" className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span className="hidden sm:inline">Profile</span>
              </TabsTrigger>
            </TabsList>

            {/* Bookings Tab */}
            <TabsContent value="bookings" className="mt-6">
              <div className="space-y-4">
                {upcomingBookings.map((booking) => (
                  <div key={booking.id} className="border border-border rounded-lg p-4 hover:bg-accent/5">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p className="font-semibold">{booking.turf}</p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(booking.date).toLocaleDateString()} • {booking.time}
                        </p>
                      </div>
                      <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">
                        {booking.status}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-primary">{booking.price}</span>
                      <Button variant="outline" size="sm">
                        Cancel
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            {/* Tournaments Tab */}
            <TabsContent value="tournaments" className="mt-6">
              <div className="space-y-4">
                {tournaments.map((tournament) => (
                  <div key={tournament.id} className="border border-border rounded-lg p-4 hover:bg-accent/5">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p className="font-semibold">{tournament.name}</p>
                        <p className="text-sm text-muted-foreground">Team: {tournament.team}</p>
                        <p className="text-sm text-muted-foreground">{tournament.date}</p>
                      </div>
                      <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold">
                        {tournament.status}
                      </span>
                    </div>
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </div>
                ))}
              </div>
            </TabsContent>

            {/* Profile Tab */}
            <TabsContent value="profile" className="mt-6">
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold mb-4">Profile Information</h4>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Full Name</p>
                      <p className="font-semibold">John Doe</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Email</p>
                      <p className="font-semibold">john@example.com</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Phone</p>
                      <p className="font-semibold">+91 98765 43210</p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-border pt-6">
                  <Button
                    onClick={handleLogout}
                    variant="outline"
                    className="text-destructive hover:text-destructive bg-transparent"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                  </Button>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
