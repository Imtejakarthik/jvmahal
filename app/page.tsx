import { HeroSection } from "@/components/hero-section"
import { WelcomeSection } from "@/components/welcome-section"
import { ExperiencesPreview } from "@/components/experiences-preview"
import { AmenitiesPreview } from "@/components/amenities-preview"
import { TestimonialsSection } from "@/components/testimonials-section"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-cream">
      <Navigation />
      <HeroSection />
      <WelcomeSection />
      <ExperiencesPreview />
      <AmenitiesPreview />
      <TestimonialsSection />
      <Footer />
    </main>
  )
}
