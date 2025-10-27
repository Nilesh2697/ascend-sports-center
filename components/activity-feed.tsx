"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { createClient } from "@/lib/supabase/client"
import type { ActivityUpdate } from "@/lib/supabase/types"
import { Calendar, Megaphone, AlertCircle, Trophy } from "lucide-react"

export function ActivityFeed() {
  const [updates, setUpdates] = useState<ActivityUpdate[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchUpdates = async () => {
      try {
        const supabase = createClient()
        const { data, error } = await supabase
          .from("activity_updates")
          .select("*")
          .order("created_at", { ascending: false })

        if (error) throw error
        setUpdates(data || [])
      } catch (err) {
        console.error("Error fetching updates:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchUpdates()
  }, [])

  // Sample updates if database is empty
  const sampleUpdates: ActivityUpdate[] = [
    {
      id: "1",
      title: "Futsal 6 Season-III Registration Open",
      description:
        "Registration for our upcoming Futsal 6 Season-III tournament is now open! Teams can register for both mens and womens categories. Limited slots available - register now to secure your spot.",
      category: "tournament",
      image_url:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-10-25%20at%203.02.11%20PM-fLB6tK1Er7Q2vJJuJsv1H5kJKRPqci.jpeg",
      created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      updated_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "2",
      title: "Turf Maintenance Scheduled",
      description:
        "We will be conducting routine maintenance on Turf 2 on October 28th from 6 AM to 12 PM. Turf 1 and 3 will remain available for bookings.",
      category: "maintenance",
      image_url: null,
      created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      updated_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "3",
      title: "New Night Lighting System Installed",
      description:
        "We are excited to announce the installation of our new state-of-the-art LED lighting system! All turfs now have enhanced night lighting for better visibility and safety.",
      category: "announcement",
      image_url:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-10-25%20at%203.02.20%20PM-GCG3ffuqZ1FnKHvcgKYNp073pXrCuR.jpeg",
      created_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      updated_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "4",
      title: "Weekend Football League Starts",
      description:
        "Our new Weekend Football League kicks off this Saturday! Join us for exciting matches every weekend. All skill levels welcome. Register your team today!",
      category: "event",
      image_url: null,
      created_at: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
      updated_at: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ]

  const displayUpdates = updates.length > 0 ? updates : sampleUpdates

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "tournament":
        return <Trophy className="w-5 h-5" />
      case "maintenance":
        return <AlertCircle className="w-5 h-5" />
      case "announcement":
        return <Megaphone className="w-5 h-5" />
      case "event":
        return <Calendar className="w-5 h-5" />
      default:
        return <Calendar className="w-5 h-5" />
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "tournament":
        return "bg-primary/10 text-primary"
      case "maintenance":
        return "bg-yellow-100 text-yellow-800"
      case "announcement":
        return "bg-blue-100 text-blue-800"
      case "event":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  if (loading) {
    return <div className="text-center py-12">Loading updates...</div>
  }

  return (
    <div className="space-y-6">
      {displayUpdates.map((update, index) => (
        <Card key={update.id} className="border-border hover:shadow-lg transition-shadow overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-0">
            {/* Image */}
            {update.image_url && (
              <div className="md:col-span-1 h-48 md:h-auto bg-muted overflow-hidden">
                <img
                  src={update.image_url || "/placeholder.svg"}
                  alt={update.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* Content */}
            <div className={update.image_url ? "md:col-span-3" : "md:col-span-4"}>
              <CardContent className="pt-6">
                <div className="flex items-start gap-3 mb-4">
                  <div className={`p-2 rounded-lg ${getCategoryColor(update.category)}`}>
                    {getCategoryIcon(update.category)}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2">{update.title}</h3>
                    <p className="text-muted-foreground mb-4">{update.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        {new Date(update.created_at).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </span>
                      <Badge variant="outline" className="capitalize">
                        {update.category}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}
