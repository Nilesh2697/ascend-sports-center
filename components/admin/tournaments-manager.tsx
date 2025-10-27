"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Plus } from "lucide-react"

export function TournamentsManager() {
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    tournament_type: "Futsal",
    start_date: "",
    end_date: "",
    location: "",
    max_teams: 16,
    registration_fee: 3500,
    prize_pool: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    // Handle tournament creation
    console.log("Creating tournament:", formData)
    setShowForm(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Manage Tournaments</h3>
        <Button onClick={() => setShowForm(!showForm)} className="bg-primary hover:bg-primary/90">
          <Plus className="w-4 h-4 mr-2" />
          New Tournament
        </Button>
      </div>

      {showForm && (
        <Card className="border-border">
          <CardHeader>
            <CardTitle>Create New Tournament</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Tournament Name</Label>
                  <Input
                    id="name"
                    placeholder="e.g., Futsal 6 Season-IV"
                    className="mt-2"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="type">Tournament Type</Label>
                  <select
                    id="type"
                    className="w-full mt-2 px-3 py-2 border border-border rounded-md bg-background"
                    value={formData.tournament_type}
                    onChange={(e) => setFormData({ ...formData, tournament_type: e.target.value })}
                  >
                    <option>Futsal</option>
                    <option>League</option>
                    <option>Knockout</option>
                  </select>
                </div>
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Tournament description"
                  className="mt-2"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="start_date">Start Date</Label>
                  <Input
                    id="start_date"
                    type="date"
                    className="mt-2"
                    value={formData.start_date}
                    onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="end_date">End Date</Label>
                  <Input
                    id="end_date"
                    type="date"
                    className="mt-2"
                    value={formData.end_date}
                    onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="max_teams">Max Teams</Label>
                  <Input
                    id="max_teams"
                    type="number"
                    className="mt-2"
                    value={formData.max_teams}
                    onChange={(e) => setFormData({ ...formData, max_teams: Number.parseInt(e.target.value) })}
                  />
                </div>
                <div>
                  <Label htmlFor="registration_fee">Registration Fee (₹)</Label>
                  <Input
                    id="registration_fee"
                    type="number"
                    className="mt-2"
                    value={formData.registration_fee}
                    onChange={(e) => setFormData({ ...formData, registration_fee: Number.parseInt(e.target.value) })}
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <Button type="submit" className="bg-primary hover:bg-primary/90">
                  Create Tournament
                </Button>
                <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <Card className="border-border">
        <CardHeader>
          <CardTitle>Active Tournaments</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              {
                name: "Futsal 6 Season-III",
                type: "Futsal",
                date: "Nov 1-2, 2025",
                teams: "12/16",
              },
              {
                name: "Weekend Football League",
                type: "League",
                date: "Nov 8 - Dec 20, 2025",
                teams: "8/12",
              },
            ].map((tournament, index) => (
              <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div>
                  <p className="font-semibold">{tournament.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {tournament.type} • {tournament.date}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold">{tournament.teams} Teams</p>
                  <Button variant="outline" size="sm" className="mt-2 bg-transparent">
                    Edit
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
