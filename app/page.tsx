"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Phone, MapPin, Clock, Facebook, Instagram } from "lucide-react"
import Link from "next/link"

export default function ThaiParadisePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center">
        <div className="absolute inset-0">
          <img
            src="/san-clemente-beach-sunset-pier-california-coastal.jpg"
            alt="San Clemente Beach"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          {/* Logo placeholder */}
          <div className="mb-8">
            <img src="/placeholder-wco76.png" alt="Thai Paradise Logo" className="mx-auto h-24 w-auto" />
          </div>

          <h1 className="font-[family-name:var(--font-playfair)] text-5xl md:text-7xl font-bold text-white mb-6 text-balance">
            Thai Paradise
          </h1>

          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed text-pretty">
            For over 10 years, Thai Paradise has been providing Thai entrées to the San Clemente, CA area.
          </p>

          <div className="flex flex-wrap justify-center gap-6 mb-8 max-w-3xl mx-auto">
            {/* DoorDash Button */}
            <Button
              className="bg-red-600 hover:bg-red-700 text-white font-semibold py-4 px-8 text-lg rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-3 min-w-[140px]"
              onClick={() => window.open("#", "_blank")}
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.071 8.409a6.09 6.09 0 0 0-5.396-3.228H.584A.584.584 0 0 0 0 5.765v4.368c0 .323.262.584.584.584h16.5a2.925 2.925 0 0 1 2.925 2.925 2.925 2.925 0 0 1-2.925 2.925H9.178a.584.584 0 0 0-.584.584v4.368c0 .323.262.584.584.584h8.497a6.09 6.09 0 0 0 5.396-3.228 6.09 6.09 0 0 0 0-6.456z" />
              </svg>
              DoorDash
            </Button>

            {/* Uber Eats Button */}
            <Button
              className="bg-black hover:bg-gray-800 text-white font-semibold py-4 px-8 text-lg rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-3 min-w-[140px]"
              onClick={() => window.open("#", "_blank")}
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 2.4c5.302 0 9.6 4.298 9.6 9.6s-4.298 9.6-9.6 9.6S2.4 17.302 2.4 12 6.698 2.4 12 2.4z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              Uber Eats
            </Button>

            {/* Fox Delivery Button */}
            <Button
              className="bg-orange-600 hover:bg-orange-700 text-white font-semibold py-4 px-8 text-lg rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-3 min-w-[140px]"
              onClick={() => window.open("#", "_blank")}
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14,2 14,8 20,8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <polyline points="10,9 9,9 8,9" />
              </svg>
              Fox Delivery
            </Button>
          </div>

          <Link href="/menu">
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground border border-accent/30 font-semibold px-8 py-4 text-lg rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
            >
              View Full Menu
            </Button>
          </Link>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl font-bold text-card-foreground mb-6">
                Authentic Thai Cuisine
              </h2>
              <p className="text-lg text-card-foreground/80 leading-relaxed mb-8">
                Welcome to Thai Paradise, where authentic flavors meet warm hospitality. For over a decade, we've been
                proud to serve the San Clemente community with traditional Thai dishes prepared with the finest
                ingredients and time-honored recipes passed down through generations.
              </p>
              <p className="text-lg text-card-foreground/80 leading-relaxed mb-8">
                Our commitment to authenticity and quality has made us a beloved destination for those seeking genuine
                Thai cuisine in a welcoming atmosphere.
              </p>
            </div>
            <div className="relative">
              <img
                src="/placeholder-dfuu5.png"
                alt="Thai Paradise Restaurant Interior"
                className="rounded-lg shadow-xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl font-bold text-center text-foreground mb-16">
            Visit Us Today
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Location Card */}
            <Card className="bg-card border-border shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-8 text-center">
                <MapPin className="h-12 w-12 text-accent mx-auto mb-4" />
                <h3 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-card-foreground mb-4">
                  Location
                </h3>
                <p className="text-card-foreground/80 leading-relaxed">
                  3551 Camino Mira Costa
                  <br />
                  Suite B<br />
                  San Clemente, CA 92672
                </p>
              </CardContent>
            </Card>

            {/* Phone Card */}
            <Card className="bg-card border-border shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-8 text-center">
                <Phone className="h-12 w-12 text-accent mx-auto mb-4" />
                <h3 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-card-foreground mb-4">
                  Call Us
                </h3>
                <p className="text-card-foreground/80 mb-4">(949) 489-9914</p>
                <Button
                  variant="outline"
                  className="border-accent text-accent hover:bg-accent hover:text-accent-foreground bg-transparent"
                  onClick={() => (window.location.href = "tel:949-489-9914")}
                >
                  Call Now
                </Button>
              </CardContent>
            </Card>

            {/* Hours Card */}
            <Card className="bg-card border-border shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-8 text-center">
                <Clock className="h-12 w-12 text-accent mx-auto mb-4" />
                <h3 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-card-foreground mb-4">
                  Hours
                </h3>
                <div className="text-card-foreground/80 space-y-2">
                  <p>Mon–Thurs: 11 am – 9 pm</p>
                  <p>Friday: 11 am – 9:30 pm</p>
                  <p>Saturday: 5 pm – 10 pm</p>
                  <p className="text-sm text-card-foreground/60 mt-4">Closed Sundays</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
            {/* Restaurant Info */}
            <div>
              <h3 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-foreground mb-4">
                Thai Paradise
              </h3>
              <p className="text-foreground/80 leading-relaxed">
                Authentic Thai cuisine serving San Clemente for over 10 years.
              </p>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Contact</h4>
              <div className="space-y-2 text-foreground/80">
                <p>3551 Camino Mira Costa Suite B</p>
                <p>San Clemente, CA 92672</p>
                <p>(949) 489-9914</p>
              </div>
            </div>

            {/* Social Media */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Follow Us</h4>
              <div className="flex justify-center md:justify-start space-x-4">
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-foreground hover:text-accent hover:bg-foreground/10"
                  onClick={() => window.open("#", "_blank")}
                >
                  <Facebook className="h-5 w-5" />
                  <span className="sr-only">Facebook</span>
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-foreground hover:text-accent hover:bg-foreground/10"
                  onClick={() => window.open("#", "_blank")}
                >
                  <Instagram className="h-5 w-5" />
                  <span className="sr-only">Instagram</span>
                </Button>
              </div>
            </div>
          </div>

          <div className="border-t border-foreground/20 mt-12 pt-8 text-center">
            <p className="text-foreground/60">© 2024 Thai Paradise. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
