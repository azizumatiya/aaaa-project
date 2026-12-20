"use client"

import { useState, useEffect, Suspense } from "react"
import { useSession } from "next-auth/react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Star, MapPin, Phone, Calendar, Filter, Wrench } from "lucide-react"

const mockTechnicians = [
  {
    id: "1",
    name: "John Smith",
    service: "Electrician",
    category: "Home Services",
    rating: 4.8,
    experience: "5 years",
    location: "New York",
    phone: "+1 234-567-8900",
    hourlyRate: 75,
    description: "Professional electrician with expertise in residential and commercial electrical work.",
    isAvailable: true
  },
  {
    id: "2",
    name: "Sarah Johnson",
    service: "Plumber",
    category: "Home Services",
    rating: 4.9,
    experience: "7 years",
    location: "Los Angeles",
    phone: "+1 234-567-8901",
    hourlyRate: 85,
    description: "Experienced plumber specializing in residential plumbing repairs and installations.",
    isAvailable: true
  },
  {
    id: "3",
    name: "Mike Wilson",
    service: "Carpenter",
    category: "Home Services",
    rating: 4.7,
    experience: "10 years",
    location: "Chicago",
    phone: "+1 234-567-8902",
    hourlyRate: 65,
    description: "Skilled carpenter offering custom woodworking and furniture repair services.",
    isAvailable: false
  },
  {
    id: "4",
    name: "Emily Davis",
    service: "Laptop Repair",
    category: "Technical / IT",
    rating: 4.6,
    experience: "4 years",
    location: "San Francisco",
    phone: "+1 234-567-8903",
    hourlyRate: 90,
    description: "Certified technician specializing in laptop repair and data recovery.",
    isAvailable: true
  },
  {
    id: "5",
    name: "Robert Brown",
    service: "Car Mechanic",
    category: "Automotive",
    rating: 4.5,
    experience: "8 years",
    location: "Houston",
    phone: "+1 234-567-8904",
    hourlyRate: 80,
    description: "ASE certified mechanic with expertise in both domestic and foreign vehicles.",
    isAvailable: true
  },
  {
    id: "6",
    name: "Lisa Garcia",
    service: "Salon at Home",
    category: "Personal Care",
    rating: 4.9,
    experience: "6 years",
    location: "Miami",
    phone: "+1 234-567-8905",
    hourlyRate: 70,
    description: "Professional hairstylist and makeup artist offering home salon services.",
    isAvailable: true
  }
]

const categories = [
  "All Categories",
  "Home Services",
  "Technical / IT",
  "Automotive",
  "Personal Care",
  "Events",
  "Professional Services"
]

function SearchContent() {
  const { data: session } = useSession()
  const router = useRouter()
  const searchParams = useSearchParams()
  
  const [searchQuery, setSearchQuery] = useState(searchParams.get("q") || "")
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") || "All Categories")
  const [filteredTechnicians, setFilteredTechnicians] = useState(mockTechnicians)
  const [filters, setFilters] = useState({
    minRating: 0,
    maxPrice: 200,
    availability: "all"
  })

  useEffect(() => {
    let filtered = mockTechnicians

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(tech => 
        tech.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tech.service.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tech.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // Filter by category
    if (selectedCategory && selectedCategory !== "All Categories") {
      filtered = filtered.filter(tech => tech.category === selectedCategory)
    }

    // Filter by rating
    filtered = filtered.filter(tech => tech.rating >= filters.minRating)

    // Filter by price
    filtered = filtered.filter(tech => tech.hourlyRate <= filters.maxPrice)

    // Filter by availability
    if (filters.availability === "available") {
      filtered = filtered.filter(tech => tech.isAvailable)
    }

    setFilteredTechnicians(filtered)
  }, [searchQuery, selectedCategory, filters])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    // Search is handled by useEffect
  }

  const handleBookNow = (technicianId: string) => {
    if (!session) {
      router.push("/auth/signin")
      return
    }
    router.push(`/book?technician=${technicianId}`)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Link href="/">
                  <h1 className="text-2xl font-bold text-blue-600">ServiceHub</h1>
                </Link>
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-1/4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Filter className="w-5 h-5 mr-2" />
                  Filters
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Category Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category
                  </label>
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Rating Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Minimum Rating: {filters.minRating}+
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="5"
                    step="0.5"
                    value={filters.minRating}
                    onChange={(e) => setFilters(prev => ({ ...prev, minRating: parseFloat(e.target.value) }))}
                    className="w-full"
                  />
                </div>

                {/* Price Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Max Hourly Rate: ${filters.maxPrice}
                  </label>
                  <input
                    type="range"
                    min="20"
                    max="200"
                    step="10"
                    value={filters.maxPrice}
                    onChange={(e) => setFilters(prev => ({ ...prev, maxPrice: parseInt(e.target.value) }))}
                    className="w-full"
                  />
                </div>

                {/* Availability Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Availability
                  </label>
                  <Select value={filters.availability} onValueChange={(value) => setFilters(prev => ({ ...prev, availability: value }))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All</SelectItem>
                      <SelectItem value="available">Available Now</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:w-3/4">
            {/* Search Bar */}
            <div className="mb-8">
              <form onSubmit={handleSearch} className="flex gap-4">
                <Input
                  type="text"
                  placeholder="Search for services or technicians..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1"
                />
                <Button type="submit">
                  <Search className="w-5 h-5 mr-2" />
                  Search
                </Button>
              </form>
            </div>

            {/* Results */}
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Search Results
              </h2>
              <p className="text-gray-600">
                Found {filteredTechnicians.length} service providers
              </p>
            </div>

            {/* Technician Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredTechnicians.map((technician) => (
                <Card key={technician.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                          <Wrench className="w-8 h-8 text-gray-500" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{technician.name}</CardTitle>
                          <CardDescription>{technician.service}</CardDescription>
                          <Badge variant="secondary" className="mt-1">
                            {technician.category}
                          </Badge>
                        </div>
                      </div>
                      <div className="flex flex-col items-end">
                        <div className="flex items-center space-x-1">
                          <Star className="w-4 h-4 text-yellow-500 fill-current" />
                          <span className="font-medium">{technician.rating}</span>
                        </div>
                        <Badge 
                          variant={technician.isAvailable ? "default" : "secondary"}
                          className="mt-1"
                        >
                          {technician.isAvailable ? "Available" : "Busy"}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4">{technician.description}</p>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center space-x-2 text-gray-600">
                        <Star className="w-4 h-4 text-yellow-500" />
                        <span>{technician.rating} rating ({technician.experience} experience)</span>
                      </div>
                      <div className="flex items-center space-x-2 text-gray-600">
                        <MapPin className="w-4 h-4" />
                        <span>{technician.location}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-gray-600">
                        <Phone className="w-4 h-4" />
                        <span>{technician.phone}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-gray-600">
                        <span className="font-medium">${technician.hourlyRate}/hr</span>
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      <Button 
                        size="sm" 
                        className="flex-1"
                        onClick={() => handleBookNow(technician.id)}
                        disabled={!technician.isAvailable}
                      >
                        <Calendar className="w-4 h-4 mr-2" />
                        Book Now
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1">
                        <Phone className="w-4 h-4 mr-2" />
                        Call
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredTechnicians.length === 0 && (
              <div className="text-center py-12">
                <Wrench className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No service providers found
                </h3>
                <p className="text-gray-600">
                  Try adjusting your search criteria or filters
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SearchContent />
    </Suspense>
  )
}