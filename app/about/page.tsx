import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import Image from "next/image"

export const metadata = {
  title: "About Us - Jv Mahal Heritage Palace",
  description:
    "Discover the rich heritage and royal legacy of Jv mahal Heritage Palace, a luxury hotel rooted in South Indian tradition and hospitality.",
}

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-cream">
      <Navigation />
      <PageHeader title="Our Heritage" subtitle="A Legacy of Royal Hospitality" />

      <section className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="font-serif text-4xl text-maroon mb-6">The Palace Story</h2>
            <p className="text-lg leading-relaxed text-teak mb-4">
              Built in 1847 by Maharaja Sri Venkateshwara, Jv mahal Heritage Palace stands as a testament to South
              India's glorious architectural legacy. Originally the royal residence of the Chola dynasty descendants,
              our palace has been meticulously restored to offer modern luxury while preserving its authentic heritage.
            </p>
            <p className="text-lg leading-relaxed text-teak mb-4">
              Every carved pillar, every brass lamp, and every intricate Kolam pattern tells a story of craftsmanship
              passed down through generations. Our corridors echo with tales of royal courts, classical music
              performances, and the timeless tradition of Tamil hospitality.
            </p>
            <p className="text-lg leading-relaxed text-teak">
              Today, we invite you to experience this living heritage, where ancient traditions meet contemporary
              comfort, creating an unforgettable journey through time.
            </p>
          </div>
          <div className="relative h-[500px] rounded-lg overflow-hidden">
            <Image src="/south-indian-palace-heritage-hotel-exterior-tradit.jpg" alt="Palace Heritage" fill className="object-cover" />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          <div className="text-center p-8 bg-white rounded-lg shadow-md">
            <div className="text-gold text-5xl font-serif mb-4">1847</div>
            <h3 className="font-serif text-xl text-maroon mb-2">Founded</h3>
            <p className="text-teak">Over 175 years of heritage</p>
          </div>
          <div className="text-center p-8 bg-white rounded-lg shadow-md">
            <div className="text-gold text-5xl font-serif mb-4">45</div>
            <h3 className="font-serif text-xl text-maroon mb-2">Royal Suites</h3>
            <p className="text-teak">Each with unique character</p>
          </div>
          <div className="text-center p-8 bg-white rounded-lg shadow-md">
            <div className="text-gold text-5xl font-serif mb-4">∞</div>
            <h3 className="font-serif text-xl text-maroon mb-2">Memories</h3>
            <p className="text-teak">Created with every guest</p>
          </div>
        </div>

        <div className="bg-maroon text-cream p-12 rounded-lg">
          <h2 className="font-serif text-4xl mb-6 text-center">Our Philosophy</h2>
          <p className="text-xl leading-relaxed text-center max-w-3xl mx-auto">
            "Atithi Devo Bhava" - The guest is God. This ancient Sanskrit principle guides every aspect of our service.
            We believe in creating not just stays, but transformative experiences that connect our guests with the soul
            of South India.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  )
}
