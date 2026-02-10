import { Wifi, UtensilsCrossed, Dumbbell, Waves } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const amenities = [
  { icon: UtensilsCrossed, title: "Fine Dining", description: "Three restaurants" },
  { icon: Waves, title: "Infinity Pool", description: "Temperature controlled" },
  { icon: Dumbbell, title: "Fitness Center", description: "24/7 access" },
  { icon: Wifi, title: "High-Speed WiFi", description: "Complimentary" },
]

export function AmenitiesPreview() {
  return (
    <section className="py-20 bg-cream">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-serif text-5xl text-maroon mb-6">World-Class Amenities</h2>
          <p className="text-xl text-teak max-w-2xl mx-auto leading-relaxed">
            Every comfort and convenience for an unforgettable stay
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {amenities.map((amenity) => (
            <div
              key={amenity.title}
              className="bg-white p-8 rounded-lg shadow-md text-center hover:shadow-xl transition-shadow"
            >
              <amenity.icon className="w-12 h-12 text-gold mx-auto mb-4" />
              <h3 className="font-serif text-xl text-maroon mb-2">{amenity.title}</h3>
              <p className="text-teak">{amenity.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-2 border-maroon text-maroon hover:bg-maroon hover:text-cream bg-transparent"
          >
            <Link href="/amenities">View All Amenities</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
