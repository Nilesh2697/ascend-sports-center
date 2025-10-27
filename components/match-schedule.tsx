"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock } from "lucide-react"

interface MatchScheduleProps {
  tournamentId: string
}

export function MatchSchedule({ tournamentId }: MatchScheduleProps) {
  const matches = [
    {
      id: 1,
      date: "2025-11-01",
      time: "10:00",
      teamA: "Phoenix United",
      teamB: "Dragon FC",
      scoreA: null,
      scoreB: null,
      status: "scheduled",
      venue: "Turf 1",
    },
    {
      id: 2,
      date: "2025-11-01",
      time: "11:30",
      teamA: "Thunder Warriors",
      teamB: "Elite Squad",
      scoreA: null,
      scoreB: null,
      status: "scheduled",
      venue: "Turf 2",
    },
    {
      id: 3,
      date: "2025-11-01",
      time: "13:00",
      teamA: "Victory Kings",
      teamB: "Striker Force",
      scoreA: 3,
      scoreB: 2,
      status: "completed",
      venue: "Turf 1",
    },
    {
      id: 4,
      date: "2025-11-02",
      time: "10:00",
      teamA: "Phoenix United",
      teamB: "Victory Kings",
      scoreA: null,
      scoreB: null,
      status: "scheduled",
      venue: "Turf 1",
    },
  ]

  return (
    <Card className="border-border sticky top-24">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="w-5 h-5" />
          Match Schedule
        </CardTitle>
        <CardDescription>Upcoming and completed matches</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {matches.map((match) => (
            <div key={match.id} className="border border-border rounded-lg p-4 hover:bg-accent/5 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-muted-foreground">
                  {new Date(match.date).toLocaleDateString()} • {match.time}
                </span>
                <Badge variant={match.status === "completed" ? "secondary" : "default"}>
                  {match.status === "completed" ? "Completed" : "Scheduled"}
                </Badge>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-sm">{match.teamA}</span>
                  {match.status === "completed" && <span className="font-bold text-lg">{match.scoreA}</span>}
                </div>

                <div className="text-center text-xs text-muted-foreground py-1">vs</div>

                <div className="flex items-center justify-between">
                  <span className="font-semibold text-sm">{match.teamB}</span>
                  {match.status === "completed" && <span className="font-bold text-lg">{match.scoreB}</span>}
                </div>
              </div>

              <div className="text-xs text-muted-foreground mt-3 pt-3 border-t border-border">Venue: {match.venue}</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
