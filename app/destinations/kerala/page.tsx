import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const districts = [
  {
    id: "thiruvananthapuram",
    name: "Thiruvananthapuram",
    description: "Capital City with Beaches & Temples",
    places: 12,
    image: "/kerala-thiruvananthapuram.jpg",
  },
  {
    id: "kollam",
    name: "Kollam",
    description: "Gateway to Backwaters",
    places: 8,
    image: "/kerala-kollam-backwaters.jpg",
  },
  {
    id: "pathanamthitta",
    name: "Pathanamthitta",
    description: "Land of Pilgrimage",
    places: 7,
    image: "/kerala-pathanamthitta.jpg",
  },
  {
    id: "alappuzha",
    name: "Alappuzha",
    description: "Venice of the East",
    places: 10,
    image: "/kerala-alappuzha-houseboat.jpg",
  },
  {
    id: "kottayam",
    name: "Kottayam",
    description: "Land of Letters & Latex",
    places: 9,
    image: "/kerala-kottayam.jpg",
  },
  {
    id: "idukki",
    name: "Idukki",
    description: "Hill Station Paradise",
    places: 11,
    image: "/kerala-idukki-hills.jpg",
  },
  {
    id: "ernakulam",
    name: "Ernakulam",
    description: "Commercial Capital",
    places: 15,
    image: "/kerala-ernakulam-kochi.jpg",
  },
  {
    id: "thrissur",
    name: "Thrissur",
    description: "Cultural Capital of Kerala",
    places: 13,
    image: "/kerala-thrissur.jpg",
  },
  {
    id: "palakkad",
    name: "Palakkad",
    description: "Gateway to Kerala",
    places: 10,
    image: "/kerala-palakkad.jpg",
  },
  {
    id: "malappuram",
    name: "Malappuram",
    description: "Land of Festivals",
    places: 8,
    image: "/kerala-malappuram.jpg",
  },
  {
    id: "kozhikode",
    name: "Kozhikode",
    description: "City of Spices",
    places: 12,
    image: "/kerala-kozhikode-beach.jpg",
  },
  {
    id: "wayanad",
    name: "Wayanad",
    description: "Green Paradise",
    places: 14,
    image: "/kerala-wayanad-tea-plantation.jpg",
  },
  {
    id: "kannur",
    name: "Kannur",
    description: "Land of Looms & Lores",
    places: 9,
    image: "/kerala-kannur.jpg",
  },
  {
    id: "kasaragod",
    name: "Kasaragod",
    description: "Land of Forts & Hills",
    places: 7,
    image: "/kerala-kasaragod.jpg",
  },
]

export default function KeralaPage() {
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
            <h1 className="text-5xl md:text-6xl font-bold mb-4">Kerala</h1>
            <p className="text-xl text-muted-foreground mb-6">God's Own Country</p>
            <p className="text-muted-foreground leading-relaxed max-w-3xl">
              Kerala is a tropical paradise on India's southwestern coast, known for its palm-lined beaches, tranquil
              backwaters, lush hill stations, and vibrant culture. Explore all 14 districts and discover the diverse
              beauty of this enchanting state.
            </p>
          </div>

          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-6">Explore Districts</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {districts.map((district) => (
              <Link key={district.id} href={`/destinations/kerala/${district.id}`}>
                <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300 border-2 hover:border-primary cursor-pointer">
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={district.image || "/placeholder.svg"}
                      alt={district.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-60" />
                    <div className="absolute top-4 right-4 bg-background/80 backdrop-blur-sm px-3 py-1 rounded-full text-sm">
                      {district.places} places
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                      {district.name}
                    </h3>
                    <p className="text-muted-foreground text-sm">{district.description}</p>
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
