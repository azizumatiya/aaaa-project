"use client"

import { useState } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Search, Star, MapPin, Phone, Calendar, Wrench, Home, Car, Heart, Camera, Settings } from "lucide-react"

const serviceCategories = [
  {
    name: "Home Services",
    icon: Home,
    services: ["Electrician", "Plumber", "Carpenter", "Painter", "Cleaner", "Pest Control"],
    color: "bg-blue-100 text-blue-800"
  },
  {
    name: "Technical / IT",
    icon: Settings,
    services: ["Laptop Repair", "Mobile Repair", "CCTV Installation", "Internet Technician"],
    color: "bg-green-100 text-green-800"
  },
  {
    name: "Automotive",
    icon: Car,
    services: ["Car Mechanic", "Bike Service", "Car Wash"],
    color: "bg-red-100 text-red-800"
  },
  {
    name: "Personal Care",
    icon: Heart,
    services: ["Salon at Home", "Massage", "Fitness Trainer", "Makeup Artist"],
    color: "bg-pink-100 text-pink-800"
  },
  {
    name: "Events",
    icon: Camera,
    services: ["Photographer", "Event Planner", "DJ / Sound Setup"],
    color: "bg-purple-100 text-purple-800"
  },
  {
    name: "Professional Services",
    icon: Wrench,
    services: ["AC Repair", "RO Service", "Appliance Repair", "Interior Design"],
    color: "bg-orange-100 text-orange-800"
  }
]

const featuredTechnicians = [
  {
    id: "1",
    name: "John Smith",
    service: "Electrician",
    rating: 4.8,
    experience: "5 years",
    location: "New York",
    phone: "+1 234-567-8900",
    image: "/api/placeholder/100/100"
  },
  {
    id: "2",
    name: "Sarah Johnson",
    service: "Plumber",
    rating: 4.9,
    experience: "7 years",
    location: "Los Angeles",
    phone: "+1 234-567-8901",
    image: "/api/placeholder/100/100"
  },
  {
    id: "3",
    name: "Mike Wilson",
    service: "Carpenter",
    rating: 4.7,
    experience: "10 years",
    location: "Chicago",
    phone: "+1 234-567-8902",
    image: "/api/placeholder/100/100"
  }
]

export default function Home() {
  const { data: session } = useSession()
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("")

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    router.push(`/search?q=${encodeURIComponent(searchQuery)}&category=${selectedCategory}`)
  }

  const handleCategoryClick = (category: string) => {
    setSelectedCategory(category)
    router.push(`/search?category=${encodeURIComponent(category)}`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-2xl font-bold text-blue-600">ServiceHub</h1>
              </div>
              <nav className="ml-10 flex space-x-8">
                <Link href="/" className="text-gray-700 hover:text-blue-600">Home</Link>
                <Link href="/search" className="text-gray-700 hover:text-blue-600">Services</Link>
                <Link href="/about" className="text-gray-700 hover:text-blue-600">About</Link>
                <Link href="/contact" className="text-gray-700 hover:text-blue-600">Contact</Link>
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              {session ? (
                <Button onClick={() => {
                  if (session.user?.role === "ADMIN") {
                    router.push("/admin")
                  } else if (session.user?.role === "TECHNICIAN") {
                    router.push("/technician")
                  } else {
                    router.push("/user")
                  }
                }}>
                  Dashboard
                </Button>
              ) : (
                <>
                  <Button variant="outline" onClick={() => router.push("/auth/signin")}>
                    Sign In
                  </Button>
                  <Button onClick={() => router.push("/auth/signup")}>
                    Sign Up
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Find Trusted Service Providers Near You
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Connect with verified professionals for all your home and business needs
          </p>
          
          {/* Search Bar */}
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-8">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <Input
                  type="text"
                  placeholder="What service do you need?"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-12 text-lg"
                />
              </div>
              <Button type="submit" className="h-12 px-8">
                <Search className="w-5 h-5 mr-2" />
                Search
              </Button>
            </div>
          </form>
        </div>
      </section>

      {/* Service Categories */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Popular Service Categories
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {serviceCategories.map((category, index) => (
              <Card 
                key={index} 
                className="cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => handleCategoryClick(category.name)}
              >
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className={`p-3 rounded-lg ${category.color}`}>
                      <category.icon className="w-6 h-6" />
                    </div>
                    <CardTitle className="text-lg">{category.name}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {category.services.map((service, serviceIndex) => (
                      <Badge key={serviceIndex} variant="secondary" className="text-xs">
                        {service}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Technicians */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Featured Service Providers
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredTechnicians.map((technician) => (
              <Card key={technician.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                      <Wrench className="w-8 h-8 text-gray-500" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{technician.name}</CardTitle>
                      <CardDescription>{technician.service}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="font-medium">{technician.rating}</span>
                      <span className="text-gray-500">({technician.experience} experience)</span>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-600">
                      <MapPin className="w-4 h-4" />
                      <span>{technician.location}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-600">
                      <Phone className="w-4 h-4" />
                      <span>{technician.phone}</span>
                    </div>
                    <div className="flex space-x-2 pt-4">
                      <Button size="sm" className="flex-1">
                        <Phone className="w-4 h-4 mr-2" />
                        Call Now
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1">
                        <Calendar className="w-4 h-4 mr-2" />
                        Book
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">
            Are you a Service Provider?
          </h2>
          <p className="text-xl mb-8">
            Join our platform and grow your business with thousands of customers
          </p>
          <Button 
            size="lg" 
            variant="secondary"
            onClick={() => router.push("/auth/signup")}
          >
            Register as a Technician
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">ServiceHub</h3>
              <p className="text-gray-400">
                Connecting customers with trusted service providers since 2024.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-4">For Customers</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/search" className="hover:text-white">Search Services</Link></li>
                <li><Link href="/how-it-works" className="hover:text-white">How it Works</Link></li>
                <li><Link href="/support" className="hover:text-white">Support</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-4">For Professionals</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/become-technician" className="hover:text-white">Join as Technician</Link></li>
                <li><Link href="/resources" className="hover:text-white">Resources</Link></li>
                <li><Link href="/success-stories" className="hover:text-white">Success Stories</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/about" className="hover:text-white">About Us</Link></li>
                <li><Link href="/careers" className="hover:text-white">Careers</Link></li>
                <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400">
            <p>&copy; 2024 ServiceHub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}