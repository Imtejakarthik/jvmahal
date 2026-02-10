import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const experiences = [
  {
    title: "Classical Arts",
    description: "Witness Bharatanatyam and Carnatic music performances in our heritage spaces",
    image: "/jvmahal-arts.jpg",
  },
  {
    title: "Culinary Journey",
    description: "Savor authentic Tamil Nadu cuisine from our fully-equipped modular kitchen",
    image: "/jvmahal-culinary.jpg",
  },
  {
    title: "Event Planning",
    description: "Complete event management services with modern amenities and security",
    image: "/jvmahal-banquet.jpg",
  },
]

export function ExperiencesPreview() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-serif text-5xl text-maroon mb-6">Immersive Experiences</h2>
          <p className="text-xl text-teak max-w-3xl mx-auto leading-relaxed">
            Discover the rich cultural tapestry of South India through curated experiences that connect you with
            traditions passed down through generations.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {experiences.map((exp) => (
            <div key={exp.title} className="group cursor-pointer">
              <div className="relative h-[400px] rounded-lg overflow-hidden shadow-lg mb-4">
                <Image
                  src={exp.image || "/placeholder.svg"}
                  alt={exp.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-maroon/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <h3 className="font-serif text-2xl text-maroon mb-2">{exp.title}</h3>
              <p className="text-teak leading-relaxed">{exp.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button asChild size="lg" className="bg-maroon hover:bg-maroon/90 text-cream">
            <Link href="/events">View All Experiences</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
