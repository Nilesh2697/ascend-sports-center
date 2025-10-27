"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Trophy, Calendar, Users, Zap } from "lucide-react"

const services = [
  {
    icon: Zap,
    title: "Premium Turf Booking",
    description: "Book state-of-the-art football turfs with real-time availability and flexible time slots",
  },
  {
    icon: Trophy,
    title: "Tournament Management",
    description: "Participate in exciting tournaments with prize pools and professional organization",
  },
  {
    icon: Calendar,
    title: "Event Scheduling",
    description: "Comprehensive tournament schedules with live match updates and score tracking",
  },
  {
    icon: Users,
    title: "Community Events",
    description: "Join our vibrant football community with regular activities and training sessions",
  },
]

export function PortfolioSection() {
  return (
    <section className="w-full py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Our Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Ascend Sports Center offers comprehensive football facilities and services for players of all levels
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Card key={index} className="border-border hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{service.description}</CardDescription>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
