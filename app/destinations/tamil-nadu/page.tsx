import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function TamilNaduPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Button variant="ghost" asChild className="mb-8">
            <Link href="/destinations">
              <ArrowLeft className="mr-2" size={20} />
              Back to Destinations
            </Link>
          </Button>

          <div className="mb-12">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">Tamil Nadu</h1>
            <p className="text-xl text-muted-foreground mb-6">Land of Temples & Culture</p>
            <p className="text-muted-foreground leading-relaxed max-w-3xl">
              Tamil Nadu is renowned for its magnificent temples, rich cultural heritage, classical dance forms, and
              diverse landscapes from coastal beaches to hill stations. Coming soon with detailed places and photo
              galleries.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
