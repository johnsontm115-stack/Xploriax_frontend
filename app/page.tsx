import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ArrowRight, Camera, Globe, Heart } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/epic-mountain-landscape-at-sunset.jpg"
            alt="Hero background"
            fill
            className="object-cover opacity-50"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 text-balance">
            Explore the World
            <br />
            Through My Lens
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 text-balance max-w-2xl mx-auto leading-relaxed">
            Discover breathtaking destinations, stunning landscapes, and unforgettable moments captured across the globe
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/destinations">
                View Destinations <ArrowRight className="ml-2" size={20} />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/gallery">Browse Gallery</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Stats */}
      <section className="py-16 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="flex justify-center mb-4">
                <Globe className="text-primary" size={40} />
              </div>
              <h3 className="text-4xl font-bold mb-2">42+</h3>
              <p className="text-muted-foreground">Countries Explored</p>
            </div>
            <div>
              <div className="flex justify-center mb-4">
                <Camera className="text-primary" size={40} />
              </div>
              <h3 className="text-4xl font-bold mb-2">10K+</h3>
              <p className="text-muted-foreground">Photos Captured</p>
            </div>
            <div>
              <div className="flex justify-center mb-4">
                <Heart className="text-primary" size={40} />
              </div>
              <h3 className="text-4xl font-bold mb-2">500K+</h3>
              <p className="text-muted-foreground">Moments Shared</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Destinations Preview */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Featured Destinations</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
              From mountain peaks to ocean shores, discover the most captivating places on Earth
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Link href="/destinations/iceland" className="group relative h-96 rounded-xl overflow-hidden">
              <Image
                src="/iceland-northern-lights.png"
                alt="Iceland"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6">
                <h3 className="text-2xl font-bold mb-2">Iceland</h3>
                <p className="text-sm text-muted-foreground">Land of Fire & Ice</p>
              </div>
            </Link>

            <Link href="/destinations/japan" className="group relative h-96 rounded-xl overflow-hidden">
              <Image
                src="/japan-mount-fuji-cherry-blossoms.jpg"
                alt="Japan"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6">
                <h3 className="text-2xl font-bold mb-2">Japan</h3>
                <p className="text-sm text-muted-foreground">Ancient Traditions Meet Modernity</p>
              </div>
            </Link>

            <Link href="/destinations/patagonia" className="group relative h-96 rounded-xl overflow-hidden">
              <Image
                src="/patagonia-mountains-dramatic-landscape.jpg"
                alt="Patagonia"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6">
                <h3 className="text-2xl font-bold mb-2">Patagonia</h3>
                <p className="text-sm text-muted-foreground">Untamed Wilderness</p>
              </div>
            </Link>
          </div>

          <div className="text-center">
            <Button variant="outline" size="lg" asChild>
              <Link href="/destinations">
                View All Destinations <ArrowRight className="ml-2" size={20} />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Recent Moments */}
      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Recent Moments</h2>
            <p className="text-muted-foreground text-lg">Snapshots from my latest adventures</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="relative aspect-square rounded-lg overflow-hidden group cursor-pointer">
                <Image
                  src={`/travel-moment-.jpg?height=400&width=400&query=travel moment ${i}`}
                  alt={`Moment ${i}`}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button variant="outline" size="lg" asChild>
              <Link href="/moments">
                View All Moments <ArrowRight className="ml-2" size={20} />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
