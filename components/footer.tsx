"use client"

import Link from "next/link"
import { Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="w-full bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-bold mb-4">Ascend Sports Center</h3>
            <p className="text-primary-foreground/80">
              Your premier destination for football turf bookings and exciting tournaments. Where the game rises!
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/bookings"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Book Turf
                </Link>
              </li>
              <li>
                <Link
                  href="/tournaments"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Tournaments
                </Link>
              </li>
              <li>
                <Link
                  href="/updates"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Updates
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Phone size={18} />
                <span className="text-primary-foreground/80">8149279959 / 7972039878</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin size={18} className="mt-1" />
                <span className="text-primary-foreground/80">Near Pan Card Baner, Right Beside Aurelia Society</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center text-primary-foreground/60">
          <p>&copy; 2025 Ascend Sports Center. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
