import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import Image from "next/image"

export const metadata = {
  title: "Gallery - Jv Mahal Heritage Palace",
  description: "Explore our collection of palace architecture, luxurious interiors, and cultural experiences.",
}

const galleryImages = [
  { src: "/indian-palace-hotel-exterior-golden-sunset-lightin.jpg", alt: "Palace Exterior at Sunset" },
  { src: "/luxury-hotel-room-traditional-indian-decor-brass-l.jpg", alt: "Royal Suite Interior" },
  { src: "/south-indian-temple-architecture-carved-stone-pill.jpg", alt: "Temple Architecture Detail" },
  { src: "/indian-palace-courtyard-kolam-art-traditional-lamp.jpg", alt: "Courtyard with Kolam Art" },
  { src: "/traditional-south-indian-dining-thali-banana-leaf-.jpg", alt: "Traditional Dining" },
  { src: "/indian-classical-musician-veena-performance-tradit.jpg", alt: "Classical Music Performance" },
  { src: "/luxury-spa-ayurvedic-treatment-traditional-indian-.jpg", alt: "Heritage Spa" },
  { src: "/indian-palace-infinity-pool-sunset-view-luxury-hot.jpg", alt: "Palace Pool" },
  { src: "/ornate-carved-wooden-door-brass-handles-indian-pal.jpg", alt: "Carved Palace Doors" },
]

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-cream">
      <Navigation />
      <PageHeader title="Palace Gallery" subtitle="Visual Stories of Heritage" />

      <section className="container mx-auto px-4 py-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-4xl text-maroon mb-6">A Visual Journey</h2>
          <p className="text-lg leading-relaxed text-teak">
            Immerse yourself in the grandeur of our palace through this curated collection of images capturing the
            essence of our heritage, architecture, and experiences.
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
