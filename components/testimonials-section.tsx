"use client"

import { useEffect, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Quote } from "lucide-react"

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const carouselRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window !== "undefined" && window.gsap) {
      const { gsap } = window
      gsap.registerPlugin(window.ScrollTrigger)

      const testimonialCards = carouselRef.current?.querySelectorAll(".testimonial-card")
      if (testimonialCards) {
        gsap.fromTo(
          testimonialCards,
          { y: 100, opacity: 0, scale: 0.9 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            stagger: 0.2,
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: carouselRef.current,
              start: "top 80%",
              end: "bottom 20%",
              toggleActions: "play none none reverse",
            },
          },
        )
      }
    }
  }, [])

  const testimonials = [
    {
      name: "Sarah Ahmed",
      role: "Head Chef, Karachi Marriott",
      image: "/placeholder-yj6my.png",
      content:
        "Chef Jalal's mentorship transformed my career. His teaching style combines traditional techniques with modern innovation. I learned not just cooking, but leadership and creativity.",
      rating: 5,
      category: "Professional Student",
    },
    {
      name: "Muhammad Hassan",
      role: "Restaurant Owner",
      image: "/placeholder-i2uuo.png",
      content:
        "The workshop I attended with Chef Jalal was incredible. His passion for Pakistani cuisine and ability to explain complex techniques simply is unmatched. Highly recommended!",
      rating: 5,
      category: "Workshop Attendee",
    },
    {
      name: "Fatima Khan",
      role: "Culinary Student",
      image: "/placeholder-uf3hy.png",
      content:
        "Learning from Chef Jalal at 7chefs Institute has been life-changing. His guidance helped me discover my passion for fusion cuisine and gave me confidence to pursue my dreams.",
      rating: 5,
      category: "Current Student",
    },
    {
      name: "Ali Raza",
      role: "TV Producer",
      image: "/placeholder-j07nc.png",
      content:
        "Working with Chef Jalal on our cooking show was fantastic. His natural charisma and deep knowledge make him perfect for television. A true professional and artist.",
      rating: 5,
      category: "Media Colleague",
    },
    {
      name: "Ayesha Malik",
      role: "Home Cook",
      image: "/placeholder-4ju1a.png",
      content:
        "Chef Jalal's cooking classes opened up a whole new world for me. I went from basic cooking to creating restaurant-quality dishes at home. Thank you for the inspiration!",
      rating: 5,
      category: "Home Cook",
    },
    {
      name: "Dr. Imran Sheikh",
      role: "Food Critic",
      image: "/placeholder-40yg1.png",
      content:
        "Chef Jalal represents the best of Pakistani culinary arts. His innovative approach while respecting traditional flavors is remarkable. A true ambassador of our cuisine.",
      rating: 5,
      category: "Industry Expert",
    },
  ]

  return (
    <section ref={sectionRef} className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 text-sm font-medium">
            What People Say
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-balance">
            Student & Colleague <span className="text-gradient">Testimonials</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Hear from students, colleagues, and industry professionals about their experiences learning and working with
            Chef Jalal.
          </p>
        </div>

        <div ref={carouselRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="testimonial-card group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 border-0 bg-gradient-to-br from-card to-background relative overflow-hidden"
            >
              <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity duration-300">
                <Quote className="h-12 w-12 text-primary" />
              </div>

              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4 border-2 border-primary/20"
                  />
                  <div>
                    <h4 className="font-bold text-foreground">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>

                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                <p className="text-muted-foreground mb-4 text-pretty italic">"{testimonial.content}"</p>

                <Badge variant="outline" className="text-xs">
                  {testimonial.category}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-lg text-muted-foreground mb-6">
            Join the community of successful chefs and cooking enthusiasts
          </p>
          <div className="flex items-center justify-center space-x-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">500+</div>
              <div className="text-sm text-muted-foreground">Happy Students</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">4.9</div>
              <div className="text-sm text-muted-foreground">Average Rating</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">95%</div>
              <div className="text-sm text-muted-foreground">Success Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
