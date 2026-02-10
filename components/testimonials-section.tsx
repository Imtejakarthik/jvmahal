import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Thompson",
    location: "London, UK",
    text: "An absolutely magical experience. The palace is breathtaking, and the staff made us feel like royalty. The cultural performances were the highlight of our trip.",
    rating: 5,
  },
  {
    name: "Rajesh Kumar",
    location: "Mumbai, India",
    text: "Perfect blend of tradition and luxury. The architecture is stunning, the food is exquisite, and the attention to detail is impeccable. Highly recommended!",
    rating: 5,
  },
  {
    name: "Emily Chen",
    location: "Singapore",
    text: "Our wedding at Jv Mahal was like a dream come true. The team executed everything flawlessly, and our guests are still talking about the experience months later.",
    rating: 5,
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-20 bg-maroon text-cream">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-serif text-5xl mb-6">Guest Testimonials</h2>
          <p className="text-xl text-cream/90 max-w-2xl mx-auto leading-relaxed">
            Hear from our guests about their royal experiences
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.name} className="bg-cream/10 backdrop-blur p-8 rounded-lg">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                ))}
              </div>
              <p className="text-cream/90 leading-relaxed mb-6 italic">"{testimonial.text}"</p>
              <div>
                <div className="font-serif text-lg text-gold">{testimonial.name}</div>
                <div className="text-sm text-cream/70">{testimonial.location}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
