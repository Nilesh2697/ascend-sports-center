import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { TournamentDetails } from "@/components/tournament-details"
import { MatchSchedule } from "@/components/match-schedule"

export default function TournamentDetailPage({ params }: { params: { id: string } }) {
  return (
    <main className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <TournamentDetails tournamentId={params.id} />
            </div>
            <div>
              <MatchSchedule tournamentId={params.id} />
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}
