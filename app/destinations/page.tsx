import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const destinations = [
  {
    id: "kerala",
    name: "Kerala",
    description: "God's Own Country",
    location: "South India",
    districts: 14,
    image: "/kerala-backwaters.jpg",
  },
  {
    id: "tamil-nadu",
    name: "Tamil Nadu",
    description: "Land of Temples & Culture",
    location: "South India",
    places: 156,
    image: "/tamil-nadu-temple.jpg",
  },
  {
    id: "karnataka",
    name: "Karnataka",
    description: "Heritage & Natural Beauty",
    location: "South India",
    places: 189,
    image: "/karnataka-hampi.jpg",
  },
]

export default function DestinationsPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">Destinations</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Explore stunning photography from breathtaking locations across South India. Each destination tells a
              unique story through my lens.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {destinations.map((destination) => (
              <Link key={destination.id} href={`/destinations/${destination.id}`}>
                <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300 border-2 hover:border-primary cursor-pointer">
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={destination.image || "/placeholder.svg"}
                      alt={destination.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-60" />
                    <div className="absolute top-4 right-4 bg-background/80 backdrop-blur-sm px-3 py-1 rounded-full text-sm">
                      {destination.id === "kerala"
                        ? `${destination.districts} districts`
                        : `${destination.places} places`}
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
                      {destination.name}
                    </h3>
                    <p className="text-muted-foreground mb-3">{destination.description}</p>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <MapPin size={16} className="mr-1" />
                      {destination.location}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
