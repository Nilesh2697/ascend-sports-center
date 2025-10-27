"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { createClient } from "@/lib/supabase/client"
import type { Tournament } from "@/lib/supabase/types"
import { Calendar, MapPin, Trophy, Users } from "lucide-react"

export function TournamentList() {
  const [tournaments, setTournaments] = useState<Tournament[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchTournaments = async () => {
      try {
        const supabase = createClient()
        const { data, error } = await supabase.from("tournaments").select("*").order("start_date", { ascending: true })

        if (error) throw error
        setTournaments(data || [])
      } catch (err) {
        console.error("Error fetching tournaments:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchTournaments()
  }, [])

  // Sample tournaments if database is empty
  const sampleTournaments: Tournament[] = [
    {
      id: "1",
      name: "Futsal 6 Season-III",
      description: "Open age football tournaments for mens & womens",
      tournament_type: "Futsal",
      start_date: "2025-11-01",
      end_date: "2025-11-02",
      location: "Pan Card Club Baner",
      max_teams: 16,
      registration_fee: 3500,
      prize_pool: "Mens: ₹30,000 + Trophy | Womens: ₹6,000 + Trophy",
      status: "upcoming",
      image_url:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-10-25%20at%203.02.11%20PM-fLB6tK1Er7Q2vJJuJsv1H5kJKRPqci.jpeg",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    {
      id: "2",
      name: "Weekend Football League",
      description: "Regular weekend matches for all skill levels",
      tournament_type: "League",
      start_date: "2025-11-08",
      end_date: "2025-12-20",
      location: "Ascend Sports Center",
      max_teams: 12,
      registration_fee: 2000,
      prize_pool: "₹50,000 total prize pool",
      status: "upcoming",
      image_url: "/vibrant-football-tournament.png",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
  ]

  const displayTournaments = tournaments.length > 0 ? tournaments : sampleTournaments

  if (loading) {
    return <div className="text-center py-12">Loading tournaments...</div>
  }

  return (
    <div className="space-y-6">
      {displayTournaments.map((tournament) => (
        <Card key={tournament.id} className="border-border hover:shadow-lg transition-shadow overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-0">
            {/* Image */}
            <div className="md:col-span-1 h-48 md:h-auto bg-muted overflow-hidden">
              <img
                src={tournament.image_url || "/placeholder.svg?height=300&width=400"}
                alt={tournament.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Content */}
            <div className="md:col-span-3">
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <CardTitle className="text-2xl mb-2">{tournament.name}</CardTitle>
                    <CardDescription className="text-base">{tournament.description}</CardDescription>
                  </div>
                  <Badge className="bg-primary text-primary-foreground">{tournament.tournament_type}</Badge>
                </div>
              </CardHeader>

              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  {/* Dates */}
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-muted-foreground">Dates</p>
                      <p className="font-semibold">
                        {new Date(tournament.start_date).toLocaleDateString()} -{" "}
                        {new Date(tournament.end_date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-muted-foreground">Location</p>
                      <p className="font-semibold">{tournament.location}</p>
                    </div>
                  </div>

                  {/* Teams */}
                  <div className="flex items-start gap-3">
                    <Users className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-muted-foreground">Max Teams</p>
                      <p className="font-semibold">{tournament.max_teams}</p>
                    </div>
                  </div>

                  {/* Prize */}
                  <div className="flex items-start gap-3">
                    <Trophy className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-muted-foreground">Registration</p>
                      <p className="font-semibold">₹{tournament.registration_fee}</p>
                    </div>
                  </div>
                </div>

                {/* Prize Pool */}
                <div className="bg-accent/10 border border-accent rounded-lg p-4 mb-6">
                  <p className="text-sm text-muted-foreground mb-1">Prize Pool</p>
                  <p className="font-semibold text-primary">{tournament.prize_pool}</p>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <Button asChild className="bg-primary hover:bg-primary/90">
                    <a href={`/tournaments/${tournament.id}`}>View Details</a>
                  </Button>
                  <Button variant="outline">Register Team</Button>
                </div>
              </CardContent>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}
