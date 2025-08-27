"use client"

import { useEffect, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tv, Award, Users, BookOpen, Star, TrendingUp } from "lucide-react"

export default function CareerHighlights() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)
  const achievementsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window !== "undefined" && window.gsap) {
      const { gsap } = window
      gsap.registerPlugin(window.ScrollTrigger)

      const cards = cardsRef.current?.querySelectorAll(".highlight-card")
      if (cards) {
        gsap.fromTo(
          cards,
          { y: 100, opacity: 0, scale: 0.8, rotateX: 45 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            rotateX: 0,
            duration: 1,
            stagger: 0.15,
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: cardsRef.current,
              start: "top 80%",
              end: "bottom 20%",
              toggleActions: "play none none reverse",
            },
          },
        )
      }

      const achievements = achievementsRef.current?.querySelectorAll(".achievement-item")
      if (achievements) {
        gsap.fromTo(
          achievements,
          { x: -50, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: achievementsRef.current,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          },
        )
      }
    }
  }, [])

  const highlights = [
    {
      icon: <Tv className="h-10 w-10" />,
      title: "Television Appearances",
      description: "Featured on multiple cooking shows and culinary programs across Pakistani television networks",
      achievements: ["Morning Show Expert", "Cooking Competition Judge", "Culinary Consultant"],
      color: "from-blue-500 via-purple-500 to-purple-600",
      stats: "15+ Shows",
      bgPattern: "bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]",
    },
    {
      icon: <Award className="h-10 w-10" />,
      title: "Culinary Awards",
      description: "Recognized for excellence in Pakistani cuisine and innovative cooking techniques",
      achievements: ["Best Chef Karachi 2023", "Innovation in Cuisine", "Culinary Excellence Award"],
      color: "from-yellow-500 via-orange-500 to-orange-600",
      stats: "8 Awards",
      bgPattern: "bg-[radial-gradient(circle_at_50%_50%,rgba(245,158,11,0.1),transparent_50%)]",
    },
    {
      icon: <Users className="h-10 w-10" />,
      title: "Workshop Leadership",
      description: "Conducted hundreds of workshops for aspiring chefs and cooking enthusiasts",
      achievements: ["500+ Students Trained", "Corporate Workshops", "International Seminars"],
      color: "from-green-500 via-teal-500 to-teal-600",
      stats: "500+ Students",
      bgPattern: "bg-[radial-gradient(circle_at_50%_50%,rgba(34,197,94,0.1),transparent_50%)]",
    },
    {
      icon: <BookOpen className="h-10 w-10" />,
      title: "Educational Impact",
      description: "Leading culinary education and curriculum development at prestigious institutes",
      achievements: ["7chefs Institute Faculty", "Curriculum Developer", "Mentorship Programs"],
      color: "from-purple-500 via-pink-500 to-pink-600",
      stats: "5+ Years",
      bgPattern: "bg-[radial-gradient(circle_at_50%_50%,rgba(168,85,247,0.1),transparent_50%)]",
    },
  ]

  const majorAchievements = [
    {
      title: "Featured on National TV",
      description: "Regular appearances on Pakistan's top cooking shows",
      icon: <Star className="h-5 w-5" />,
    },
    {
      title: "7chefs Institute Leadership",
      description: "Leading culinary education and mentorship programs",
      icon: <TrendingUp className="h-5 w-5" />,
    },
    {
      title: "Award-Winning Chef",
      description: "Multiple recognitions for culinary excellence",
      icon: <Award className="h-5 w-5" />,
    },
    {
      title: "500+ Students Mentored",
      description: "Trained the next generation of Pakistani chefs",
      icon: <Users className="h-5 w-5" />,
    },
  ]

  return (
    <section
      id="career"
      ref={sectionRef}
      className="py-24 bg-gradient-to-br from-background via-muted/10 to-background relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[url('/subtle-pattern.png')] opacity-5" />
      <div className="absolute top-40 left-10 w-64 h-64 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-40 right-10 w-80 h-80 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-primary/5 via-transparent to-secondary/5 rounded-full blur-3xl animate-pulse" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <Badge
            variant="secondary"
            className="mb-6 text-sm font-medium px-6 py-3 bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20"
          >
            Achievements
          </Badge>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-8 text-balance leading-tight">
            Career{" "}
            <span className="text-gradient bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
              Highlights
            </span>
          </h2>
          <p className="text-xl sm:text-2xl text-muted-foreground max-w-4xl mx-auto text-pretty leading-relaxed">
            A journey marked by dedication, innovation, and a commitment to excellence in the culinary arts and
            education.
          </p>
        </div>

        <div ref={achievementsRef} className="mb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {majorAchievements.map((achievement, index) => (
              <div
                key={index}
                className="achievement-item p-6 rounded-2xl bg-gradient-to-br from-card via-card to-muted/30 backdrop-blur-sm border border-primary/10 hover:border-primary/30 transition-all duration-500 hover:scale-105 hover:shadow-xl text-center group"
              >
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
                  {achievement.icon}
                </div>
                <h3 className="font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                  {achievement.title}
                </h3>
                <p className="text-sm text-muted-foreground text-pretty">{achievement.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {highlights.map((highlight, index) => (
            <Card
              key={index}
              className={`highlight-card group hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-4 hover:rotate-1 border-0 bg-gradient-to-br from-card via-card to-muted/20 backdrop-blur-sm overflow-hidden relative ${highlight.bgPattern}`}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${highlight.color} opacity-0 group-hover:opacity-15 transition-all duration-700`}
              />
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

              <CardHeader className="pb-6 relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <div
                    className={`w-20 h-20 rounded-3xl bg-gradient-to-br ${highlight.color} flex items-center justify-center text-white group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-2xl relative overflow-hidden`}
                  >
                    <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    {highlight.icon}
                  </div>
                  <Badge
                    variant="outline"
                    className="text-lg font-bold px-6 py-3 bg-background/90 backdrop-blur-sm border-2 group-hover:border-primary/50 group-hover:bg-primary/10 transition-all duration-300"
                  >
                    {highlight.stats}
                  </Badge>
                </div>
                <CardTitle className="text-2xl sm:text-3xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                  {highlight.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="relative z-10">
                <p className="text-muted-foreground mb-8 text-pretty text-lg leading-relaxed">
                  {highlight.description}
                </p>
                <div className="flex flex-wrap gap-3">
                  {highlight.achievements.map((achievement, achievementIndex) => (
                    <Badge
                      key={achievementIndex}
                      variant="outline"
                      className="group-hover:border-primary/50 group-hover:bg-primary/10 group-hover:text-primary transition-all duration-300 px-4 py-2 text-sm font-medium bg-background/50 backdrop-blur-sm"
                    >
                      {achievement}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
