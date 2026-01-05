import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, MapPin, Camera } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const districtPlaces: Record<string, any> = {
  thiruvananthapuram: {
    name: "Thiruvananthapuram",
    description: "Capital City with Beaches & Temples",
    heroImage: "/kerala-kovalam-beach.jpg",
    places: [
      {
        id: "kovalam-beach",
        name: "Kovalam Beach",
        description: "Crescent-shaped beach paradise",
        photos: 24,
        image: "/kerala-kovalam-beach.jpg",
      },
      {
        id: "padmanabhaswamy-temple",
        name: "Padmanabhaswamy Temple",
        description: "Ancient Vishnu temple",
        photos: 18,
        image: "/kerala-padmanabhaswamy-temple.jpg",
      },
      {
        id: "veli-tourist-village",
        name: "Veli Tourist Village",
        description: "Lagoon meets the sea",
        photos: 15,
        image: "/kerala-veli.jpg",
      },
      {
        id: "ponmudi",
        name: "Ponmudi",
        description: "Golden Peak hill station",
        photos: 20,
        image: "/kerala-ponmudi-hills.jpg",
      },
      {
        id: "shanghumukham-beach",
        name: "Shanghumukham Beach",
        description: "Sunset beach with sculptures",
        photos: 12,
        image: "/kerala-shanghumukham.jpg",
      },
      {
        id: "napier-museum",
        name: "Napier Museum",
        description: "Indo-Saracenic architecture",
        photos: 16,
        image: "/kerala-napier-museum.jpg",
      },
    ],
  },
  kollam: {
    name: "Kollam",
    description: "Gateway to Backwaters",
    heroImage: "/kerala-ashtamudi-lake.jpg",
    places: [
      {
        id: "ashtamudi-lake",
        name: "Ashtamudi Lake",
        description: "Eight-armed backwater lake",
        photos: 28,
        image: "/kerala-ashtamudi-lake.jpg",
      },
      {
        id: "thangassery",
        name: "Thangassery",
        description: "Historic lighthouse & beach",
        photos: 14,
        image: "/kerala-thangassery.jpg",
      },
      {
        id: "palaruvi-waterfalls",
        name: "Palaruvi Waterfalls",
        description: "Stream of milk waterfall",
        photos: 22,
        image: "/kerala-palaruvi-falls.jpg",
      },
      {
        id: "kollam-beach",
        name: "Kollam Beach",
        description: "Serene coastal stretch",
        photos: 10,
        image: "/kerala-kollam-beach.jpg",
      },
    ],
  },
  alappuzha: {
    name: "Alappuzha",
    description: "Venice of the East",
    heroImage: "/kerala-alappuzha-backwaters.jpg",
    places: [
      {
        id: "alappuzha-backwaters",
        name: "Alappuzha Backwaters",
        description: "Iconic houseboat cruises",
        photos: 35,
        image: "/kerala-alappuzha-backwaters.jpg",
      },
      {
        id: "marari-beach",
        name: "Marari Beach",
        description: "Pristine sandy shores",
        photos: 18,
        image: "/kerala-marari-beach.jpg",
      },
      {
        id: "kumarakom",
        name: "Kumarakom",
        description: "Bird sanctuary & backwaters",
        photos: 26,
        image: "/kerala-kumarakom.jpg",
      },
      {
        id: "alleppey-beach",
        name: "Alleppey Beach",
        description: "Historic pier & sunset views",
        photos: 16,
        image: "/kerala-alleppey-beach.jpg",
      },
    ],
  },
  idukki: {
    name: "Idukki",
    description: "Hill Station Paradise",
    heroImage: "/kerala-munnar-tea-gardens.jpg",
    places: [
      {
        id: "munnar",
        name: "Munnar",
        description: "Tea garden capital",
        photos: 42,
        image: "/kerala-munnar-tea-gardens.jpg",
      },
      {
        id: "idukki-dam",
        name: "Idukki Dam",
        description: "Asia's largest arch dam",
        photos: 20,
        image: "/kerala-idukki-dam.jpg",
      },
      {
        id: "thekkady",
        name: "Thekkady",
        description: "Periyar wildlife sanctuary",
        photos: 30,
        image: "/kerala-thekkady.jpg",
      },
      {
        id: "vagamon",
        name: "Vagamon",
        description: "Meadows & pine forests",
        photos: 24,
        image: "/kerala-vagamon.jpg",
      },
    ],
  },
  ernakulam: {
    name: "Ernakulam",
    description: "Commercial Capital",
    heroImage: "/kerala-fort-kochi.jpg",
    places: [
      {
        id: "fort-kochi",
        name: "Fort Kochi",
        description: "Colonial heritage & art",
        photos: 38,
        image: "/kerala-fort-kochi.jpg",
      },
      {
        id: "marine-drive",
        name: "Marine Drive",
        description: "Waterfront promenade",
        photos: 22,
        image: "/kerala-marine-drive.jpg",
      },
      {
        id: "mattancherry-palace",
        name: "Mattancherry Palace",
        description: "Dutch Palace with murals",
        photos: 16,
        image: "/kerala-mattancherry-palace.jpg",
      },
      {
        id: "cherai-beach",
        name: "Cherai Beach",
        description: "Golden sand beach",
        photos: 20,
        image: "/kerala-cherai-beach.jpg",
      },
    ],
  },
  wayanad: {
    name: "Wayanad",
    description: "Green Paradise",
    heroImage: "/kerala-chembra-peak.jpg",
    places: [
      {
        id: "chembra-peak",
        name: "Chembra Peak",
        description: "Heart-shaped lake trek",
        photos: 28,
        image: "/kerala-chembra-peak.jpg",
      },
      {
        id: "edakkal-caves",
        name: "Edakkal Caves",
        description: "Ancient rock carvings",
        photos: 18,
        image: "/kerala-edakkal-caves.jpg",
      },
      {
        id: "soochipara-falls",
        name: "Soochipara Falls",
        description: "Three-tier waterfall",
        photos: 24,
        image: "/kerala-soochipara-falls.jpg",
      },
      {
        id: "banasura-dam",
        name: "Banasura Sagar Dam",
        description: "Largest earthen dam",
        photos: 20,
        image: "/kerala-banasura-dam.jpg",
      },
    ],
  },
  kozhikode: {
    name: "Kozhikode",
    description: "City of Spices",
    heroImage: "/kerala-kozhikode-beach.jpg",
    places: [
      {
        id: "kozhikode-beach",
        name: "Kozhikode Beach",
        description: "Historic spice trading port",
        photos: 18,
        image: "/kerala-kozhikode-beach.jpg",
      },
      {
        id: "kappad-beach",
        name: "Kappad Beach",
        description: "Where Vasco da Gama landed",
        photos: 14,
        image: "/kerala-kappad.jpg",
      },
      {
        id: "beypore",
        name: "Beypore",
        description: "Shipbuilding heritage",
        photos: 16,
        image: "/kerala-beypore.jpg",
      },
    ],
  },
}

