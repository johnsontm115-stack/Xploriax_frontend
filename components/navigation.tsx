"use client"

import Link from "next/link"
import { Menu, X } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-2xl font-bold tracking-tight">
            wanderlust<span className="text-primary">.</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm hover:text-primary transition-colors">
              Home
            </Link>
            <Link href="/destinations" className="text-sm hover:text-primary transition-colors">
              Destinations
            </Link>
            <Link href="/gallery" className="text-sm hover:text-primary transition-colors">
              Gallery
            </Link>
            <Link href="/moments" className="text-sm hover:text-primary transition-colors">
              Moments
            </Link>
            <Button size="sm" className="ml-4">
              Contact
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden" aria-label="Toggle menu">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-4">
            <Link
              href="/"
              className="block text-sm hover:text-primary transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/destinations"
              className="block text-sm hover:text-primary transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Destinations
            </Link>
            <Link
              href="/gallery"
              className="block text-sm hover:text-primary transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Gallery
            </Link>
            <Link
              href="/moments"
              className="block text-sm hover:text-primary transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Moments
            </Link>
            <Button size="sm" className="w-full">
              Contact
            </Button>
          </div>
        )}
      </div>
    </nav>
  )
}
