import Image from "next/image"

export function WelcomeSection() {
  return (
    <section className="py-20 bg-cream">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative h-[600px] rounded-lg overflow-hidden shadow-2xl">
            <Image src="/jvmahal-interior.jpg" alt="JV Mahal A/C Hall Interior" fill className="object-cover" />
          </div>

          <div>
            <h2 className="font-serif text-5xl text-maroon mb-6">Welcome to JV Mahal A/C Hall</h2>
            <p className="text-lg leading-relaxed text-teak mb-6">
              Located in Thirukumaran Nagar, Madurai Road, Aruppukottai, JV Mahal A/C Hall is your ideal destination for hosting grand and memorable events. Our state-of-the-art facility is designed to cater to a variety of occasions, from weddings and receptions to corporate events and family celebrations.
            </p>
            <p className="text-lg leading-relaxed text-teak mb-6">
              We understand the importance of every event and strive to make your special day seamless and stress-free. Our spacious, fully air-conditioned hall accommodates up to 500 guests in the main hall, with additional premium dining seating for 100+ and normal dining for 100+ more guests.
            </p>
            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="border-l-4 border-gold pl-4">
                <div className="text-3xl font-serif text-maroon mb-2">500+</div>
                <div className="text-teak">Hall Capacity</div>
              </div>
              <div className="border-l-4 border-gold pl-4">
                <div className="text-3xl font-serif text-maroon mb-2">200+</div>
                <div className="text-teak">Dining Seats</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
