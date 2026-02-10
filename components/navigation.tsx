"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/events", label: "Events" },
  { href: "/amenities", label: "Amenities" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
]

export function Navigation() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-7xl">
      <nav
        className={`
          flex items-center justify-between
          px-12 py-3
          rounded-full
          transition-all duration-300
          ${
            scrolled
              ? "bg-white/40 backdrop-blur-md shadow-lg"
              : "bg-white shadow-sm"
          }
        `}
      >
        {/* Logo */}
        <Link
          href="/"
          className="text-black font-semibold tracking-wide"
        >
          JV Mahal A/C Hall
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="
                text-black text-sm font-medium
                hover:text-orange-500
                transition-colors
                relative
                after:absolute after:left-0 after:-bottom-1
                after:h-[2px] after:w-0
                after:bg-orange-500
                after:transition-all
                hover:after:w-full
              "
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* CTA */}
        <Link
          href="/contact"
          className="
            hidden lg:inline-flex
            items-center justify-center
            px-7 py-2 text-sm font-semibold
            text-white
            rounded-full
            bg-orange-500
            hover:bg-orange-600
            transition
          "
        >
          Enquire Now
        </Link>

        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden text-black"
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <div className="mt-3 rounded-2xl bg-white shadow-xl p-4 text-center">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-2 text-black hover:text-orange-500"
            >
              {link.label}
            </Link>
          ))}

          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="mt-3 inline-flex justify-center px-6 py-2 text-sm font-semibold text-white rounded-full bg-orange-500"
          >
            Enquire Now
          </Link>
        </div>
      )}
    </header>
  )
}
