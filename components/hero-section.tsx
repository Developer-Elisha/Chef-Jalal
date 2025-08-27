"use client"

import { useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { ArrowDown, Instagram, Youtube, Twitter } from "lucide-react"

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    let ctx: gsap.Context | null = null

    const init = async () => {
      const gsap = (await import("gsap")).default
      const ScrollTrigger = (await import("gsap/ScrollTrigger")).default
      gsap.registerPlugin(ScrollTrigger)

      ctx = gsap.context(() => {
        // Hero parallax effect
        if (heroRef.current) {
          gsap.to(heroRef.current, {
            yPercent: -50,
            ease: "none",
            scrollTrigger: {
              trigger: heroRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          })
        }

        // Title animation (animate each span inside the h1)
        if (titleRef.current) {
          gsap.fromTo(
            titleRef.current.children,
            { y: 100, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1.2,
              stagger: 0.2,
              ease: "power3.out",
              delay: 0.5,
            },
          )
        }

        // Subtitle animation
        if (subtitleRef.current) {
          gsap.fromTo(
            subtitleRef.current,
            { y: 50, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1,
              ease: "power3.out",
              delay: 1.2,
            },
          )
        }
      })
    }

    init()

    return () => ctx?.revert()
  }, [])

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden w-full"
    >
      {/* Background Image with Parallax */}
      <div
        ref={heroRef}
        className="absolute inset-0"
        style={{
          backgroundImage: `url('/professional-chef-in-modern-kitchen-cooking-with-f.png')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/50 to-background/80" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-12 w-full">
        <div className="mb-8 pt-32">
          <img
            src="/Jalal.png"
            alt="Chef Jalal Haider Baltistani"
            className="w-32 h-32 sm:w-40 sm:h-40 rounded-full mx-auto mb-8 border-4 border-primary/20 shadow-2xl animate-float relative z-0"
          />
        </div>

        <h1
          ref={titleRef}
          className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-6"
        >
          <span className="block text-gradient">Chef Jalal</span>
          <span className="block text-foreground">Haider Baltistani</span>
        </h1>

        <p
          ref={subtitleRef}
          className="text-xl sm:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto text-pretty"
        >
          Culinary Artist • Mentor • TV Personality
          <br />
          <span className="text-lg">
            Transforming lives through the art of cooking
          </span>
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button size="lg" className="text-lg px-8 py-3">
            Explore My Journey
          </Button>
          <div className="flex space-x-4">
            <Button variant="outline" size="icon" className="rounded-full bg-transparent">
              <Instagram className="h-5 w-5" />
            </Button>
            <Button variant="outline" size="icon" className="rounded-full bg-transparent">
              <Youtube className="h-5 w-5" />
            </Button>
            <Button variant="outline" size="icon" className="rounded-full bg-transparent">
              <Twitter className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <div className="animate-bounce">
          <ArrowDown className="h-8 w-8 mx-auto text-primary" />
        </div>
      </div>
    </section>
  )
}
