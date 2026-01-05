import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ArrowLeft, MapPin, Calendar, Camera } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const placePhotos: Record<string, any> = {
  "kovalam-beach": {
    name: "Kovalam Beach",
    district: "Thiruvananthapuram",
    description:
      "A crescent-shaped beach paradise with three adjacent beaches - Lighthouse Beach, Hawah Beach, and Samudra Beach.",
    visitDate: "December 2024",
    photos: [
      { id: 1, url: "/kerala-kovalam-lighthouse.jpg", title: "Iconic Lighthouse View" },
      { id: 2, url: "/kerala-kovalam-sunset.jpg", title: "Golden Sunset" },
      { id: 3, url: "/kerala-kovalam-waves.jpg", title: "Crashing Waves" },
      { id: 4, url: "/kerala-kovalam-palms.jpg", title: "Palm Trees Swaying" },
      { id: 5, url: "/kerala-kovalam-beach-morning.jpg", title: "Morning Serenity" },
      { id: 6, url: "/kerala-kovalam-boats.jpg", title: "Fishing Boats" },
      { id: 7, url: "/kerala-kovalam-aerial.jpg", title: "Aerial Beach View" },
      { id: 8, url: "/kerala-kovalam-shore.jpg", title: "Pristine Shoreline" },
    ],
  },
  munnar: {
    name: "Munnar",
    district: "Idukki",
    description:
      "A picturesque hill station famous for sprawling tea plantations, misty mountains, and pleasant weather.",
    visitDate: "January 2025",
    photos: [
      { id: 1, url: "/kerala-munnar-tea-estate.jpg", title: "Tea Estate Landscape" },
      { id: 2, url: "/kerala-munnar-mist.jpg", title: "Misty Mountains" },
      { id: 3, url: "/kerala-munnar-workers.jpg", title: "Tea Pickers at Work" },
      { id: 4, url: "/kerala-munnar-valley.jpg", title: "Valley Views" },
      { id: 5, url: "/kerala-munnar-sunrise.jpg", title: "Sunrise over Hills" },
      { id: 6, url: "/kerala-munnar-tea-closeup.jpg", title: "Tea Leaves Close-up" },
      { id: 7, url: "/kerala-munnar-road.jpg", title: "Winding Roads" },
      { id: 8, url: "/kerala-munnar-clouds.jpg", title: "Above the Clouds" },
      { id: 9, url: "/kerala-munnar-waterfall.jpg", title: "Hidden Waterfall" },
      { id: 10, url: "/kerala-munnar-town.jpg", title: "Munnar Town View" },
    ],
  },
  "alappuzha-backwaters": {
    name: "Alappuzha Backwaters",
    district: "Alappuzha",
    description:
      "The iconic backwaters of Kerala, best explored on traditional houseboats floating through palm-fringed canals.",
    visitDate: "November 2024",
    photos: [
      { id: 1, url: "/kerala-houseboat-sunset.jpg", title: "Houseboat at Sunset" },
      { id: 2, url: "/kerala-backwater-palms.jpg", title: "Palm-lined Waterways" },
      { id: 3, url: "/kerala-canoe-backwaters.jpg", title: "Traditional Canoe" },
      { id: 4, url: "/kerala-backwater-village.jpg", title: "Village Life" },
      { id: 5, url: "/kerala-houseboat-interior.jpg", title: "Houseboat Luxury" },
      { id: 6, url: "/kerala-backwater-birds.jpg", title: "Birds in Flight" },
      { id: 7, url: "/kerala-backwater-reflection.jpg", title: "Mirror Reflections" },
      { id: 8, url: "/kerala-backwater-fisherman.jpg", title: "Local Fisherman" },
    ],
  },
  "fort-kochi": {
    name: "Fort Kochi",
    district: "Ernakulam",
    description:
      "A historic neighborhood showcasing colonial architecture, art galleries, and the famous Chinese fishing nets.",
    visitDate: "October 2024",
    photos: [
      { id: 1, url: "/kerala-chinese-fishing-nets.jpg", title: "Chinese Fishing Nets" },
      { id: 2, url: "/kerala-fort-kochi-street.jpg", title: "Colonial Street Art" },
      { id: 3, url: "/kerala-kochi-church.jpg", title: "St. Francis Church" },
      { id: 4, url: "/kerala-kochi-sunset-nets.jpg", title: "Nets at Dusk" },
      { id: 5, url: "/kerala-kochi-art-gallery.jpg", title: "Contemporary Art" },
      { id: 6, url: "/kerala-kochi-cafe.jpg", title: "Quaint Cafes" },
      { id: 7, url: "/kerala-kochi-spice-market.jpg", title: "Spice Market" },
      { id: 8, url: "/kerala-kochi-heritage.jpg", title: "Heritage Buildings" },
    ],
  },
}

export default function PlacePage({ params }: { params: { district: string; place: string } }) {
  const place = placePhotos[params.place] || {
    name: "Scenic Location",
    district: params.district,
    description: "Discover the beauty of this amazing place in Kerala.",
    visitDate: "2024",
    photos: Array.from({ length: 8 }, (_, i) => ({
      id: i + 1,
      url: `/placeholder.svg?height=800&width=1200&query=kerala ${params.place.replace(/-/g, " ")} photo ${i + 1}`,
      title: `View ${i + 1}`,
    })),
  }

  return (
    <div className="min-h-screen">
      <Navigation />

      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Button variant="ghost" asChild className="mb-8">
            <Link href={`/destinations/kerala/${params.district}`}>
              <ArrowLeft className="mr-2" size={20} />
              Back to {place.district}
            </Link>
          </Button>

          <div className="mb-12">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">{place.name}</h1>
            <p className="text-xl text-muted-foreground mb-6">{place.description}</p>

            <div className="flex flex-wrap gap-6 text-sm">
              <div className="flex items-center gap-2">
                <MapPin size={18} className="text-primary" />
                <span>{place.district}, Kerala</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={18} className="text-primary" />
                <span>{place.visitDate}</span>
              </div>
              <div className="flex items-center gap-2">
                <Camera size={18} className="text-primary" />
                <span>{place.photos.length} Photos</span>
              </div>
            </div>
          </div>

          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-8">Photo Gallery</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {place.photos.map((photo: any) => (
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
