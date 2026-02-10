import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"

export const metadata = {
  title: "Videos - Jv Mahal Heritage Palace",
  description: "Watch our virtual tours, cultural performances, and guest experiences.",
}

const videos = [
  {
    title: "Palace Walkthrough",
    description: "Take a virtual tour of our magnificent palace and discover its architectural wonders.",
    embedId: "dQw4w9WgXcQ", // Placeholder - replace with actual video ID
  },
  {
    title: "Traditional Dance Performance",
    description: "Experience the beauty of Bharatanatyam dance in our royal courtyard.",
    embedId: "dQw4w9WgXcQ",
  },
  {
    title: "Culinary Excellence",
    description: "Meet our master chefs and discover the secrets of authentic South Indian cuisine.",
    embedId: "dQw4w9WgXcQ",
  },
  {
    title: "Guest Testimonials",
    description: "Hear from our guests about their unforgettable experiences at Jv Mahal.",
    embedId: "dQw4w9WgXcQ",
  },
]

export default function VideosPage() {
  return (
    <main className="min-h-screen bg-cream">
      <Navigation />
      <PageHeader title="Palace Videos" subtitle="Experience Our Heritage" />

      <section className="container mx-auto px-4 py-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-4xl text-maroon mb-6">Watch & Discover</h2>
          <p className="text-lg leading-relaxed text-teak">
            Immerse yourself in our world through these carefully curated videos showcasing the palace's grandeur,
            cultural richness, and exceptional experiences.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {videos.map((video) => (
            <div key={video.title} className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="relative w-full h-0 pb-[56.25%]">
                <div className="absolute inset-0 bg-maroon/10 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="w-20 h-20 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-10 h-10 text-maroon" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                      </svg>
                    </div>
                    <p className="text-sm text-teak">Video Player</p>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-serif text-2xl text-maroon mb-3">{video.title}</h3>
                <p className="text-teak leading-relaxed">{video.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  )
}
