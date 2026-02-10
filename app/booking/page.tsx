import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { BookingForm } from "@/components/booking-form"

export const metadata = {
  title: "Book Your Stay - Jv Mahal Heritage Palace",
  description:
    "Reserve your royal experience at Jv Mahal Heritage Palace. Check availability and book your preferred dates.",
}

export default function BookingPage() {
  return (
    <main className="min-h-screen bg-cream">
      <Navigation />
      <PageHeader title="Reserve Your Stay" subtitle="Begin Your Royal Journey" />

      <section className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl text-maroon mb-6">Book Your Palace Experience</h2>
            <p className="text-lg leading-relaxed text-teak">
              Complete the form below to check availability and reserve your dates. Our reservations team will confirm
              your booking within 24 hours.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-xl p-8 md:p-12">
            <BookingForm />
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-6">
            <div className="bg-maroon text-cream p-6 rounded-lg text-center">
              <h3 className="font-serif text-xl mb-2">Check-in</h3>
              <p className="text-cream/90">2:00 PM onwards</p>
            </div>
            <div className="bg-maroon text-cream p-6 rounded-lg text-center">
              <h3 className="font-serif text-xl mb-2">Check-out</h3>
              <p className="text-cream/90">12:00 PM</p>
            </div>
            <div className="bg-maroon text-cream p-6 rounded-lg text-center">
              <h3 className="font-serif text-xl mb-2">Cancellation</h3>
              <p className="text-cream/90">Free until 48 hours</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
