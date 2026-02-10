import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"

export function HeroSection() {
  return (
    <section className="relative h-screen">
      <Image src="/majestic-indian-palace-hotel-golden-sunset-traditi.jpg" alt="Jv Mahal Heritage Palace" fill className="object-cover" priority />
      <div className="absolute inset-0 bg-gradient-to-b from-maroon/60 via-maroon/40 to-maroon/80" />

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="container mx-auto px-4 text-center text-cream">
          <h1 className="font-serif text-5xl md:text-7xl mb-6 text-balance animate-fade-in">
            Experience Royal Heritage
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto leading-relaxed text-balance">
            Where ancient traditions meet timeless luxury in the heart of South India
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-gold hover:bg-gold/90 text-maroon font-semibold text-lg px-8">
              <Link href="/booking">Book Your Stay</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-2 border-cream text-cream hover:bg-cream hover:text-maroon text-lg px-8 bg-transparent"
            >
              <Link href="/gallery">Explore Gallery</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
