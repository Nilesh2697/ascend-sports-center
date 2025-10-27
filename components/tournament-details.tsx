"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, MapPin, Trophy, Users } from "lucide-react"

interface TournamentDetailsProps {
  tournamentId: string
}

export function TournamentDetails({ tournamentId }: TournamentDetailsProps) {
  // Sample tournament data
  const tournament = {
    id: tournamentId,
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
    rules: [
      "6 players per side (6 aside + 4 subs)",
      "Match duration: 2 x 20 minutes",
      "League format followed by knockout",
      "Fair play rules strictly enforced",
      "All players must have valid ID",
    ],
  }

  return (
    <div className="space-y-6">
      {/* Hero Image */}
      <div className="rounded-lg overflow-hidden h-96 bg-muted">
        <img
          src={tournament.image_url || "/placeholder.svg"}
          alt={tournament.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Title and Status */}
      <div>
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <h1 className="text-4xl font-bold mb-2">{tournament.name}</h1>
            <p className="text-lg text-muted-foreground">{tournament.description}</p>
          </div>
          <Badge className="bg-primary text-primary-foreground text-base px-4 py-2">{tournament.tournament_type}</Badge>
        </div>
      </div>

      {/* Key Details */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle>Tournament Details</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-6">
            <div className="flex items-start gap-3">
              <Calendar className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
              <div>
                <p className="text-sm text-muted-foreground">Dates</p>
                <p className="font-semibold">
                  {new Date(tournament.start_date).toLocaleDateString()} -{" "}
                  {new Date(tournament.end_date).toLocaleDateString()}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
              <div>
                <p className="text-sm text-muted-foreground">Location</p>
                <p className="font-semibold">{tournament.location}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Users className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
              <div>
                <p className="text-sm text-muted-foreground">Max Teams</p>
                <p className="font-semibold">{tournament.max_teams}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Trophy className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
              <div>
                <p className="text-sm text-muted-foreground">Registration Fee</p>
                <p className="font-semibold">₹{tournament.registration_fee}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Prize Pool */}
      <Card className="border-border bg-accent/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-primary" />
            Prize Pool
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-lg font-semibold text-primary">{tournament.prize_pool}</p>
        </CardContent>
      </Card>

      {/* Rules */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle>Tournament Rules</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {tournament.rules.map((rule, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="text-primary font-bold mt-1">•</span>
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Registration Button */}
      <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6 text-lg">
        Register Your Team
      </Button>
    </div>
  )
}
