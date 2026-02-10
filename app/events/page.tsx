import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import Image from "next/image"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Events & Celebrations - Jv Mahal Heritage Palace",
  description:
    "Host your special occasions in our grand venues. Perfect for weddings, corporate events, and cultural celebrations.",
}

const eventTypes = [
  {
    title: "Royal Weddings",
    description:
      "Create your dream wedding in our palatial venues with traditional decor, authentic cuisine, and impeccable service.",
    image: "/indian-palace-wedding-venue-traditional-mandap-flo.jpg",
  },
  {
    title: "Corporate Events",
    description:
      "State-of-the-art facilities for conferences, seminars, and corporate gatherings with full technical support.",
    image: "/luxury-hotel-conference-hall-elegant-business-meet.jpg",
  },
  {
    title: "Cultural Celebrations",
    description:
      "Traditional music and dance performances, classical concerts, and cultural festivals in our heritage courtyards.",
    image: "/south-indian-classical-dance-performance-tradition.jpg",
  },
  {
    title: "Private Celebrations",
    description: "Intimate gatherings, anniversaries, and milestone celebrations in exclusive palace settings.",
    image: "/elegant-private-dining-room-luxury-hotel-celebrati.jpg",
  },
]

export default function EventsPage() {
  return (
    <main className="min-h-screen bg-cream">
      <Navigation />
      <PageHeader title="Events & Celebrations" subtitle="Where Memories Become Legends" />

      <section className="container mx-auto px-4 py-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-4xl text-maroon mb-6">Celebrate in Royal Splendor</h2>
          <p className="text-lg leading-relaxed text-teak">
            From grand weddings to intimate gatherings, our palace provides the perfect backdrop for life's most
            precious moments. Our dedicated events team ensures every detail reflects your vision.
          </p>
        </div>

        <div className="space-y-20">
          {eventTypes.map((event, index) => (
            <div
              key={event.title}
              className={`grid md:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "md:flex-row-reverse" : ""}`}
            >
              <div className={index % 2 === 1 ? "md:order-2" : ""}>
                <h3 className="font-serif text-3xl text-maroon mb-4">{event.title}</h3>
                <p className="text-lg leading-relaxed text-teak mb-6">{event.description}</p>
                <Button className="bg-gold hover:bg-gold/90 text-maroon font-semibold">Request Proposal</Button>
              </div>
              <div
                className={`relative h-[400px] rounded-lg overflow-hidden shadow-xl ${index % 2 === 1 ? "md:order-1" : ""}`}
              >
                <Image src={event.image || "/placeholder.svg"} alt={event.title} fill className="object-cover" />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 bg-white p-12 rounded-lg shadow-lg">
          <h3 className="font-serif text-3xl text-maroon mb-6 text-center">Venue Capacities</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 border border-gold rounded-lg">
              <h4 className="font-serif text-xl text-maroon mb-2">Grand Durbar Hall</h4>
              <p className="text-teak mb-2">Up to 500 guests</p>
              <p className="text-sm text-teak/70">Banquet style</p>
            </div>
            <div className="text-center p-6 border border-gold rounded-lg">
              <h4 className="font-serif text-xl text-maroon mb-2">Garden Courtyard</h4>
              <p className="text-teak mb-2">Up to 300 guests</p>
              <p className="text-sm text-teak/70">Outdoor events</p>
            </div>
            <div className="text-center p-6 border border-gold rounded-lg">
              <h4 className="font-serif text-xl text-maroon mb-2">Royal Chamber</h4>
              <p className="text-teak mb-2">Up to 50 guests</p>
              <p className="text-sm text-teak/70">Intimate gatherings</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
