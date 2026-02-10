import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import Image from "next/image"

export const metadata = {
  title: "Gallery - JV Mahal A/C Hall",
  description: "Explore our collection of JV Mahal A/C Hall's beautiful event spaces, interiors, dining facilities, and amenities in Aruppukottai.",
}

const galleryImages = [
  { src: "/jvmahal-exterior.jpg", alt: "JV Mahal Exterior" },
  { src: "/jvmahal-banquet.jpg", alt: "Grand Banquet Hall" },
  { src: "/jvmahal-architecture.jpg", alt: "Heritage Architecture" },
  { src: "/jvmahal-courtyard.jpg", alt: "Courtyard Setup" },
  { src: "/jvmahal-dining.jpg", alt: "Dining Area" },
  { src: "/jvmahal-arts.jpg", alt: "Cultural Performance Space" },
  { src: "/jvmahal-wellness.jpg", alt: "Wellness Facilities" },
  { src: "/jvmahal-pool.jpg", alt: "Event Ambiance" },
  { src: "/jvmahal-lobby.jpg", alt: "Main Lobby" },
]

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-cream">
      <Navigation />
      <PageHeader title="Event Gallery" subtitle="Explore JV Mahal A/C Hall" />

      <section className="container mx-auto px-4 py-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-4xl text-maroon mb-6">Our Venue & Facilities</h2>
          <p className="text-lg leading-relaxed text-teak">
            Explore our state-of-the-art event venue with beautiful halls, dining areas, and world-class amenities. Each image captures the elegance and functionality of JV Mahal A/C Hall.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="relative h-[400px] rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow cursor-pointer group"
            >
              <Image
                src={image.src || "/placeholder.svg"}
                alt={image.alt}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-maroon/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <p className="text-cream font-serif text-lg">{image.alt}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  )
}
