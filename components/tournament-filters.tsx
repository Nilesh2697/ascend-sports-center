"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function TournamentFilters() {
  const statuses = ["Upcoming", "Ongoing", "Completed"]
  const types = ["Futsal", "League", "Knockout", "Friendly"]

  return (
    <Card className="border-border sticky top-24">
      <CardHeader>
        <CardTitle>Filters</CardTitle>
        <CardDescription>Refine your search</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Status Filter */}
        <div>
          <h4 className="font-semibold mb-3">Status</h4>
          <div className="space-y-2">
            {statuses.map((status) => (
              <label key={status} className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" defaultChecked={status === "Upcoming"} className="w-4 h-4 rounded" />
                <span className="text-sm">{status}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Type Filter */}
        <div>
          <h4 className="font-semibold mb-3">Tournament Type</h4>
          <div className="space-y-2">
            {types.map((type) => (
              <label key={type} className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded" />
                <span className="text-sm">{type}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div>
          <h4 className="font-semibold mb-3">Registration Fee</h4>
          <div className="space-y-2">
            {["Under ₹2000", "₹2000 - ₹5000", "Above ₹5000"].map((range) => (
              <label key={range} className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded" />
                <span className="text-sm">{range}</span>
              </label>
            ))}
          </div>
        </div>

        <Button className="w-full bg-primary hover:bg-primary/90">Apply Filters</Button>
      </CardContent>
    </Card>
  )
}
