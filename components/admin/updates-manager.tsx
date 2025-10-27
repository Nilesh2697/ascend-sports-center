"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { createClient } from "@/lib/supabase/client"
import type { ActivityUpdate } from "@/lib/supabase/types"
import { Plus, Trash2 } from "lucide-react"

export function UpdatesManager() {
  const [updates, setUpdates] = useState<ActivityUpdate[]>([])
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(true)
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "event",
  })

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      const supabase = createClient()
      const { data, error } = await supabase.from("activity_updates").insert({
        title: formData.title,
        description: formData.description,
        category: formData.category,
      })

      if (error) throw error

      setFormData({ title: "", description: "", category: "event" })
      setShowForm(false)

      // Refresh updates
      const { data: newUpdates } = await supabase
        .from("activity_updates")
        .select("*")
        .order("created_at", { ascending: false })

      setUpdates(newUpdates || [])
    } catch (err) {
      console.error("Error creating update:", err)
    }
  }

  const handleDelete = async (id: string) => {
    try {
      const supabase = createClient()
      const { error } = await supabase.from("activity_updates").delete().eq("id", id)

      if (error) throw error
      setUpdates(updates.filter((u) => u.id !== id))
    } catch (err) {
      console.error("Error deleting update:", err)
    }
  }

  if (loading) {
    return <div className="text-center py-8">Loading updates...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Activity Updates</h3>
        <Button onClick={() => setShowForm(!showForm)} className="bg-primary hover:bg-primary/90">
          <Plus className="w-4 h-4 mr-2" />
          New Update
        </Button>
      </div>

      {showForm && (
        <Card className="border-border">
          <CardHeader>
            <CardTitle>Post New Update</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  placeholder="Update title"
                  className="mt-2"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                />
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Update details"
                  className="mt-2"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  required
                />
              </div>

              <div>
                <Label htmlFor="category">Category</Label>
                <select
                  id="category"
                  className="w-full mt-2 px-3 py-2 border border-border rounded-md bg-background"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                >
                  <option value="event">Event</option>
                  <option value="maintenance">Maintenance</option>
                  <option value="announcement">Announcement</option>
                  <option value="tournament">Tournament</option>
                </select>
              </div>

              <div className="flex gap-3">
                <Button type="submit" className="bg-primary hover:bg-primary/90">
                  Post Update
                </Button>
                <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="space-y-4">
        {updates.map((update) => (
          <Card key={update.id} className="border-border">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h4 className="font-semibold text-lg mb-2">{update.title}</h4>
                  <p className="text-muted-foreground mb-3">{update.description}</p>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <span className="px-2 py-1 bg-accent/10 rounded text-xs font-semibold">{update.category}</span>
                    <span>{new Date(update.created_at).toLocaleDateString()}</span>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDelete(update.id)}
                  className="text-destructive hover:text-destructive"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {updates.length === 0 && <div className="text-center py-8 text-muted-foreground">No updates posted yet</div>}
    </div>
  )
}
