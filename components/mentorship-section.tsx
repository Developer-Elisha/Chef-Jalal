"use client"

import { useEffect, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { GraduationCap, Users, Award, TrendingUp } from "lucide-react"

export default function MentorshipSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window !== "undefined" && window.gsap) {
      const { gsap } = window
      gsap.registerPlugin(window.ScrollTrigger)

      // Stats animation
      const statNumbers = statsRef.current?.querySelectorAll(".stat-number")
      if (statNumbers) {
        statNumbers.forEach((stat) => {
          const target = Number.parseInt(stat.textContent || "0")
          gsap.fromTo(
            stat,
            { textContent: 0 },
            {
              textContent: target,
              duration: 2,
              ease: "power2.out",
              snap: { textContent: 1 },
              scrollTrigger: {
                trigger: stat,
                start: "top 80%",
                toggleActions: "play none none reverse",
              },
            },
          )
        })
      }

      // Cards animation
      const cards = cardsRef.current?.querySelectorAll(".mentorship-card")
      if (cards) {
        gsap.fromTo(
          cards,
          { x: -100, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: cardsRef.current,
              start: "top 80%",
              end: "bottom 20%",
              toggleActions: "play none none reverse",
            },
          },
        )
      }
    }
  }, [])

  const stats = [
    { number: 500, label: "Students Mentored", suffix: "+" },
    { number: 50, label: "Workshops Conducted", suffix: "+" },
    { number: 15, label: "Years of Teaching", suffix: "" },
    { number: 95, label: "Success Rate", suffix: "%" },
  ]

  const programs = [
    {
      icon: <GraduationCap className="h-8 w-8" />,
      title: "Professional Chef Program",
      description:
        "Comprehensive 12-month program covering all aspects of professional cooking, from basic techniques to advanced culinary arts.",
      features: ["Hands-on Training", "Industry Placement", "Certification", "Ongoing Support"],
      duration: "12 months",
      level: "Beginner to Advanced",
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Culinary Workshops",
      description:
        "Intensive weekend workshops focusing on specific cuisines, techniques, and skills for cooking enthusiasts.",
      features: ["Small Groups", "Practical Learning", "Recipe Collection", "Certificate"],
      duration: "2-3 days",
      level: "All Levels",
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: "Master Classes",
      description:
        "Advanced sessions for professional chefs looking to refine their skills and learn signature techniques.",
      features: ["Expert Techniques", "Industry Secrets", "Networking", "Advanced Certification"],
      duration: "1 day",
      level: "Professional",
    },
  ]

  return (
    <section id="mentorship" ref={sectionRef} className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 text-sm font-medium">
            Education & Mentorship
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-balance">
            7chefs Institute of <span className="text-gradient">Culinary Arts</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Nurturing the next generation of culinary professionals through comprehensive education, hands-on training,
            and personalized mentorship.
          </p>
        </div>

        {/* Stats Section */}
        <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                <span className="stat-number">{stat.number}</span>
                <span>{stat.suffix}</span>
              </div>
              <p className="text-muted-foreground font-medium">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Programs */}
        <div ref={cardsRef} className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {programs.map((program, index) => (
            <Card
              key={index}
              className="mentorship-card group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border-0 bg-gradient-to-br from-card to-muted/30"
            >
              <CardHeader className="pb-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform duration-300">
                  {program.icon}
                </div>
                <CardTitle className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                  {program.title}
                </CardTitle>
                <div className="flex space-x-2 mt-2">
                  <Badge variant="outline" className="text-xs">
                    {program.duration}
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    {program.level}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-6 text-pretty">{program.description}</p>
                <div className="space-y-2 mb-6">
                  {program.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-2">
                      <TrendingUp className="h-4 w-4 text-primary" />
                      <span className="text-sm text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
                <Button
                  variant="outline"
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 bg-transparent"
                >
                  Learn More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center bg-gradient-to-r from-primary/10 to-secondary/10 rounded-3xl p-8 md:p-12">
          <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">Ready to Start Your Culinary Journey?</h3>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
            Join hundreds of successful graduates who have transformed their passion for cooking into thriving culinary
            careers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8 py-3">
              Apply Now
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-3 bg-transparent">
              Schedule a Visit
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
