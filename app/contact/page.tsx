import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { ContactForm } from "@/components/contact-form"
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Contact Us - Jv Mahal Heritage Palace",
  description: "Get in touch with us for reservations, inquiries, or special requests. We are here to assist you.",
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
              Whether you're planning your visit, have questions about our services, or need assistance with a special
              request, our team is ready to help make your experience exceptional.
            </p>

            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <Phone className="w-6 h-6 text-gold mt-1" />
                <div>
                  <h3 className="font-serif text-xl text-maroon mb-1">Phone</h3>
                  <p className="text-teak">+91 44 1234 5678</p>
                  <p className="text-teak text-sm">Available 24/7</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="w-6 h-6 text-gold mt-1" />
                <div>
                  <h3 className="font-serif text-xl text-maroon mb-1">Email</h3>
                  <p className="text-teak">reservations@jvmahalpalace.com</p>
                  <p className="text-teak text-sm">Response within 24 hours</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-gold mt-1" />
                <div>
                  <h3 className="font-serif text-xl text-maroon mb-1">Address</h3>
                  <p className="text-teak">123 Heritage Road, Mahabalipuram</p>
                  <p className="text-teak">Tamil Nadu 603104, India</p>
                </div>
              </div>
            </div>

            <Button className="bg-green-600 hover:bg-green-700 text-white gap-2">
              <MessageCircle className="w-5 h-5" />
              WhatsApp Enquiry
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
