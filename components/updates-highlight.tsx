"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Bell, TrendingUp } from "lucide-react"

export function UpdatesHighlight() {
  const highlights = [
    {
      title: "Futsal 6 Season-III",
      date: "Nov 1-2, 2025",
      type: "tournament",
      status: "Registration Open",
    },
    {
      title: "Weekend Football League",
      date: "Every Saturday",
      type: "event",
      status: "Starting Soon",
    },
    {
      title: "Turf Maintenance",
      date: "Oct 28, 2025",
      type: "maintenance",
      status: "Scheduled",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Notifications */}
      <Card className="border-border sticky top-24">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="w-5 h-5" />
            Important Notices
          </CardTitle>
          <CardDescription>Stay updated with latest news</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {highlights.map((highlight, index) => (
              <div key={index} className="border border-border rounded-lg p-4 hover:bg-accent/5 transition-colors">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h4 className="font-semibold text-sm">{highlight.title}</h4>
                  <Badge variant="outline" className="text-xs capitalize">
                    {highlight.type}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground mb-2">{highlight.date}</p>
                <Badge className="bg-primary/10 text-primary text-xs">{highlight.status}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Activity Stats
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Active Tournaments</p>
              <p className="text-3xl font-bold text-primary">3</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">This Month's Bookings</p>
              <p className="text-3xl font-bold text-primary">24</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Registered Teams</p>
              <p className="text-3xl font-bold text-primary">18</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Subscribe */}
      <Card className="border-border bg-primary/5">
        <CardHeader>
          <CardTitle className="text-lg">Get Notifications</CardTitle>
          <CardDescription>Subscribe to receive updates via email</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <input
              type="email"
              placeholder="your@email.com"
              className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground text-sm"
            />
            <button className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-md font-semibold hover:bg-primary/90 transition-colors">
              Subscribe
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
