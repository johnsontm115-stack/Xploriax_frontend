"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

const categories = ["All", "Landscapes", "Wildlife", "Cities", "People", "Architecture"]

const galleryImages = [
  { id: 1, category: "Landscapes", url: "/placeholder.svg?height=600&width=800", title: "Mountain Majesty" },
  { id: 2, category: "Cities", url: "/placeholder.svg?height=600&width=800", title: "Tokyo Nights" },
  { id: 3, category: "Wildlife", url: "/placeholder.svg?height=600&width=800", title: "Safari Moment" },
  { id: 4, category: "Landscapes", url: "/placeholder.svg?height=600&width=800", title: "Aurora Magic" },
  { id: 5, category: "Architecture", url: "/placeholder.svg?height=600&width=800", title: "Ancient Temple" },
  { id: 6, category: "People", url: "/placeholder.svg?height=600&width=800", title: "Local Culture" },
  { id: 7, category: "Landscapes", url: "/placeholder.svg?height=600&width=800", title: "Ocean Waves" },
  { id: 8, category: "Cities", url: "/placeholder.svg?height=600&width=800", title: "European Charm" },
  { id: 9, category: "Wildlife", url: "/placeholder.svg?height=600&width=800", title: "In Flight" },
  { id: 10, category: "Architecture", url: "/placeholder.svg?height=600&width=800", title: "Modern Lines" },
  { id: 11, category: "Landscapes", url: "/placeholder.svg?height=600&width=800", title: "Desert Dreams" },
  { id: 12, category: "People", url: "/placeholder.svg?height=600&width=800", title: "Street Life" },
]

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("All")

  const filteredImages =
    selectedCategory === "All" ? galleryImages : galleryImages.filter((img) => img.category === selectedCategory)

  return (
    <div className="min-h-screen">
      <Navigation />

      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Gallery</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              A curated collection of my favorite shots from around the world
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Masonry Grid */}
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredImages.map((image) => (
              <div
                key={image.id}
                className="break-inside-avoid group relative rounded-xl overflow-hidden cursor-pointer"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={image.url || "/placeholder.svg"}
                    alt={image.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <h3 className="text-lg font-semibold">{image.title}</h3>
                    <p className="text-sm text-muted-foreground">{image.category}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
