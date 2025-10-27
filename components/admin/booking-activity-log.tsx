"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, FileText } from "lucide-react"
import { createClient } from "@/lib/supabase/client"

interface ActivityLog {
  id: string
  booking_id: string
  admin_id: string
  action: string
  previous_status: string
  new_status: string
  reason: string
  created_at: string
}

export function BookingActivityLog() {
  const [logs, setLogs] = useState<ActivityLog[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const supabase = createClient()
        const { data, error } = await supabase
          .from("booking_activity_log")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(50)

        if (error) throw error
        setLogs(data || [])
      } catch (error) {
        console.error("[v0] Error fetching activity logs:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchLogs()

    // Poll for updates every 10 seconds
    const interval = setInterval(fetchLogs, 10000)
    return () => clearInterval(interval)
  }, [])

  const getActionColor = (action: string) => {
    switch (action) {
      case "created":
        return "bg-blue-100 text-blue-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
      case "modified":
        return "bg-yellow-100 text-yellow-800"
      case "viewed":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  if (loading) {
    return (
      <Card className="border-border">
        <CardHeader>
          <CardTitle>Booking Activity Log</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="animate-pulse space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-16 bg-muted rounded" />
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle>Booking Activity Log</CardTitle>
        <CardDescription>Real-time tracking of all booking changes</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {logs.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <p>No activity logs found</p>
            </div>
          ) : (
            logs.map((log) => (
              <div key={log.id} className="border border-border rounded-lg p-3 hover:bg-accent/5">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Badge className={getActionColor(log.action)}>{log.action}</Badge>
                    <span className="text-sm font-semibold">Booking {log.booking_id.slice(0, 8)}</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    {new Date(log.created_at).toLocaleTimeString()}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs mb-2">
                  {log.previous_status && (
                    <div>
                      <span className="text-muted-foreground">From:</span>
                      <span className="ml-1 font-semibold">{log.previous_status}</span>
                    </div>
                  )}
                  {log.new_status && (
                    <div>
                      <span className="text-muted-foreground">To:</span>
                      <span className="ml-1 font-semibold">{log.new_status}</span>
                    </div>
                  )}
                </div>

                {log.reason && (
                  <div className="flex items-start gap-2 text-xs bg-muted/50 p-2 rounded">
                    <FileText className="w-3 h-3 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{log.reason}</span>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}
