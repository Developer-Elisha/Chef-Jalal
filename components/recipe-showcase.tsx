"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Clock, Users, ChefHat, Star } from "lucide-react"
import RecipeSidebar from "./recipe-sidebar"

export default function RecipeShowcase() {
  const sectionRef = useRef<HTMLElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const [selectedRecipe, setSelectedRecipe] = useState<(typeof recipes)[0] | null>(null)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [showAllRecipes, setShowAllRecipes] = useState(false)

  useEffect(() => {
    if (typeof window !== "undefined" && window.gsap) {
      const { gsap } = window
      gsap.registerPlugin(window.ScrollTrigger)

      const recipeCards = gridRef.current?.querySelectorAll(".recipe-card")
      if (recipeCards) {
        gsap.fromTo(
          recipeCards,
          { y: 80, opacity: 0, rotateX: 45 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 1,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: gridRef.current,
              start: "top 85%",
              end: "bottom 15%",
              toggleActions: "play none none reverse",
            },
          },
        )
      }
    }
  }, [])

  const recipes = [
    {
      title: "Karachi Biryani Royale",
      description: "A signature take on the classic Karachi biryani with aromatic spices and tender meat",
      image: "/delicious-karachi-biryani-with-aromatic-rice.png",
      cookTime: "2 hours",
      serves: "6-8",
      difficulty: "Advanced",
      category: "Main Course",
      rating: 4.9,
      featured: true,
    },
    {
      title: "Balti Lamb Karahi",
      description: "Traditional Baltistani lamb karahi with authentic mountain spices and fresh herbs",
      image: "/traditional-lamb-karahi-with-spices.png",
      cookTime: "1.5 hours",
      serves: "4-6",
      difficulty: "Intermediate",
      category: "Regional Specialty",
      rating: 4.8,
      featured: false,
    },
    {
      title: "Fusion Seekh Kebab",
      description: "Modern twist on classic seekh kebabs with international flavors and local spices",
      image: "/modern-seekh-kebabs-grilled.png",
      cookTime: "45 mins",
      serves: "4",
      difficulty: "Intermediate",
      category: "Appetizer",
      rating: 4.7,
      featured: true,
    },
    {
      title: "Saffron Kulfi Parfait",
      description: "Elevated traditional kulfi with saffron, pistachios, and rose petals",
      image: "/saffron-kulfi-with-pistachios.png",
      cookTime: "4 hours",
      serves: "6",
      difficulty: "Beginner",
      category: "Dessert",
      rating: 4.9,
      featured: false,
    },
    {
      title: "Chapli Kebab Sliders",
      description: "Contemporary presentation of traditional Chapli kebabs in slider format",
      image: "/chapli-kebab-sliders-modern.png",
      cookTime: "30 mins",
      serves: "8",
      difficulty: "Beginner",
      category: "Street Food",
      rating: 4.6,
      featured: false,
    },
    {
      title: "Haleem Risotto",
      description: "Creative fusion combining traditional haleem with Italian risotto techniques",
      image: "/haleem-risotto-fusion-dish.png",
      cookTime: "3 hours",
      serves: "4",
      difficulty: "Advanced",
      category: "Fusion",
      rating: 4.8,
      featured: true,
    },
    {
      title: "Peshawari Chapli Kebab",
      description: "Authentic Peshawari-style chapli kebabs with traditional spice blend and herbs",
      image: "/peshawari-chapli-kebab-with-herbs.png",
      cookTime: "40 mins",
      serves: "6",
      difficulty: "Intermediate",
      category: "Regional Specialty",
      rating: 4.7,
      featured: false,
    },
    {
      title: "Lahori Fish Curry",
      description: "Rich and aromatic fish curry from Lahore with traditional masala and coconut",
      image: "/lahori-fish-curry-with-spices.png",
      cookTime: "1 hour",
      serves: "4-5",
      difficulty: "Intermediate",
      category: "Main Course",
      rating: 4.6,
      featured: false,
    },
    {
      title: "Kashmiri Pulao",
      description: "Fragrant Kashmiri-style pulao with dry fruits, saffron, and aromatic spices",
      image: "/kashmiri-pulao-with-dry-fruits-and-saffron.png",
      cookTime: "1.5 hours",
      serves: "6-8",
      difficulty: "Advanced",
      category: "Rice Dish",
      rating: 4.8,
      featured: false,
    },
  ]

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

  const handleViewRecipe = (recipe: (typeof recipes)[0]) => {
    setSelectedRecipe(recipe)
    setIsSidebarOpen(true)
  }

  const handleCloseSidebar = () => {
    setIsSidebarOpen(false)
    setSelectedRecipe(null)
  }

  const displayedRecipes = showAllRecipes ? recipes : recipes.slice(0, 6)

  return (
    <>
      <section
        id="recipes"
        ref={sectionRef}
        className="py-24 bg-gradient-to-br from-muted/30 via-background to-muted/20 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-[url('/subtle-culinary-pattern.png')] opacity-5" />
        <div className="absolute top-32 right-16 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-32 left-16 w-80 h-80 bg-secondary/10 rounded-full blur-3xl animate-pulse" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <Badge variant="secondary" className="mb-6 text-sm font-medium px-4 py-2">
              Signature Dishes
            </Badge>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-8 text-balance leading-tight">
              Recipe <span className="text-gradient">Showcase</span>
            </h2>
            <p className="text-xl sm:text-2xl text-muted-foreground max-w-4xl mx-auto text-pretty leading-relaxed">
              Discover my signature recipes that blend traditional Pakistani flavors with modern culinary techniques and
              international influences.
            </p>
          </div>

          <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayedRecipes.map((recipe, index) => (
              <Card
                key={index}
                className={`recipe-card group overflow-hidden hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-2 border-0 bg-gradient-to-br from-card via-card to-muted/20 backdrop-blur-sm ${
                  recipe.featured ? "ring-2 ring-primary/20" : ""
                }`}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={recipe.image || "/placeholder.svg"}
                    alt={recipe.title}
                    className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="absolute top-4 right-4 flex flex-col gap-2">
                    <Badge className={getDifficultyColor(recipe.difficulty)}>{recipe.difficulty}</Badge>
                    {recipe.featured && <Badge className="bg-primary text-primary-foreground">Featured</Badge>}
                  </div>
                  <div className="absolute top-4 left-4">
                    <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm">
                      {recipe.category}
                    </Badge>
                  </div>

                  <div className="absolute bottom-4 right-4 flex items-center gap-1 bg-background/90 backdrop-blur-sm rounded-full px-3 py-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium">{recipe.rating}</span>
                  </div>
                </div>

                <CardContent className="p-8">
                  <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors duration-300 text-balance">
                    {recipe.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 text-pretty leading-relaxed">{recipe.description}</p>

                  <div className="grid grid-cols-3 gap-4 text-sm text-muted-foreground mb-6">
                    <div className="flex flex-col items-center text-center">
                      <Clock className="h-5 w-5 mb-1 text-primary" />
                      <span className="font-medium">{recipe.cookTime}</span>
                    </div>
                    <div className="flex flex-col items-center text-center">
                      <Users className="h-5 w-5 mb-1 text-primary" />
                      <span className="font-medium">Serves {recipe.serves}</span>
                    </div>
                    <div className="flex flex-col items-center text-center">
                      <ChefHat className="h-5 w-5 mb-1 text-primary" />
                      <span className="font-medium">{recipe.difficulty}</span>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    className="w-full group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all duration-300 bg-transparent font-medium cursor-pointer"
                    onClick={() => handleViewRecipe(recipe)}
                  >
                    View Recipe
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-16">
            <Button
              size="lg"
              className="text-lg px-10 py-4 shadow-lg hover:shadow-xl transition-shadow duration-300 cursor-pointer"
              onClick={() => setShowAllRecipes(!showAllRecipes)}
            >
              {showAllRecipes ? "Show Less Recipes" : "View All Recipes"}
            </Button>
          </div>
        </div>
      </section>

      <RecipeSidebar recipe={selectedRecipe} isOpen={isSidebarOpen} onClose={handleCloseSidebar} />
    </>
  )
}
