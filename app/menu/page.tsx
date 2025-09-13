"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowLeft, ZoomIn, ZoomOut, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function MenuPage() {
  const flipbookRef = useRef<HTMLDivElement>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(8) // Assuming 8 pages for demo
  const [zoom, setZoom] = useState(1)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false)
      initializeFlipbook()
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  const initializeFlipbook = () => {
    // Initialize flipbook functionality
    if (flipbookRef.current) {
      // Add flipbook initialization logic here
      console.log("[v0] Flipbook initialized")
    }
  }

  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1)
    }
  }

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1)
    }
  }

  const zoomIn = () => {
    setZoom(Math.min(zoom + 0.2, 2))
  }

  const zoomOut = () => {
    setZoom(Math.max(zoom - 0.2, 0.5))
  }

  const resetZoom = () => {
    setZoom(1)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-900">
      {/* Header */}
      <header className="bg-black/20 backdrop-blur-sm border-b border-white/10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 text-white hover:text-accent transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Back to Home</span>
            </Link>
            <h1 className="text-2xl font-bold text-white">Thai Paradise Menu</h1>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={zoomOut}
                className="bg-white/10 border-white/20 text-white hover:bg-white/20"
              >
                <ZoomOut className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={resetZoom}
                className="bg-white/10 border-white/20 text-white hover:bg-white/20"
              >
                <RotateCcw className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={zoomIn}
                className="bg-white/10 border-white/20 text-white hover:bg-white/20"
              >
                <ZoomIn className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {isLoading ? (
          <div className="flex items-center justify-center min-h-[600px]">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto mb-4"></div>
              <p className="text-white text-lg">Loading menu...</p>
            </div>
          </div>
        ) : (
          <div className="max-w-6xl mx-auto">
            {/* Flipbook Container */}
            <div
              ref={flipbookRef}
              className="relative bg-white rounded-lg shadow-2xl overflow-hidden"
              style={{ transform: `scale(${zoom})`, transformOrigin: "center top" }}
            >
              <div className="flipbook-container relative">
                {/* Demo Menu Pages */}
                <div className="grid grid-cols-1 md:grid-cols-2 min-h-[800px]">
                  {/* Left Page */}
                  <div className="p-8 bg-gradient-to-br from-amber-50 to-orange-50 border-r border-amber-200">
                    <div className="text-center mb-8">
                      <h2 className="text-4xl font-bold text-emerald-800 mb-2">Appetizers</h2>
                      <div className="w-24 h-1 bg-accent mx-auto"></div>
                    </div>
                    <div className="space-y-6">
                      <div className="border-b border-amber-200 pb-4">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="text-xl font-semibold text-emerald-700">Spring Rolls (2 pieces)</h3>
                          <span className="text-lg font-bold text-accent">$8.95</span>
                        </div>
                        <p className="text-gray-600">
                          Fresh vegetables wrapped in rice paper, served with peanut sauce
                        </p>
                      </div>
                      <div className="border-b border-amber-200 pb-4">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="text-xl font-semibold text-emerald-700">Chicken Satay (4 skewers)</h3>
                          <span className="text-lg font-bold text-accent">$12.95</span>
                        </div>
                        <p className="text-gray-600">Grilled chicken skewers with curry marinade and peanut sauce</p>
                      </div>
                      <div className="border-b border-amber-200 pb-4">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="text-xl font-semibold text-emerald-700">Tom Yum Soup</h3>
                          <span className="text-lg font-bold text-accent">$9.95</span>
                        </div>
                        <p className="text-gray-600">Spicy and sour soup with shrimp, mushrooms, and lemongrass</p>
                      </div>
                    </div>
                  </div>

                  {/* Right Page */}
                  <div className="p-8 bg-gradient-to-bl from-amber-50 to-orange-50">
                    <div className="text-center mb-8">
                      <h2 className="text-4xl font-bold text-emerald-800 mb-2">Main Dishes</h2>
                      <div className="w-24 h-1 bg-accent mx-auto"></div>
                    </div>
                    <div className="space-y-6">
                      <div className="border-b border-amber-200 pb-4">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="text-xl font-semibold text-emerald-700">Pad Thai</h3>
                          <span className="text-lg font-bold text-accent">$14.95</span>
                        </div>
                        <p className="text-gray-600">
                          Stir-fried rice noodles with shrimp, tofu, bean sprouts, and peanuts
                        </p>
                      </div>
                      <div className="border-b border-amber-200 pb-4">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="text-xl font-semibold text-emerald-700">Green Curry</h3>
                          <span className="text-lg font-bold text-accent">$16.95</span>
                        </div>
                        <p className="text-gray-600">Coconut curry with chicken, Thai basil, and vegetables</p>
                      </div>
                      <div className="border-b border-amber-200 pb-4">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="text-xl font-semibold text-emerald-700">Massaman Curry</h3>
                          <span className="text-lg font-bold text-accent">$17.95</span>
                        </div>
                        <p className="text-gray-600">Rich curry with beef, potatoes, and roasted peanuts</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Controls */}
            <div className="flex items-center justify-center mt-8 gap-4">
              <Button
                onClick={prevPage}
                disabled={currentPage === 1}
                className="bg-accent hover:bg-accent/90 text-white px-6 py-2"
              >
                Previous Page
              </Button>
              <div className="flex items-center gap-2 text-white">
                <span>
                  Page {currentPage} of {totalPages}
                </span>
              </div>
              <Button
                onClick={nextPage}
                disabled={currentPage === totalPages}
                className="bg-accent hover:bg-accent/90 text-white px-6 py-2"
              >
                Next Page
              </Button>
            </div>

            {/* Page Indicators */}
            <div className="flex justify-center mt-4 gap-2">
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    currentPage === i + 1 ? "bg-accent" : "bg-white/30"
                  }`}
                />
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