export default function DistrictPage({ params }: { params: { district: string } }) {
  const district = districtPlaces[params.district] || districtPlaces.thiruvananthapuram

  return (
    <div className="min-h-screen">
      <Navigation />

      <section className="relative h-screen flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={district.heroImage || "/placeholder.svg"}
            alt={district.name}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/50 to-background" />
        </div>

        <div className="relative z-10 w-full pb-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <Button variant="ghost" asChild className="mb-8 bg-background/20 backdrop-blur-sm hover:bg-background/30">
              <Link href="/destinations/kerala">
                <ArrowLeft className="mr-2" size={20} />
                Back to Kerala
              </Link>
            </Button>

            <div className="max-w-3xl">
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 text-balance">{district.name}</h1>
              <p className="text-xl md:text-2xl mb-6 leading-relaxed">{district.description}</p>
              <div className="flex items-center gap-2 text-lg">
                <MapPin size={20} className="text-primary" />
                <span>Kerala, India</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-6">Popular Places</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {district.places.map((place: any) => (
              <Link key={place.id} href={`/destinations/kerala/${params.district}/${place.id}`}>
                <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300 border-2 hover:border-primary cursor-pointer">
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={place.image || "/placeholder.svg"}
                      alt={place.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-60" />
                    <div className="absolute top-4 right-4 bg-background/80 backdrop-blur-sm px-3 py-1 rounded-full text-sm flex items-center gap-1">
                      <Camera size={14} />
                      {place.photos}
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{place.name}</h3>
                    <p className="text-muted-foreground text-sm">{place.description}</p>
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
