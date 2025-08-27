"use client"

import { useEffect, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ChefHat, Award, Users, Sparkles } from "lucide-react"

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const timelineRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window !== "undefined" && window.gsap) {
      const { gsap } = window
      gsap.registerPlugin(window.ScrollTrigger)

      // Timeline animation
      const timelineItems = timelineRef.current?.querySelectorAll(".timeline-item")
      if (timelineItems) {
        gsap.fromTo(
          timelineItems,
          { x: -100, opacity: 0, rotateY: 45 },
          {
            x: 0,
            opacity: 1,
            rotateY: 0,
            duration: 1,
            stagger: 0.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: timelineRef.current,
              start: "top 80%",
              end: "bottom 20%",
              toggleActions: "play none none reverse",
            },
          },
        )
      }

      const statsItems = statsRef.current?.querySelectorAll(".stat-item")
      if (statsItems) {
        gsap.fromTo(
          statsItems,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: statsRef.current,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          },
        )
      }
    }
  }, [])

  const timelineData = [
    {
      year: "Early Career",
      title: "Dishwasher",
      description:
        "Started from humble beginnings, learning the fundamentals of kitchen operations and developing a deep respect for every aspect of culinary work.",
      icon: <ChefHat className="h-8 w-8" />,
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      year: "Growth Phase",
      title: "Line Cook",
      description:
        "Mastered basic cooking techniques and developed speed and precision under pressure in busy commercial kitchens.",
      icon: <Sparkles className="h-8 w-8" />,
      gradient: "from-green-500 to-emerald-500",
    },
    {
      year: "Specialization",
      title: "Sous Chef",
      description:
        "Led kitchen teams and refined signature cooking styles, focusing on Pakistani and international fusion cuisine.",
      icon: <Award className="h-8 w-8" />,
      gradient: "from-yellow-500 to-orange-500",
    },
    {
      year: "Recognition",
      title: "Head Chef",
      description:
        "Established reputation for innovative dishes and exceptional leadership in Karachi's competitive culinary scene.",
      icon: <Users className="h-8 w-8" />,
      gradient: "from-purple-500 to-pink-500",
    },
    {
      year: "Media Presence",
      title: "TV Personality",
      description:
        "Became a recognized face on television, sharing culinary expertise and inspiring home cooks across Pakistan.",
      icon: <ChefHat className="h-8 w-8" />,
      gradient: "from-red-500 to-rose-500",
    },
    {
      year: "Present",
      title: "Mentor & Educator",
      description:
        "Leading culinary education at 7chefs Institute, nurturing the next generation of Pakistani chefs and culinary artists.",
      icon: <Award className="h-8 w-8" />,
      gradient: "from-indigo-500 to-purple-500",
    },
  ]

  const stats = [
    { number: "15+", label: "Years Experience", icon: <ChefHat className="h-6 w-6" /> },
    { number: "500+", label: "Students Mentored", icon: <Users className="h-6 w-6" /> },
    { number: "8", label: "Awards Won", icon: <Award className="h-6 w-6" /> },
    { number: "25+", label: "TV Appearances", icon: <Sparkles className="h-6 w-6" /> },
  ]

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-24 bg-gradient-to-br from-muted/20 via-background to-muted/30 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[url('/subtle-pattern.png')] opacity-5" />
      <div className="absolute top-20 right-20 w-72 h-72 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-primary/5 via-transparent to-secondary/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <Badge
  variant="secondary"
  className="mb-6 text-sm font-medium px-6 py-3 !bg-gradient-to-r !from-primary/20 !to-secondary/20 !text-primary-foreground border border-primary/40 shadow-md"
>
  My Journey
</Badge>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-8 text-balance leading-tight">
            From Dishwasher to{" "}
            <span className="text-gradient bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
              Culinary Master
            </span>
          </h2>
          <p className="text-xl sm:text-2xl text-muted-foreground max-w-4xl mx-auto text-pretty leading-relaxed">
            Every great chef has a story. Mine began with washing dishes and evolved into a passion for creating
            extraordinary culinary experiences and mentoring the next generation.
          </p>
        </div>

        <div ref={statsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-20 max-w-5xl mx-auto">
          {stats.map((stat, index) => (
            <div key={index} className="stat-item group cursor-pointer">
              <Card className="text-center p-8 h-full bg-gradient-to-br from-card to-card/50 border border-primary/20 hover:border-primary/40 transition-all duration-500 hover:scale-105 hover:shadow-2xl backdrop-blur-sm">
                <CardContent className="p-0 space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                    {stat.icon}
                  </div>
                  <div className="space-y-2">
                    <div className="text-4xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                      {stat.number}
                    </div>
                    <div className="text-base text-muted-foreground font-medium">{stat.label}</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        <div ref={timelineRef} className="relative max-w-6xl mx-auto">
          <div
            className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-1 bg-gradient-to-b from-primary via-secondary to-primary rounded-full shadow-2xl"
            style={{ top: "6rem", height: "calc(100% - 8rem)" }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-primary via-secondary to-primary rounded-full animate-pulse opacity-50 scale-100" />
          </div>

          <div className="space-y-16 pt-24">
            {timelineData.map((item, index) => (
              <div
                key={index}
                className={`timeline-item flex items-center ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } flex-col md:flex-row`}
              >
                <div className={`w-full md:w-5/12 ${index % 2 === 0 ? "md:pr-16" : "md:pl-16"}`}>
                  <Card className="hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-3 hover:rotate-1 border-0 bg-gradient-to-br from-card via-card to-muted/30 backdrop-blur-sm overflow-hidden relative group">
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-700`}
                    />
                    <CardContent className="p-8 relative z-10">
                      <div className="flex items-start mb-6">
                        <div
                          className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center text-white mr-6 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-lg`}
                        >
                          {item.icon}
                        </div>
                        <div className="flex-1">
                          <Badge
                            variant="outline"
                            className="mb-3 text-xs font-semibold px-4 py-2 bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20"
                          >
                            {item.year}
                          </Badge>
                          <h3 className="text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                            {item.title}
                          </h3>
                        </div>
                      </div>
                      <p className="text-muted-foreground text-pretty leading-relaxed text-lg">{item.description}</p>
                    </CardContent>
                  </Card>
                </div>

                <div className="relative z-10 w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full border-4 border-background shadow-2xl flex-shrink-0 my-6 md:my-0 flex items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary rounded-full animate-ping opacity-30 scale-150" />
                  <div className="w-6 h-6 bg-white rounded-full shadow-inner" />
                </div>

                <div className="w-full md:w-5/12" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
