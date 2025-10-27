"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { useState } from "react"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">A</span>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-bold text-primary">Ascend</h1>
                <p className="text-xs text-muted-foreground">Where the game rises</p>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-foreground hover:text-primary transition-colors">
              Home
            </Link>
            <Link href="/bookings" className="text-foreground hover:text-primary transition-colors">
              Book Turf
            </Link>
            <Link href="/tournaments" className="text-foreground hover:text-primary transition-colors">
              Tournaments
            </Link>
            <Link href="/updates" className="text-foreground hover:text-primary transition-colors">
              Updates
            </Link>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button asChild className="bg-primary hover:bg-primary/90">
              <Link href="/bookings">Book Now</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden mt-4 flex flex-col gap-4 pb-4">
            <Link href="/" className="text-foreground hover:text-primary transition-colors">
              Home
            </Link>
            <Link href="/bookings" className="text-foreground hover:text-primary transition-colors">
              Book Turf
            </Link>
            <Link href="/tournaments" className="text-foreground hover:text-primary transition-colors">
              Tournaments
            </Link>
            <Link href="/updates" className="text-foreground hover:text-primary transition-colors">
              Updates
            </Link>
            <Button asChild className="bg-primary hover:bg-primary/90 w-full">
              <Link href="/bookings">Book Now</Link>
            </Button>
          </nav>
        )}
      </div>
    </header>
  )
}
