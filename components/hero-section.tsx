import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"

export function HeroSection() {
  return (
    <section className="relative h-screen">
      <Image src="/jvmahal-hero.jpg" alt="JV Mahal A/C Hall - Premier Event Venue" fill className="object-cover" priority />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="container mx-auto px-4 text-center text-white">
          <h1 className="font-serif text-6xl md:text-8xl mb-6 text-balance animate-fade-in font-bold drop-shadow-2xl">
            JV Mahal A/C Hall
          </h1>
          <p className="text-2xl md:text-3xl mb-10 max-w-3xl mx-auto leading-relaxed text-balance drop-shadow-xl font-semibold">
            Your Ideal Destination for Grand and Memorable Events in Aruppukottai
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button asChild size="lg" className="bg-gold hover:bg-gold/90 text-maroon font-bold text-lg px-10 py-6 shadow-xl">
              <Link href="/contact">Book an Event</Link>
            </Button>
            <Button
              asChild
              size="lg"
              className="border-3 border-white text-white hover:bg-white hover:text-maroon text-lg px-10 py-6 bg-black/40 font-bold shadow-xl"
            >
              <Link href="/gallery">View Gallery</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
