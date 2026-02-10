"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"

export function BookingForm() {
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)

    const formData = new FormData(e.currentTarget)
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      checkin: formData.get("checkin"),
      checkout: formData.get("checkout"),
      guests: formData.get("guests"),
      roomType: formData.get("roomType"),
      specialRequests: formData.get("specialRequests"),
    }

    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        toast({
          title: "Booking request received!",
          description: "Our team will confirm your reservation within 24 hours.",
        })
        e.currentTarget.reset()
      } else {
        throw new Error("Failed to submit booking")
      }
    } catch {
      toast({
        title: "Error",
        description: "Failed to submit booking. Please try again.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-teak mb-2">
            Full Name *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            className="w-full px-4 py-3 border border-teak/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-teak mb-2">
            Email Address *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            className="w-full px-4 py-3 border border-teak/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-teak mb-2">
            Phone Number *
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            required
            className="w-full px-4 py-3 border border-teak/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold"
          />
        </div>

        <div>
          <label htmlFor="guests" className="block text-sm font-medium text-teak mb-2">
            Number of Guests *
          </label>
          <select
            id="guests"
            name="guests"
            required
            className="w-full px-4 py-3 border border-teak/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold"
          >
            <option value="">Select guests</option>
            <option value="1">1 Guest</option>
            <option value="2">2 Guests</option>
            <option value="3">3 Guests</option>
            <option value="4">4 Guests</option>
            <option value="5+">5+ Guests</option>
          </select>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="checkin" className="block text-sm font-medium text-teak mb-2">
            Check-in Date *
          </label>
          <input
            type="date"
            id="checkin"
            name="checkin"
            required
            className="w-full px-4 py-3 border border-teak/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold"
          />
        </div>

        <div>
          <label htmlFor="checkout" className="block text-sm font-medium text-teak mb-2">
            Check-out Date *
          </label>
          <input
            type="date"
            id="checkout"
            name="checkout"
            required
            className="w-full px-4 py-3 border border-teak/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold"
          />
        </div>
      </div>

      <div>
        <label htmlFor="roomType" className="block text-sm font-medium text-teak mb-2">
          Room Preference *
        </label>
        <select
          id="roomType"
          name="roomType"
          required
          className="w-full px-4 py-3 border border-teak/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold"
        >
          <option value="">Select room type</option>
          <option value="deluxe">Deluxe Suite</option>
          <option value="royal">Royal Suite</option>
          <option value="maharaja">Maharaja Suite</option>
          <option value="heritage">Heritage Villa</option>
        </select>
      </div>

      <div>
        <label htmlFor="specialRequests" className="block text-sm font-medium text-teak mb-2">
          Special Requests
        </label>
        <textarea
          id="specialRequests"
          name="specialRequests"
          rows={4}
          placeholder="Any special requirements or requests..."
          className="w-full px-4 py-3 border border-teak/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold resize-none"
        />
      </div>

      <Button
        type="submit"
        disabled={loading}
        className="w-full bg-gold hover:bg-gold/90 text-maroon font-semibold text-lg py-6"
      >
        {loading ? "Submitting..." : "Submit Booking Request"}
      </Button>

      <p className="text-sm text-teak/70 text-center">
        * Our reservations team will contact you within 24 hours to confirm availability and finalize your booking.
      </p>
    </form>
  )
}
