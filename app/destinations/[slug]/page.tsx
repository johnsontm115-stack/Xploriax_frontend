import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ArrowLeft, MapPin, Calendar, Camera } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const destinationData: Record<string, any> = {
  iceland: {
    name: "Iceland",
    description: "Land of Fire & Ice",
    location: "North Atlantic",
    visitDate: "September 2024",
    about:
      "Iceland is a Nordic island country known for its dramatic volcanic landscape, geysers, hot springs, and lava fields. The country offers some of the most spectacular natural phenomena including the Northern Lights and the midnight sun.",
    photos: [
      { id: 1, url: "/iceland-northern-lights-aurora.png", title: "Aurora Dance" },
      { id: 2, url: "/iceland-waterfall-landscape.jpg", title: "Majestic Falls" },
      { id: 3, url: "/iceland-glacier-blue-ice.jpg", title: "Glacier Blue" },
      { id: 4, url: "/iceland-geothermal-pool.jpg", title: "Geothermal Wonder" },
      { id: 5, url: "/iceland-black-sand-beach.jpg", title: "Black Sand Beach" },
      { id: 6, url: "/iceland-volcanic-landscape.jpg", title: "Volcanic Vista" },
      { id: 7, url: "/iceland-mountain-sunset.jpg", title: "Mountain Majesty" },
      { id: 8, url: "/iceland-ice-cave.jpg", title: "Crystal Ice Cave" },
    ],
  },
  japan: {
    name: "Japan",
    description: "Ancient Traditions Meet Modernity",
    location: "East Asia",
    visitDate: "April 2024",
    about:
      "A fascinating blend of ancient traditions and cutting-edge technology, Japan offers stunning landscapes from Mount Fuji to cherry blossom gardens, alongside vibrant cities and serene temples.",
    photos: [
      { id: 1, url: "/japan-mount-fuji-cherry-blossoms.jpg", title: "Fuji & Sakura" },
      { id: 2, url: "/japan-kyoto-temple.jpg", title: "Ancient Temple" },
      { id: 3, url: "/japan-tokyo-neon-streets.jpg", title: "Tokyo Nights" },
      { id: 4, url: "/japan-bamboo-forest.jpg", title: "Bamboo Grove" },
      { id: 5, url: "/placeholder.svg?height=800&width=1200", title: "Zen Garden" },
      { id: 6, url: "/placeholder.svg?height=800&width=1200", title: "Sacred Gate" },
    ],
  },
  patagonia: {
    name: "Patagonia",
    description: "Untamed Wilderness",
    location: "South America",
    visitDate: "January 2024",
    about:
      "Patagonia is a remote region at the southern tip of South America, shared by Argentina and Chile. Known for its dramatic mountains, glaciers, and pristine wilderness areas.",
    photos: [
      { id: 1, url: "/placeholder.svg?height=800&width=1200", title: "Torres del Paine" },
      { id: 2, url: "/placeholder.svg?height=800&width=1200", title: "Perito Moreno" },
      { id: 3, url: "/placeholder.svg?height=800&width=1200", title: "Mountain Lake" },
      { id: 4, url: "/placeholder.svg?height=800&width=1200", title: "Wild Guanacos" },
      { id: 5, url: "/placeholder.svg?height=800&width=1200", title: "Golden Hour" },
      { id: 6, url: "/placeholder.svg?height=800&width=1200", title: "Trail Views" },
    ],
  },
}

export default function DestinationDetailPage({ params }: { params: { slug: string } }) {
  const destination = destinationData[params.slug] || destinationData.iceland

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

          {/* Hero Section */}
          <div className="mb-12">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">{destination.name}</h1>
            <p className="text-xl text-muted-foreground mb-6">{destination.description}</p>

            <div className="flex flex-wrap gap-6 text-sm">
              <div className="flex items-center gap-2">
                <MapPin size={18} className="text-primary" />
                <span>{destination.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={18} className="text-primary" />
                <span>{destination.visitDate}</span>
              </div>
              <div className="flex items-center gap-2">
                <Camera size={18} className="text-primary" />
                <span>{destination.photos.length} Photos</span>
              </div>
            </div>
          </div>

          {/* About Section */}
          <div className="mb-16 max-w-3xl">
            <h2 className="text-2xl font-bold mb-4">About {destination.name}</h2>
            <p className="text-muted-foreground leading-relaxed">{destination.about}</p>
          </div>

          {/* Photo Grid */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-8">Photo Gallery</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {destination.photos.map((photo: any) => (
                <div key={photo.id} className="group relative aspect-[4/3] rounded-xl overflow-hidden">
                  <Image
                    src={photo.url || "/placeholder.svg"}
                    alt={photo.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <h3 className="text-lg font-semibold">{photo.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
