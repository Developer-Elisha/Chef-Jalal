"use client"

import { useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { X, Clock, Users, ChefHat, Star, Utensils } from "lucide-react"

interface Recipe {
  title: string
  description: string
  image: string
  cookTime: string
  serves: string
  difficulty: string
  category: string
  rating: number
  featured: boolean
  ingredients?: string[]
  instructions?: string[]
}

interface RecipeSidebarProps {
  recipe: Recipe | null
  isOpen: boolean
  onClose: () => void
}

export default function RecipeSidebar({ recipe, isOpen, onClose }: RecipeSidebarProps) {
  const sidebarRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window !== "undefined" && window.gsap) {
      const { gsap } = window

      if (isOpen && sidebarRef.current) {
        gsap.set(sidebarRef.current, { x: "100%" })
        gsap.to(sidebarRef.current, {
          x: "0%",
          duration: 0.5,
          ease: "power3.out",
        })
      }
    }
  }, [isOpen])

  const handleClose = () => {
    if (typeof window !== "undefined" && window.gsap && sidebarRef.current) {
      const { gsap } = window
      gsap.to(sidebarRef.current, {
        x: "100%",
        duration: 0.3,
        ease: "power2.in",
        onComplete: onClose,
      })
    } else {
      onClose()
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner":
        return "bg-green-100 text-green-800 border-green-200 dark:bg-green-900/30 dark:text-green-300 dark:border-green-700"
      case "Intermediate":
        return "bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-300 dark:border-yellow-700"
      case "Advanced":
        return "bg-red-100 text-red-800 border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-700"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-900/30 dark:text-gray-300 dark:border-gray-700"
    }
  }

  if (!isOpen || !recipe) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={handleClose}
      />

      {/* Sidebar */}
      <div
        ref={sidebarRef}
        className="fixed top-0 right-0 h-full w-[70%] bg-background border-l shadow-2xl z-50 overflow-y-auto"
      >
        <div className="relative">
          {/* Header */}
          <div className="sticky top-0 bg-background/95 backdrop-blur-sm border-b p-6 flex items-center justify-between z-10">
            <div className="flex items-center gap-3">
              <Utensils className="h-6 w-6 text-primary" />
              <h2 className="text-2xl font-bold">Recipe Details</h2>
            </div>
            <Button variant="ghost" size="icon" onClick={handleClose} className="hover:bg-muted">
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Content */}
          <div className="p-6">
            {/* Recipe Image */}
            <div className="relative mb-8 rounded-xl overflow-hidden">
              <img src={recipe.image || "/placeholder.svg"} alt={recipe.title} className="w-full h-80 object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              {/* Badges on image */}
              <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                <Badge variant="secondary" className="bg-background/90 backdrop-blur-sm">
                  {recipe.category}
                </Badge>
                <Badge className={getDifficultyColor(recipe.difficulty)}>{recipe.difficulty}</Badge>
                {recipe.featured && <Badge className="bg-primary text-primary-foreground">Featured</Badge>}
              </div>

              {/* Rating */}
              <div className="absolute bottom-4 right-4 flex items-center gap-1 bg-background/90 backdrop-blur-sm rounded-full px-3 py-2">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="font-medium">{recipe.rating}</span>
              </div>
            </div>

            {/* Recipe Title & Description */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold mb-4 text-balance">{recipe.title}</h1>
              <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et
                dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
              </p>
            </div>

            {/* Recipe Stats */}
            <div className="grid grid-cols-3 gap-6 mb-8 p-6 bg-muted/30 rounded-xl">
              <div className="text-center">
                <Clock className="h-8 w-8 mx-auto mb-2 text-primary" />
                <div className="font-semibold">{recipe.cookTime}</div>
                <div className="text-sm text-muted-foreground">Cook Time</div>
              </div>
              <div className="text-center">
                <Users className="h-8 w-8 mx-auto mb-2 text-primary" />
                <div className="font-semibold">Serves {recipe.serves}</div>
                <div className="text-sm text-muted-foreground">Portions</div>
              </div>
              <div className="text-center">
                <ChefHat className="h-8 w-8 mx-auto mb-2 text-primary" />
                <div className="font-semibold">{recipe.difficulty}</div>
                <div className="text-sm text-muted-foreground">Difficulty</div>
              </div>
            </div>

            {/* Ingredients */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold mb-4">Ingredients</h3>
              <div className="space-y-3">
                {[
                  "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
                  "Sed do eiusmod tempor incididunt ut labore et dolore",
                  "Ut enim ad minim veniam, quis nostrud exercitation",
                  "Duis aute irure dolor in reprehenderit in voluptate",
                  "Excepteur sint occaecat cupidatat non proident",
                  "Sunt in culpa qui officia deserunt mollit anim",
                  "Lorem ipsum dolor sit amet, consectetur adipiscing",
                  "Sed do eiusmod tempor incididunt ut labore",
                ].map((ingredient, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 bg-card rounded-lg">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <span className="text-sm">{ingredient}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Instructions */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold mb-4">Instructions</h3>
              <div className="space-y-4">
                {[
                  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
                  "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
                  "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
                  "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
                  "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.",
                  "Totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt.",
                ].map((instruction, index) => (
                  <div key={index} className="flex gap-4 p-4 bg-card rounded-lg">
                    <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                      {index + 1}
                    </div>
                    <p className="text-sm leading-relaxed">{instruction}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Chef's Tips */}
            <div className="mb-8 p-6 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-xl border border-primary/20">
              <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                <ChefHat className="h-5 w-5 text-primary" />
                Chef's Tips
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Lorem ipsum dolor sit amet, consectetur adipiscing elit</li>
                <li>• Sed do eiusmod tempor incididunt ut labore et dolore</li>
                <li>• Ut enim ad minim veniam, quis nostrud exercitation</li>
                <li>• Duis aute irure dolor in reprehenderit in voluptate</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
