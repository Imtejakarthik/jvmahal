import Link from "next/link"
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-serif text-2xl text-orange-600 mb-4">JV Mahal A/C Hall</h3>
            <p className="text-gray-600 leading-relaxed">
              Premier event venue in Aruppukottai, Tamil Nadu. Hosting weddings, corporate events, and celebrations since our establishment.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-lg text-gray-900 mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-gray-600 hover:text-orange-600 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/events" className="text-gray-600 hover:text-orange-600 transition-colors">
                  Events
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="text-gray-600 hover:text-orange-600 transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-600 hover:text-orange-600 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg text-gray-900 mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-600">
                <Phone className="w-4 h-4 text-orange-600" />
                <span>9443433907</span>
              </li>
              <li className="flex items-center gap-2 text-gray-600">
                <Mail className="w-4 h-4 text-orange-600" />
                jvmahal.apk@gmail.com
              </li>
              <li className="flex items-start gap-2 text-gray-600">
                <MapPin className="w-4 h-4 mt-1 text-orange-600" />
                <span>
                  Thirukumaran Nagar,
                  <br />
                  Madurai Road, Aruppukottai
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg text-gray-900 mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/jvmahal.apk/" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-orange-600 transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} JV Mahal A/C Hall, Aruppukottai. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
