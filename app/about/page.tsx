import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import Image from "next/image"

export const metadata = {
  title: "About Us - JV Mahal A/C Hall",
  description:
    "Learn about JV Mahal A/C Hall in Aruppukottai - your premier event venue with state-of-the-art facilities, modular kitchen, and perfect setting for weddings, corporate events, and celebrations.",
}

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-cream">
      <Navigation />
      <PageHeader title="About JV Mahal A/C Hall" subtitle="Premium Event Venue in Aruppukottai" />

      <section className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="font-serif text-4xl text-maroon mb-6">About Our Venue</h2>
            <p className="text-lg leading-relaxed text-teak mb-4">
              Located opposite to Thirukumaran Nagar bus stop on the Madurai Road in Palayampatti, Aruppukottai, JV Mahal A/C Hall is a state-of-the-art event venue designed to cater to all your celebration needs. Just 2 km from the New Bus Stand, our venue offers the perfect setting for your special occasions.
            </p>
            <p className="text-lg leading-relaxed text-teak mb-4">
              We specialize in hosting weddings, receptions, corporate events, and family celebrations. Our spacious, fully air-conditioned hall with a capacity of 500+ guests, premium and normal dining areas accommodating 200+ people, and fully-equipped modular kitchen for both vegetarian and non-vegetarian cuisine ensure every event is memorable.
            </p>
            <p className="text-lg leading-relaxed text-teak">
              With modern amenities including surveillance cameras for security, Ahuja stereo system for crystal clear sound, generator backup for uninterrupted events, and comfortable A/C rooms with locker facilities, JV Mahal A/C Hall promises a seamless experience for you and your guests.
            </p>
          </div>
          <div className="relative h-[500px] rounded-lg overflow-hidden">
            <Image src="/jvmahal-exterior.jpg" alt="JV Mahal A/C Hall Exterior" fill className="object-cover" />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          <div className="text-center p-8 bg-white rounded-lg shadow-md">
            <div className="text-gold text-5xl font-serif mb-4">500+</div>
            <h3 className="font-serif text-xl text-maroon mb-2">Hall Capacity</h3>
            <p className="text-teak">Main hall seating</p>
          </div>
          <div className="text-center p-8 bg-white rounded-lg shadow-md">
            <div className="text-gold text-5xl font-serif mb-4">200+</div>
            <h3 className="font-serif text-xl text-maroon mb-2">Dining Seats</h3>
            <p className="text-teak">Premium & normal dining</p>
          </div>
          <div className="text-center p-8 bg-white rounded-lg shadow-md">
            <div className="text-gold text-5xl font-serif mb-4">800 sqft</div>
            <h3 className="font-serif text-xl text-maroon mb-2">Modular Kitchen</h3>
            <p className="text-teak">Veg & non-veg cuisine</p>
          </div>
        </div>

        <div className="bg-maroon text-cream p-12 rounded-lg">
          <h2 className="font-serif text-4xl mb-6 text-center">Our Commitment</h2>
          <p className="text-xl leading-relaxed text-center max-w-3xl mx-auto">
            At JV Mahal A/C Hall, we are committed to making every event seamless, memorable, and stress-free. With modern amenities, dedicated service, and attention to detail, we ensure your celebration is perfect in every way. Your special moment is our priority.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  )
}
