import Image from "next/image"

export function WelcomeSection() {
  return (
    <section className="py-20 bg-cream">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative h-[600px] rounded-lg overflow-hidden shadow-2xl">
            <Image src="/placeholder.svg?height=600&width=800" alt="Palace Interior" fill className="object-cover" />
          </div>

          <div>
            <h2 className="font-serif text-5xl text-maroon mb-6">Welcome to Jv Mahal</h2>
            <p className="text-lg leading-relaxed text-teak mb-6">
              Step into a world where centuries-old traditions blend seamlessly with contemporary luxury. Jv Mahal
              Heritage Palace is not just a hotel it a living testament to South India glorious architectural and
              cultural legacy.
            </p>
            <p className="text-lg leading-relaxed text-teak mb-6">
              Built in 1847 by Maharaja Sri Venkateshwara, our palace features intricate stone carvings inspired by
              temple architecture, brass lamps that illuminate marble corridors, and Kolam art patterns that welcome you
              at every threshold.
            </p>
            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="border-l-4 border-gold pl-4">
                <div className="text-3xl font-serif text-maroon mb-2">45</div>
                <div className="text-teak">Luxury Suites</div>
              </div>
              <div className="border-l-4 border-gold pl-4">
                <div className="text-3xl font-serif text-maroon mb-2">175+</div>
                <div className="text-teak">Years of Heritage</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
