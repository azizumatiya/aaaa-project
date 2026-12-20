'use client'

import { useState, useEffect } from 'react'
import { Search, MapPin, Phone, Star, Wrench, Zap, Shield, Clock, ChevronRight, User, Calendar, Filter, Grid, List } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Checkbox } from '@/components/ui/checkbox'
import { Separator } from '@/components/ui/separator'
import Navigation from '@/components/Navigation'
import Link from 'next/link'

const technicianCategories = [
  { name: 'Electricians', icon: '⚡', slug: 'electricians', color: 'bg-yellow-100 text-yellow-600', count: 245 },
  { name: 'Plumbers', icon: '🔧', slug: 'plumbers', color: 'bg-blue-100 text-blue-600', count: 189 },
  { name: 'AC Technicians', icon: '❄️', slug: 'ac-technicians', color: 'bg-cyan-100 text-cyan-600', count: 167 },
  { name: 'Carpenters', icon: '🔨', slug: 'carpenters', color: 'bg-amber-100 text-amber-600', count: 134 },
  { name: 'Painters', icon: '🎨', slug: 'painters', color: 'bg-purple-100 text-purple-600', count: 156 },
  { name: 'Mechanics', icon: '🚗', slug: 'mechanics', color: 'bg-red-100 text-red-600', count: 298 },
  { name: 'Appliance Repair', icon: '🔌', slug: 'appliance-repair', color: 'bg-green-100 text-green-600', count: 143 },
  { name: 'Cleaning Services', icon: '🧹', slug: 'cleaning-services', color: 'bg-indigo-100 text-indigo-600', count: 201 },
  { name: 'Pest Control', icon: '🐛', slug: 'pest-control', color: 'bg-orange-100 text-orange-600', count: 87 }
]

const featuredTechnicians = [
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
    specialties: ['Wiring', 'Panel Installation', 'Lighting', 'Generator Repair']
  },
  {
    id: '2',
    name: 'Amit Sharma',
    profession: 'Plumber',
    rating: 4.6,
    reviews: 89,
    experience: '8 years',
    phone: '+91 98765 43211',
    location: 'Bandra, Mumbai',
    available: true,
    verified: true,
    emergency: false,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
    specialties: ['Pipe Repair', 'Installation', 'Drain Cleaning', 'Water Heater']
  },
  {
    id: '3',
    name: 'Suresh Patel',
    profession: 'AC Technician',
    rating: 4.9,
    reviews: 156,
    experience: '15 years',
    phone: '+91 98765 43212',
    location: 'Powai, Mumbai',
    available: false,
    verified: true,
    emergency: true,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
    specialties: ['AC Installation', 'AC Repair', 'Gas Filling', 'Annual Maintenance']
  },
  {
    id: '4',
    name: 'Mahesh Deshmukh',
    profession: 'Mechanic',
    rating: 4.5,
    reviews: 203,
    experience: '10 years',
    phone: '+91 98765 43213',
    location: 'Goregaon, Mumbai',
    available: true,
    verified: false,
    emergency: true,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
    specialties: ['Car Repair', 'Bike Service', 'Diagnostics', 'Oil Change']
  }
]

