import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Priya Sharma",
    location: "Madurai, Tamil Nadu",
    text: "JV Mahal A/C Hall was perfect for our daughter's wedding! The 500+ capacity hall was beautifully arranged, the food from their modular kitchen was excellent, and the staff was incredibly professional. Highly recommended!",
    rating: 5,
  },
  {
    name: "Venkat Reddy",
    location: "Bangalore, Karnataka",
    text: "Excellent venue for our corporate event. The facilities are top-notch with good sound system, proper air-conditioning, and ample parking. The team coordinated everything perfectly.",
    rating: 5,
  },
  {
    name: "Lakshmi Iyer",
    location: "Chennai, Tamil Nadu",
    text: "We hosted our family celebration at JV Mahal and it was unforgettable! The ambiance, location in Aruppukottai, and the helpful staff made everything smooth and enjoyable.",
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
            Hear from our happy clients about their memorable events at JV Mahal A/C Hall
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
