import HeroSection from "@/components/hero-section"
import AboutSection from "@/components/about-section"
import CareerHighlights from "@/components/career-highlights"
import RecipeShowcase from "@/components/recipe-showcase"
import MentorshipSection from "@/components/mentorship-section"
import TestimonialsSection from "@/components/testimonials-section"
import ContactSection from "@/components/contact-section"
import Navigation from "@/components/navigation"
import ScrollProgress from "@/components/scroll-progress"

export default function Home() {
  return (
    <main className="relative">
      <ScrollProgress />
      <Navigation />
      <HeroSection />
      <AboutSection />
      <CareerHighlights />
      <RecipeShowcase />
      <MentorshipSection />
      <TestimonialsSection />
      <ContactSection />
    </main>
  )
}
