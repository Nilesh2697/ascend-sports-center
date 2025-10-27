import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { TournamentList } from "@/components/tournament-list"
import { TournamentFilters } from "@/components/tournament-filters"

export default function TournamentsPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Football Tournaments</h1>
            <p className="text-lg text-muted-foreground max-w-2xl text-balance">
              Explore upcoming tournaments, check schedules, and track live scores. Register your team and compete for
              amazing prizes!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-1">
              <TournamentFilters />
            </div>
            <div className="lg:col-span-3">
              <TournamentList />
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}
