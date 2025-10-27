import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CheckCircle } from "lucide-react"

export default function SignUpSuccessPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 flex items-center justify-center py-12 bg-background">
        <div className="w-full max-w-md px-4">
          <Card className="border-border text-center">
            <CardHeader>
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
              </div>
              <CardTitle className="text-3xl">Account Created!</CardTitle>
              <CardDescription>Welcome to Ascend Sports Center</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-left space-y-3">
                <p className="text-muted-foreground">
                  Your account has been successfully created. Please check your email to verify your account.
                </p>
                <p className="text-sm text-muted-foreground">
                  Once verified, you can log in and start booking turf slots and registering for tournaments.
                </p>
              </div>

              <div className="space-y-3">
                <Button asChild className="w-full bg-primary hover:bg-primary/90">
                  <Link href="/auth/login">Go to Login</Link>
                </Button>
                <Button asChild variant="outline" className="w-full bg-transparent">
                  <Link href="/">Back to Home</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      <Footer />
    </main>
  )
}
