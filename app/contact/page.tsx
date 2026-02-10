import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { ContactForm } from "@/components/contact-form"
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Contact Us - JV Mahal A/C Hall",
  description: "Get in touch with JV Mahal A/C Hall in Aruppukottai for event bookings, inquiries, and special requests. Contact us via phone, email, or contact form.",
}

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-cream">
      <Navigation />
      <PageHeader title="Contact Us" subtitle="We're Here to Assist You" />

      <section className="container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          <div>
            <h2 className="font-serif text-4xl text-maroon mb-6">Get In Touch</h2>
            <p className="text-lg leading-relaxed text-teak mb-8">
              Planning an event at JV Mahal A/C Hall? Have questions about our facilities or services? Our dedicated team is ready to assist you with all your event requirements and make your celebration unforgettable.
            </p>

            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <Phone className="w-6 h-6 text-gold mt-1" />
                <div>
                  <h3 className="font-serif text-xl text-maroon mb-1">Phone</h3>
                  <p className="text-teak">9443433907</p>
                  <p className="text-teak">8838040269</p>
                  <p className="text-teak">9442323937</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="w-6 h-6 text-gold mt-1" />
                <div>
                  <h3 className="font-serif text-xl text-maroon mb-1">Email</h3>
                  <p className="text-teak">jvmahal.apk@gmail.com</p>
                  <p className="text-teak text-sm">Response within 24 hours</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-gold mt-1" />
                <div>
                  <h3 className="font-serif text-xl text-maroon mb-1">Address</h3>
                  <p className="text-teak">Opposite Thirukumaran Nagar Bus Stop</p>
                  <p className="text-teak">Madurai Road, Palayampatti</p>
                  <p className="text-teak">Aruppukottai 626101, Tamil Nadu</p>
                </div>
              </div>
            </div>

            <Button asChild className="bg-green-600 hover:bg-green-700 text-white gap-2">
              <a href="https://www.instagram.com/jvmahal.apk/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                <MessageCircle className="w-5 h-5" />
                Follow on Instagram
              </a>
            </Button>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h3 className="font-serif text-2xl text-maroon mb-6">Send us a Message</h3>
            <ContactForm />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="h-[400px] bg-maroon/10 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-16 h-16 text-gold mx-auto mb-4" />
              <p className="text-teak font-serif text-xl">Google Maps Embed</p>
              <p className="text-sm text-teak/70 mt-2">Map showing palace location</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
