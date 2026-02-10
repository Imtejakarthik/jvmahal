import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import Image from "next/image"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Events & Celebrations - JV Mahal A/C Hall",
  description:
    "Host your special occasions at JV Mahal A/C Hall in Aruppukottai. Perfect for weddings, corporate events, receptions, and celebrations.",
}

const eventTypes = [
  {
    title: "Weddings & Receptions",
    description:
      "Create your dream wedding in our spacious halls with 500+ capacity. Beautiful ambiance, excellent cuisine, and dedicated event management ensure a memorable celebration.",
    image: "/jvmahal-wedding.jpg",
  },
  {
    title: "Corporate Events",
    description:
      "State-of-the-art facilities for conferences, seminars, meetings, and corporate gatherings with Ahuja stereo system and security features.",
    image: "/jvmahal-conference.jpg",
  },
  {
    title: "Family Celebrations",
    description:
      "Receptions, milestone celebrations, anniversaries, and family gatherings. Our modular kitchen ensures authentic cuisine prepared with care.",
    image: "/jvmahal-private-dining.jpg",
  },
  {
    title: "Cultural Events",
    description: "Traditional music and dance performances, cultural celebrations with our heritage-inspired ambiance and traditional setup.",
    image: "/jvmahal-dance.jpg",
  },
]

export default function EventsPage() {
  return (
    <main className="min-h-screen bg-cream">
      <Navigation />
      <PageHeader title="Events & Celebrations" subtitle="Your Perfect Event Venue in Aruppukottai" />

      <section className="container mx-auto px-4 py-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-4xl text-maroon mb-6">Host Your Perfect Event</h2>
          <p className="text-lg leading-relaxed text-teak">
            From grand weddings to corporate events, JV Mahal A/C Hall provides the perfect venue for your celebration. Our dedicated team ensures every detail is perfect and your event runs seamlessly.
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
          <h3 className="font-serif text-3xl text-maroon mb-6 text-center">Our Facilities & Amenities</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 border border-gold rounded-lg">
              <h4 className="font-serif text-xl text-maroon mb-2">Main Hall</h4>
              <p className="text-teak mb-2">500+ guests capacity</p>
              <p className="text-sm text-teak/70">Air-conditioned, fully centralized</p>
            </div>
            <div className="text-center p-6 border border-gold rounded-lg">
              <h4 className="font-serif text-xl text-maroon mb-2">Dining Areas</h4>
              <p className="text-teak mb-2">200+ seating capacity</p>
              <p className="text-sm text-teak/70">Premium & normal dining</p>
            </div>
            <div className="text-center p-6 border border-gold rounded-lg">
              <h4 className="font-serif text-xl text-maroon mb-2">Modular Kitchen</h4>
              <p className="text-teak mb-2">800 sq ft modern kitchen</p>
              <p className="text-sm text-teak/70">Veg & non-veg cuisine</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
