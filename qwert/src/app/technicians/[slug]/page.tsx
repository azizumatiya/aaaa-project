'use client'

import { useState, useEffect } from 'react'
import { Search, MapPin, Phone, Star, Filter, Grid, List, Calendar, Shield, Zap, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import { Checkbox } from '@/components/ui/checkbox'
import { Separator } from '@/components/ui/separator'
import Navigation from '@/components/Navigation'
import Link from 'next/link'

const technicians = [
  {
    id: '1',
    name: 'Rajesh Kumar',
    profession: 'Electrician',
    rating: 4.8,
    reviews: 127,
    experience: '12 years',
    phone: '+91 98765 43210',
    location: 'Andheri, Mumbai',
    available: true,
    verified: true,
    emergency: true,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
    specialties: ['Wiring', 'Panel Installation', 'Lighting', 'Generator Repair'],
    hourlyRate: 500,
    responseTime: '30 min'
  },
  {
    id: '2',
    name: 'Amit Sharma',
    profession: 'Electrician',
    rating: 4.6,
    reviews: 89,
    experience: '8 years',
    phone: '+91 98765 43211',
    location: 'Bandra, Mumbai',
    available: true,
    verified: true,
    emergency: false,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
    specialties: ['Wiring', 'Installation', 'Maintenance'],
    hourlyRate: 450,
    responseTime: '45 min'
  },
  {
    id: '3',
    name: 'Suresh Patel',
    profession: 'Electrician',
    rating: 4.9,
    reviews: 156,
    experience: '15 years',
    phone: '+91 98765 43212',
    location: 'Powai, Mumbai',
    available: false,
    verified: true,
    emergency: true,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
    specialties: ['Commercial Wiring', 'Panel Upgrades', 'Safety Inspection'],
    hourlyRate: 600,
    responseTime: '15 min'
  },
  {
    id: '4',
    name: 'Mahesh Deshmukh',
    profession: 'Electrician',
    rating: 4.5,
    reviews: 203,
    experience: '10 years',
    phone: '+91 98765 43213',
    location: 'Goregaon, Mumbai',
    available: true,
    verified: false,
    emergency: true,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
    specialties: ['Home Wiring', 'Repair Services', 'Installation'],
    hourlyRate: 400,
    responseTime: '60 min'
  },
  {
    id: '5',
    name: 'Vikram Singh',
    profession: 'Electrician',
    rating: 4.7,
    reviews: 94,
    experience: '6 years',
    phone: '+91 98765 43214',
    location: 'Dadar, Mumbai',
    available: true,
    verified: true,
    emergency: false,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
    specialties: ['LED Lighting', 'Energy Audit', 'Smart Home'],
    hourlyRate: 550,
    responseTime: '20 min'
  },
  {
    id: '6',
    name: 'Ramesh Kumar',
    profession: 'Electrician',
    rating: 4.4,
    reviews: 67,
    experience: '4 years',
    phone: '+91 98765 43215',
    location: 'Kurla, Mumbai',
    available: false,
    verified: false,
    emergency: false,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
    specialties: ['Basic Repairs', 'Installation'],
    hourlyRate: 350,
    responseTime: '90 min'
  }
]

const specialties = [
  'Wiring', 'Panel Installation', 'Lighting', 'Generator Repair',
  'Commercial Wiring', 'Panel Upgrades', 'Safety Inspection',
  'Home Wiring', 'Repair Services', 'Installation',
  'LED Lighting', 'Energy Audit', 'Smart Home',
  'Basic Repairs', 'Installation'
]

const availabilityOptions = [
  { value: 'all', label: 'All Technicians' },
  { value: 'available', label: 'Available Now' },
  { value: 'emergency', label: 'Emergency Services' }
]

export default function TechnicianCategoryPage({ params }: { params: { slug: string } }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [sortBy, setSortBy] = useState('rating')
  const [selectedSpecialties, setSelectedSpecialties] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState([0, 1000])
  const [availability, setAvailability] = useState('all')
  const [showFilters, setShowFilters] = useState(false)

  const getCategoryInfo = () => {
    const categoryMap: Record<string, { name: string; icon: string; color: string }> = {
      'electricians': { name: 'Electricians', icon: '⚡', color: 'bg-yellow-100 text-yellow-600' },
      'plumbers': { name: 'Plumbers', icon: '🔧', color: 'bg-blue-100 text-blue-600' },
      'ac-technicians': { name: 'AC Technicians', icon: '❄️', color: 'bg-cyan-100 text-cyan-600' },
      'carpenters': { name: 'Carpenters', icon: '🔨', color: 'bg-amber-100 text-amber-600' },
      'painters': { name: 'Painters', icon: '🎨', color: 'bg-purple-100 text-purple-600' },
      'mechanics': { name: 'Mechanics', icon: '🚗', color: 'bg-red-100 text-red-600' },
      'appliance-repair': { name: 'Appliance Repair', icon: '🔌', color: 'bg-green-100 text-green-600' },
      'cleaning-services': { name: 'Cleaning Services', icon: '🧹', color: 'bg-indigo-100 text-indigo-600' },
      'pest-control': { name: 'Pest Control', icon: '🐛', color: 'bg-orange-100 text-orange-600' }
    }
    return categoryMap[params.slug] || { name: 'Technicians', icon: '🔧', color: 'bg-gray-100 text-gray-600' }
  }

  const categoryInfo = getCategoryInfo()

  const handleSpecialtyChange = (specialty: string, checked: boolean) => {
    if (checked) {
      setSelectedSpecialties([...selectedSpecialties, specialty])
    } else {
      setSelectedSpecialties(selectedSpecialties.filter(s => s !== specialty))
    }
  }

  const filteredTechnicians = technicians.filter(technician => {
    const matchesSearch = technician.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         technician.location.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesSpecialty = selectedSpecialties.length === 0 || 
                            selectedSpecialties.some(specialty => 
                              technician.specialties.includes(specialty))
    const matchesPrice = technician.hourlyRate >= priceRange[0] && technician.hourlyRate <= priceRange[1]
    const matchesAvailability = availability === 'all' || 
                              (availability === 'available' && technician.available) ||
                              (availability === 'emergency' && technician.emergency)

    return matchesSearch && matchesSpecialty && matchesPrice && matchesAvailability
  })

  const sortedTechnicians = [...filteredTechnicians].sort((a, b) => {
    switch (sortBy) {
      case 'rating':
        return b.rating - a.rating
      case 'reviews':
        return b.reviews - a.reviews
      case 'experience':
        return parseInt(b.experience) - parseInt(a.experience)
      case 'price':
        return a.hourlyRate - b.hourlyRate
      case 'response':
        return parseInt(a.responseTime) - parseInt(b.responseTime)
      default:
        return 0
    }
  })

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <Navigation />

      <div className="container mx-auto px-4 py-6">
        <div className="flex gap-6">
          {/* Filters Sidebar */}
          <aside className={`${showFilters ? 'block' : 'hidden'} lg:block w-80 flex-shrink-0`}>
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Filters</CardTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowFilters(!showFilters)}
                    className="lg:hidden"
                  >
                    ×
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Sort By */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Sort By</label>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="rating">Highest Rated</SelectItem>
                      <SelectItem value="reviews">Most Reviews</SelectItem>
                      <SelectItem value="experience">Most Experience</SelectItem>
                      <SelectItem value="price">Lowest Price</SelectItem>
                      <SelectItem value="response">Fastest Response</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Separator />

                {/* Availability */}
                <div>
                  <label className="text-sm font-medium mb-3 block">Availability</label>
                  <div className="space-y-2">
                    {availabilityOptions.map((option) => (
                      <div key={option.value} className="flex items-center space-x-2">
                        <Checkbox
                          id={option.value}
                          checked={availability === option.value}
                          onCheckedChange={(checked) => setAvailability(option.value)}
                        />
                        <label htmlFor={option.value} className="text-sm">
                          {option.label}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Specialties */}
                <div>
                  <label className="text-sm font-medium mb-3 block">Specialties</label>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {specialties.map((specialty) => (
                      <div key={specialty} className="flex items-center space-x-2">
                        <Checkbox
                          id={specialty}
                          checked={selectedSpecialties.includes(specialty)}
                          onCheckedChange={(checked) => handleSpecialtyChange(specialty, checked as boolean)}
                        />
                        <label htmlFor={specialty} className="text-sm">
                          {specialty}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Price Range */}
                <div>
                  <label className="text-sm font-medium mb-3 block">
                    Hourly Rate: ₹{priceRange[0]} - ₹{priceRange[1]}
                  </label>
                  <div className="px-2">
                    <Slider
                      value={priceRange}
                      onValueChange={setPriceRange}
                      max={1000}
                      min={0}
                      step={50}
                      className="w-full"
                    />
                  </div>
                </div>

                <Button variant="outline" className="w-full" onClick={() => {
                  setSelectedSpecialties([])
                  setPriceRange([0, 1000])
                  setAvailability('all')
                }}>
                  Clear All Filters
                </Button>
              </CardContent>
            </Card>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            {/* Mobile Filter Toggle */}
            <div className="lg:hidden mb-4">
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className="w-full"
              >
                <Filter className="h-4 w-4 mr-2" />
                Filters
              </Button>
            </div>

            {/* Results Count */}
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className={`w-8 h-8 rounded-full ${categoryInfo.color} flex items-center justify-center`}>
                  <span className="text-lg">{categoryInfo.icon}</span>
                </div>
                <h1 className="text-2xl font-bold text-gray-900">{categoryInfo.name}</h1>
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Technician Listings */}
            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {sortedTechnicians.map((technician) => (
                  <Link key={technician.id} href={`/technician/${technician.id}`}>
                    <Card className="hover:shadow-xl transition-shadow cursor-pointer group">
                      <div className="relative">
                        <img
                          src={technician.image}
                          alt={technician.name}
                          className="w-full h-48 object-cover rounded-t-lg"
                        />
                        {technician.verified && (
                          <Badge className="absolute top-2 left-2 bg-green-600">
                            <Shield className="h-3 w-3 mr-1" />
                            Verified
                          </Badge>
                        )}
                        {technician.emergency && (
                          <Badge className="absolute top-2 right-2 bg-red-600">
                            <Zap className="h-3 w-3 mr-1" />
                            Emergency
                          </Badge>
                        )}
                        {technician.available && (
                          <div className="absolute bottom-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                            Available Now
                          </div>
                        )}
                      </div>
                      <CardContent className="p-4">
                        <CardTitle className="text-lg mb-2 group-hover:text-blue-600 transition">
                          {technician.name}
                        </CardTitle>
                        <CardDescription className="text-sm text-gray-600 mb-3">
                          {technician.profession} • {technician.experience}
                        </CardDescription>
                        <div className="flex items-center mb-3">
                          <Star className="h-4 w-4 text-yellow-400 fill-current" />
                          <span className="text-sm font-semibold ml-1">{technician.rating}</span>
                          <span className="text-sm text-gray-500 ml-1">({technician.reviews} reviews)</span>
                        </div>
                        <div className="space-y-1 text-sm text-gray-600">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center">
                              <MapPin className="h-3 w-3 mr-2 text-gray-400" />
                              <span className="truncate">{technician.location}</span>
                            </div>
                            <div className="flex items-center">
                              <Clock className="h-3 w-3 mr-2 text-gray-400" />
                              <span>{technician.responseTime}</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center">
                              <Phone className="h-3 w-3 mr-2 text-gray-400" />
                              <span>{technician.phone}</span>
                            </div>
                            <div className="text-blue-600 font-semibold">
                              ₹{technician.hourlyRate}/hr
                            </div>
                          </div>
                        </div>
                        <div className="mt-3">
                          <div className="flex flex-wrap gap-1">
                            {technician.specialties.slice(0, 3).map((specialty, index) => (
                              <Badge key={index} variant="secondary" className="text-xs">
                                {specialty}
                              </Badge>
                            ))}
                            {technician.specialties.length > 3 && (
                              <Badge variant="outline" className="text-xs">
                                +{technician.specialties.length - 3} more
                              </Badge>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {sortedTechnicians.map((technician) => (
                  <Link key={technician.id} href={`/technician/${technician.id}`}>
                    <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                      <CardContent className="p-4">
                        <div className="flex gap-4">
                          <img
                            src={technician.image}
                            alt={technician.name}
                            className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between mb-2">
                              <div>
                                <CardTitle className="text-lg group-hover:text-blue-600 transition">
                                  {technician.name}
                                </CardTitle>
                                <CardDescription className="text-sm text-gray-600">
                                  {technician.profession} • {technician.experience}
                                </CardDescription>
                              </div>
                              <div className="flex space-x-2 flex-shrink-0">
                                {technician.verified && (
                                  <Badge className="bg-green-600 text-xs">
                                    <Shield className="h-3 w-3 mr-1" />
                                    Verified
                                  </Badge>
                                )}
                                {technician.emergency && (
                                  <Badge className="bg-red-600 text-xs">
                                    <Zap className="h-3 w-3 mr-1" />
                                    Emergency
                                  </Badge>
                                )}
                              </div>
                            </div>
                            <div className="flex items-center mb-2">
                              <Star className="h-4 w-4 text-yellow-400 fill-current" />
                              <span className="text-sm font-semibold ml-1">{technician.rating}</span>
                              <span className="text-sm text-gray-500 ml-1">({technician.reviews} reviews)</span>
                            </div>
                            <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                              <div className="flex items-center">
                                <MapPin className="h-3 w-3 mr-2 text-gray-400" />
                                <span>{technician.location}</span>
                              </div>
                              <div className="flex items-center">
                                <Phone className="h-3 w-3 mr-2 text-gray-400" />
                                <span>{technician.phone}</span>
                              </div>
                              <div className="flex items-center">
                                <Clock className="h-3 w-3 mr-2 text-gray-400" />
                                <span>{technician.responseTime}</span>
                              </div>
                              <div className="text-blue-600 font-semibold">
                                ₹{technician.hourlyRate}/hr
                              </div>
                            </div>
                            <div className="mt-2">
                              <div className="flex flex-wrap gap-1">
                                {technician.specialties.map((specialty, index) => (
                                  <Badge key={index} variant="secondary" className="text-xs">
                                    {specialty}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            )}

            {/* No Results */}
            {sortedTechnicians.length === 0 && (
              <div className="text-center py-12">
                <div className="text-gray-400 text-lg mb-4">No technicians found</div>
                <p className="text-gray-600 mb-4">Try adjusting your filters or search criteria</p>
                <Button variant="outline" onClick={() => {
                  setSelectedSpecialties([])
                  setPriceRange([0, 1000])
                  setAvailability('all')
                  setSearchQuery('')
                }}>
                  Clear Filters
                </Button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}