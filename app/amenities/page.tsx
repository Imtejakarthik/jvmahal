import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { Wifi, UtensilsCrossed, Dumbbell, Waves, Space as Spa, Car, Shield, Coffee } from "lucide-react"

export const metadata = {
  title: "Amenities - Jv Mahal Heritage Palace",
  description:
    "Explore our world-class amenities including spa, dining, fitness center, and traditional wellness experiences.",
}

const amenities = [
  {
    icon: UtensilsCrossed,
    title: "Royal Dining",
    description:
      "Three signature restaurants serving authentic South Indian cuisine, pan-Asian delicacies, and international favorites.",
  },
  {
    icon: Spa,
    title: "Heritage Spa",
    description:
      "Ayurvedic treatments and traditional therapies in our award-winning spa, rooted in ancient wellness practices.",
  },
  {
    icon: Waves,
    title: "Swimming Pool",
    description: "Temperature-controlled infinity pool overlooking the palace gardens with poolside service.",
  },
  {
    icon: Dumbbell,
    title: "Fitness Center",
    description: "24/7 state-of-the-art fitness facility with personal training and yoga sessions available.",
  },
  {
    icon: Wifi,
    title: "High-Speed WiFi",
    description: "Complimentary high-speed internet throughout the property.",
  },
  {
    icon: Car,
    title: "Valet & Transport",
    description: "Airport transfers, city tours, and 24-hour valet parking services.",
  },
  {
    icon: Shield,
    title: "Concierge Services",
    description: "Dedicated concierge team to arrange experiences, tours, and special requests.",
  },
  {
    icon: Coffee,
    title: "Royal Lounge",
    description: "Exclusive lounge access with complimentary refreshments and evening cocktails.",
  },
]

export default function AmenitiesPage() {
  return (
    <main className="min-h-screen bg-cream">
      <Navigation />
      <PageHeader title="Palace Amenities" subtitle="Experience Royal Comfort" />

      <section className="container mx-auto px-4 py-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-4xl text-maroon mb-6">World-Class Facilities</h2>
          <p className="text-lg leading-relaxed text-teak">
            Every amenity at Jv Mahal Heritage Palace is designed to offer the perfect blend of traditional luxury and
            modern convenience, ensuring your stay is nothing short of extraordinary.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {amenities.map((amenity) => (
            <div key={amenity.title} className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow">
              <amenity.icon className="w-12 h-12 text-gold mb-4" />
              <h3 className="font-serif text-xl text-maroon mb-3">{amenity.title}</h3>
              <p className="text-teak leading-relaxed">{amenity.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-maroon to-maroon/90 text-cream p-12 rounded-lg">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-serif text-3xl mb-4">24/7 Guest Services</h2>
            <p className="text-lg mb-6">
              Our dedicated team is available round the clock to ensure your comfort and satisfaction throughout your
              stay.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
