import Link from "next/link"
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-serif text-2xl text-orange-600 mb-4">Jv Mahal Heritage</h3>
            <p className="text-gray-600 leading-relaxed">
              Experience the grandeur of South Indian royal hospitality in our 175-year-old palace.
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
                <Link href="/amenities" className="text-gray-600 hover:text-orange-600 transition-colors">
                  Amenities
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="text-gray-600 hover:text-orange-600 transition-colors">
                  Gallery
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg text-gray-900 mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-600">
                <Phone className="w-4 h-4 text-orange-600" />
                +91 44 1234 5678
              </li>
              <li className="flex items-center gap-2 text-gray-600">
                <Mail className="w-4 h-4 text-orange-600" />
                info@jvmahalpalace.com
              </li>
              <li className="flex items-start gap-2 text-gray-600">
                <MapPin className="w-4 h-4 mt-1 text-orange-600" />
                <span>
                  123 Heritage Road
                  <br />
                  Mahabalipuram, Tamil Nadu
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg text-gray-900 mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="text-gray-600 hover:text-orange-600 transition-colors">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-600 hover:text-orange-600 transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-600 hover:text-orange-600 transition-colors">
                <Twitter className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} Jv Mahal Heritage Palace. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}