import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, MessageCircle } from "lucide-react"
import Image from "next/image"

const moments = [
  {
    id: 1,
    image: "/placeholder.svg?height=500&width=500",
    caption: "Golden hour at its finest. Nothing beats watching the sunrise from a mountain peak.",
    location: "Swiss Alps",
    likes: 1243,
    comments: 56,
    date: "2 days ago",
  },
  {
    id: 2,
    image: "/placeholder.svg?height=500&width=500",
    caption: "The best food is always found in the streets. This local vendor made the most incredible dumplings.",
    location: "Bangkok, Thailand",
    likes: 892,
    comments: 34,
    date: "5 days ago",
  },
  {
    id: 3,
    image: "/placeholder.svg?height=500&width=500",
    caption: "Catching waves and watching sunsets. Life doesn't get much better than this.",
    location: "Bali, Indonesia",
    likes: 2156,
    comments: 89,
    date: "1 week ago",
  },
  {
    id: 4,
    image: "/placeholder.svg?height=500&width=500",
    caption: "An unforgettable encounter with these gentle giants in their natural habitat.",
    location: "Kruger National Park",
    likes: 1876,
    comments: 67,
    date: "1 week ago",
  },
  {
    id: 5,
    image: "/placeholder.svg?height=500&width=500",
    caption: "The city that never sleeps. There's magic in these neon-lit streets.",
    location: "Tokyo, Japan",
    likes: 1532,
    comments: 45,
    date: "2 weeks ago",
  },
  {
    id: 6,
    image: "/placeholder.svg?height=500&width=500",
    caption: "Camping under a billion stars in the Sahara. No city lights, just pure nature.",
    location: "Sahara Desert, Morocco",
    likes: 2847,
    comments: 123,
    date: "2 weeks ago",
  },
  {
    id: 7,
    image: "/placeholder.svg?height=500&width=500",
    caption: "Ancient wisdom preserved in stone. The detail in this temple is absolutely breathtaking.",
    location: "Angkor Wat, Cambodia",
    likes: 1654,
    comments: 72,
    date: "3 weeks ago",
  },
  {
    id: 8,
    image: "/placeholder.svg?height=500&width=500",
    caption: "The power and beauty of nature in one frame. This waterfall was absolutely thunderous.",
    location: "Iceland",
    likes: 2234,
    comments: 91,
    date: "3 weeks ago",
  },
]

export default function MomentsPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <main className="pt-24 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Moments</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Quick snapshots and stories from my travels. The moments that made me smile, think, or simply stop and
              stare.
            </p>
          </div>

          <div className="space-y-8">
            {moments.map((moment) => (
              <Card key={moment.id} className="overflow-hidden">
                <div className="relative aspect-square max-h-[600px]">
                  <Image src={moment.image || "/placeholder.svg"} alt={moment.caption} fill className="object-cover" />
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <button className="flex items-center gap-2 hover:text-primary transition-colors">
                      <Heart size={24} />
                      <span className="font-semibold">{moment.likes.toLocaleString()}</span>
                    </button>
                    <button className="flex items-center gap-2 hover:text-primary transition-colors">
                      <MessageCircle size={24} />
                      <span className="font-semibold">{moment.comments}</span>
                    </button>
                  </div>
                  <p className="text-foreground mb-2 leading-relaxed">{moment.caption}</p>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span className="font-medium text-primary">{moment.location}</span>
                    <span>{moment.date}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
