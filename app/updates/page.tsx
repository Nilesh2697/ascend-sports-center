import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ActivityFeed } from "@/components/activity-feed"
import { UpdatesHighlight } from "@/components/updates-highlight"

export default function UpdatesPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Latest Updates</h1>
            <p className="text-lg text-muted-foreground max-w-2xl text-balance">
              Stay informed about tournaments, events, and important announcements from Ascend Sports Center
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <ActivityFeed />
            </div>
            <div>
              <UpdatesHighlight />
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}