const emergencyServices = [
  { name: '24/7 Electricians', icon: '⚡', phone: '+91 800-123-4567', description: 'Electrical emergencies anytime' },
  { name: 'Emergency Plumbers', icon: '🔧', phone: '+91 800-123-4568', description: 'Pipe bursts, leaks, blockages' },
  { name: 'AC Emergency', icon: '❄️', phone: '+91 800-123-4569', description: 'AC breakdowns, cooling issues' },
  { name: 'Urgent Mechanics', icon: '🚗', phone: '+91 800-123-4570', description: 'Vehicle breakdown assistance' }
]

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [location, setLocation] = useState('')
  const [isSearching, setIsSearching] = useState(false)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [showEmergencyOnly, setShowEmergencyOnly] = useState(false)

  const handleSearch = () => {
    setIsSearching(true)
    setTimeout(() => {
      setIsSearching(false)
      console.log('Searching technicians:', { searchQuery, selectedCategory, location, showEmergencyOnly })
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Find Trusted Technicians Near You
            </h1>
            <p className="text-xl mb-8 text-blue-100">
              Verified professionals for all your home and business needs
            </p>

            {/* Search Bar */}
            <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-xl p-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="md:col-span-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <Input
                      placeholder="Search for technicians or services..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 h-12 text-lg text-gray-900"
                    />
                  </div>
                </div>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <Input
                    placeholder="Your Location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="pl-10 h-12 text-lg text-gray-900"
                  />
                </div>
                <Button 
                  onClick={handleSearch}
                  disabled={isSearching}
                  className="h-12 bg-blue-600 hover:bg-blue-700 text-lg font-semibold"
                >
                  {isSearching ? 'Searching...' : 'Find Technicians'}
                </Button>
              </div>
              <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="text-gray-900">
                    <SelectValue placeholder="All Categories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {technicianCategories.map((category) => (
                      <SelectItem key={category.slug} value={category.slug}>
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emergency"
                    checked={showEmergencyOnly}
                    onCheckedChange={(checked) => setShowEmergencyOnly(checked as boolean)}
                  />
                  <label htmlFor="emergency" className="text-sm text-gray-900 font-medium">
                    Emergency Services Only
                  </label>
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
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Services */}
      <section className="bg-red-50 border-b border-red-200 py-8">
        <div className="container mx-auto px-4">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-red-800 mb-2">Emergency Services</h2>
            <p className="text-red-600">24/7 emergency assistance available</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {emergencyServices.map((service, index) => (
              <Card key={index} className="border-red-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-4 text-center">
                  <div className="text-3xl mb-2">{service.icon}</div>
                  <h3 className="font-semibold text-red-800 mb-1">{service.name}</h3>
                  <p className="text-sm text-red-600 mb-3">{service.description}</p>
                  <div className="bg-red-100 rounded-lg p-3">
                    <p className="text-red-800 font-bold">{service.phone}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Technician Categories */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Browse by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {technicianCategories.map((category) => (
            <Link
              key={category.slug}
              href={`/technicians/${category.slug}`}
              className="group"
            >
              <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-blue-200">
                <CardContent className="p-4 text-center">
                  <div className={`w-12 h-12 rounded-full ${category.color} flex items-center justify-center mx-auto mb-2 group-hover:scale-110 transition-transform text-2xl`}>
                    {category.icon}
                  </div>
                  <p className="text-sm font-medium text-gray-700">{category.name}</p>
                  <p className="text-xs text-gray-500">{category.count} available</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Technicians */}
      <section className="bg-gray-100 py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Top Rated Technicians</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredTechnicians.map((technician) => (
              <Link key={technician.id} href={`/technician/${technician.id}`}>
                <Card className="hover:shadow-xl transition-shadow cursor-pointer group">
                  <div className="relative">
                    <img
                      src={technician.image}
                      alt={technician.name}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                    {technician.verified && (
                      <Badge className="absolute top-2 right-2 bg-green-600">
                        <Shield className="h-3 w-3 mr-1" />
                        Verified
                      </Badge>
                    )}
                    {technician.emergency && (
                      <Badge className="absolute top-2 left-2 bg-red-600">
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
                      <div className="flex items-center">
                        <MapPin className="h-3 w-3 mr-2 text-gray-400" />
                        <span className="truncate">{technician.location}</span>
                      </div>
                      <div className="flex items-center">
                        <Phone className="h-3 w-3 mr-2 text-gray-400" />
                        <span>{technician.phone}</span>
                      </div>
                    </div>
                    <div className="mt-3">
                      <div className="flex flex-wrap gap-1">
                        {technician.specialties.slice(0, 2).map((specialty, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {specialty}
                          </Badge>
                        ))}
                        {technician.specialties.length > 2 && (
                          <Badge variant="outline" className="text-xs">
                            +{technician.specialties.length - 2} more
                          </Badge>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Search</h3>
            <p className="text-gray-600">Find technicians by service, location, or availability</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <User className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Compare</h3>
            <p className="text-gray-600">Check ratings, reviews, and expertise</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Phone className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Contact</h3>
            <p className="text-gray-600">Call or message directly for quotes</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Book</h3>
            <p className="text-gray-600">Schedule service at your convenience</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Wrench className="h-6 w-6 text-blue-400" />
                <h3 className="text-lg font-bold">TechFinder</h3>
              </div>
              <p className="text-gray-400 text-sm">
                Your trusted technician directory
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Popular Services</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="#" className="hover:text-blue-400">Electricians</Link></li>
                <li><Link href="#" className="hover:text-blue-400">Plumbers</Link></li>
                <li><Link href="#" className="hover:text-blue-400">AC Technicians</Link></li>
                <li><Link href="#" className="hover:text-blue-400">Mechanics</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">For Technicians</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="#" className="hover:text-blue-400">Register as Technician</Link></li>
                <li><Link href="#" className="hover:text-blue-400">Upgrade Profile</Link></li>
                <li><Link href="#" className="hover:text-blue-400">Get Verified</Link></li>
                <li><Link href="#" className="hover:text-blue-400">Success Stories</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Support</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="#" className="hover:text-blue-400">Help Center</Link></li>
                <li><Link href="#" className="hover:text-blue-400">Safety Tips</Link></li>
                <li><Link href="#" className="hover:text-blue-400">Terms of Service</Link></li>
                <li><Link href="#" className="hover:text-blue-400">Contact Us</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>© 2024 TechFinder. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}