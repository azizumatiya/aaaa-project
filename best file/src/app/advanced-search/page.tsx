'use client'

import { useState } from 'react'
import { Search, MapPin, Filter, SlidersHorizontal, Calendar, Clock, Star, DollarSign, Shield, Zap } from 'lucide-react'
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

const advancedFilters = {
  availability: ['Available Now', 'Available Today', 'Available This Week', 'Available Next Week'],
  experience: ['0-2 years', '3-5 years', '6-10 years', '10-15 years', '15+ years'],
  responseTime: ['Within 30 min', 'Within 1 hour', 'Within 2 hours', 'Within 24 hours'],
  languages: ['Hindi', 'English', 'Marathi', 'Gujarati', 'Tamil', 'Telugu'],
  certifications: ['Government Licensed', 'ISO Certified', 'Quality Assured', 'Background Verified'],
  workingHours: ['24/7', 'Regular Business Hours', 'Flexible Hours', 'Weekend Only']
}

const recentSearches = [
  { query: 'Electrician for wiring repair', category: 'Electricians', time: '2 hours ago' },
  { query: 'AC not cooling properly', category: 'AC Technicians', time: '5 hours ago' },
  { query: 'Emergency plumber in Andheri', category: 'Plumbers', time: '1 day ago' },
  { query: 'Carpenter for furniture making', category: 'Carpenters', time: '3 days ago' }
]

export default function AdvancedSearchPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [location, setLocation] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const [sortBy, setSortBy] = useState('relevance')
  const [priceRange, setPriceRange] = useState([0, 1000])
  const [minRating, setMinRating] = useState(0)
  const [availability, setAvailability] = useState('all')
  const [experience, setExperience] = useState('all')
  const [responseTime, setResponseTime] = useState('all')
  const [languages, setLanguages] = useState<string[]>([])
  const [certifications, setCertifications] = useState<string[]>([])
  const [workingHours, setWorkingHours] = useState('all')

  const handleSearch = () => {
    console.log('Advanced search:', {
      searchQuery, category, location, sortBy, priceRange, minRating,
      availability, experience, responseTime, languages, certifications, workingHours
    })
  }

  const handleLanguageChange = (language: string, checked: boolean) => {
    if (checked) {
      setLanguages([...languages, language])
    } else {
      setLanguages(languages.filter(l => l !== language))
    }
  }

  const handleCertificationChange = (cert: string, checked: boolean) => {
    if (checked) {
      setCertifications([...certifications, cert])
    } else {
      setCertifications(certifications.filter(c => c !== cert))
    }
  }

  const clearAllFilters = () => {
    setPriceRange([0, 1000])
    setMinRating(0)
    setAvailability('all')
    setExperience('all')
    setResponseTime('all')
    setLanguages([])
    setCertifications([])
    setWorkingHours('all')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <Navigation />

      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Search Area */}
          <div className="lg:col-span-3">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <SlidersHorizontal className="h-5 w-5 mr-2" />
                  Advanced Search
                </CardTitle>
                <CardDescription>
                  Find the perfect technician with detailed filters
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Basic Search */}
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Search Query</label>
                    <Input
                      placeholder="What service do you need?"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Category</label>
                      <Select value={category} onValueChange={setCategory}>
                        <SelectTrigger>
                          <SelectValue placeholder="All Categories" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Categories</SelectItem>
                          <SelectItem value="electricians">Electricians</SelectItem>
                          <SelectItem value="plumbers">Plumbers</SelectItem>
                          <SelectItem value="ac-technicians">AC Technicians</SelectItem>
                          <SelectItem value="carpenters">Carpenters</SelectItem>
                          <SelectItem value="painters">Painters</SelectItem>
                          <SelectItem value="mechanics">Mechanics</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Location</label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <Input
                          placeholder="Enter your location"
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          className="pl-10 w-full"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Sort Options */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Sort By</label>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="relevance">Most Relevant</SelectItem>
                      <SelectItem value="rating">Highest Rated</SelectItem>
                      <SelectItem value="price-lowest">Lowest Price</SelectItem>
                      <SelectItem value="response-time">Fastest Response</SelectItem>
                      <SelectItem value="experience">Most Experienced</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Separator />

                {/* Advanced Filters */}
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold mb-4">Advanced Filters</h3>
                  
                <label className="text-sm font-medium mb-3 block">
                      Minimum Rating: {minRating}+} Stars
                    </label>
                    <Slider
                      value={[minRating]}
                      onValueChange={(value) => setMinRating(value[0])}
                      max={1000}
                      min={0}
                      step={50}
                      className="w-full"
                    />
                  </div>

                  {/* Rating */}
                  <div>
                              <label className="text-sm font-medium mb-3 block">
                      Minimum Rating: {minRating}+} Stars
                    </label>
                    <Slider
                      value={[minRating]}
                      onValueChange={(value) => setMinRating(value[0])}
                      max={5}
                      min={0}
                      step={1}
                      className="w-full"
                    />
                  </div>

                  {/* Availability */}
                  <div>
                    <label className="text-sm font-medium mb-3 block">Availability</label>
                    <Select value={availability} onValueChange={setAvailability}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Any Availability</SelectItem>
                        {advancedFilters.availability.map((option) => (
                          <SelectItem key={option} value={option.toLowerCase()}>
                            {option}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Experience */}
                  <div>
                    <label className="text-sm font-medium mb-3 block">Experience</label>
                    <Select value={experience} onValueChange={setExperience}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Any Experience</SelectItem>
                        {advancedFilters.experience.map((option) => (
                          <SelectItem key={option} value={option.toLowerCase()}>
                            {option}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Response Time */}
                  <div>
                    <label className="text-sm font-medium mb-3 block">Response Time</label>
                    <Select value={responseTime} onValueChange={setResponseTime}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Any Response Time</SelectItem>
                        {advancedFilters.responseTime.map((option) => (
                          <SelectItem key={option} value={option.toLowerCase()}>
                            {option}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Languages */}
                  <div>
                    <label className="text-sm font-medium mb-3 block">Languages</label>
                    <div className="grid grid-cols-2 gap-2">
                      {advancedFilters.languages.map((language) => (
                        <div key={language} className="flex items-center space-x-2">
                          <Checkbox
                            id={language}
                            checked={languages.includes(language)}
                            onCheckedChange={(checked) => handleLanguageChange(language, checked as boolean)}
                          />
                          <label htmlFor={language} className="text-sm">
                            {language}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Certifications */}
                  <div>
                    <label className="text-sm font-medium mb-3 block">Certifications</label>
                    <div className="grid grid-cols-2 gap-2">
                      {advancedFilters.certifications.map((cert) => (
                        <div key={cert} className="flex items-center space-x-2">
                          <Checkbox
                            id={cert}
                            checked={certifications.includes(cert)}
                            onCheckedChange={(checked) => handleCertificationChange(cert, checked as boolean)}
                          />
                          <label htmlFor={cert} className="text-sm">
                            {cert}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Working Hours */}
                  <div>
                    <label className="text-sm font-medium mb-3 block">Working Hours</label>
                    <Select value={workingHours} onValueChange={setWorkingHours}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Any Hours</SelectItem>
                        {advancedFilters.workingHours.map((option) => (
                          <SelectItem key={option} value={option.toLowerCase()}>
                            {option}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Clear Filters */}
                  <div className="pt-4">
                    <Button variant="outline" onClick={clearAllFilters} className="w-full">
                      Clear All Filters
                    </Button>
                  </div>
                </div>
              </div>

                {/* Search Button */}
                <Button onClick={handleSearch} className="w-full" size="lg">
                  <Search className="h-4 w-4 mr-2" />
                  Search Technicians
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Recent Searches */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Searches</CardTitle>
                <CardDescription>What others are looking for</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentSearches.map((search, index) => (
                    <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg cursor-pointer">
                      <div>
                        <p className="font-medium text-gray-900">{search.query}</p>
                        <div className="flex items-center space-x-2 text-sm text-gray-500">
                          <Badge variant="secondary">{search.category}</Badge>
                          <span>{search.time}</span>
                        </div>
                      </div>
                      <ChevronRight className="h-4 w-4 text-gray-400" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Popular Services */}
            <Card>
              <CardHeader>
                <CardTitle>Popular Services</CardTitle>
                <CardDescription>Most requested services today</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { service: 'AC Installation', count: 234, icon: '❄️' },
                    { service: 'Wiring Repair', count: 189, icon: '⚡' },
                    { service: 'Pipe Repair', count: 156, icon: '🔧' },
                    { service: 'Generator Service', count: 98, icon: '🔌' },
                    { service: 'Home Cleaning', count: 87, icon: '🧹' }
                  ].map((service, index) => (
                    <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg cursor-pointer">
                      <div className="flex items-center space-x-3">
                        <span className="text-lg">{service.icon}</span>
                        <div>
                          <p className="font-medium text-gray-900">{service.service}</p>
                          <p className="text-sm text-gray-500">{service.count} requests today</p>
                        </div>
                      </div>
                      <TrendingUp className="h-4 w-4 text-green-500" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Stats</CardTitle>
                <CardDescription>Platform overview</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Active Technicians</span>
                    <span className="font-semibold text-lg text-blue-600">1,234</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Available Now</span>
                    <span className="font-semibold text-lg text-green-600">456</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Emergency Ready</span>
                    <span className="font-semibold text-lg text-red-600">89</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Avg Response Time</span>
                    <span className="font-semibold text-lg text-purple-600">32 min</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Tips */}
            <Card>
              <CardHeader>
                <CardTitle>Search Tips</CardTitle>
                <CardDescription>Find the right technician faster</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <Star className="h-5 w-5 text-yellow-400 mt-1" />
                    <div>
                      <p className="font-medium text-gray-900">Check ratings and reviews</p>
                      <p className="text-sm text-gray-600">Look for technicians with 4+ stars and multiple reviews</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Shield className="h-5 w-5 text-blue-400 mt-1" />
                    <div>
                      <p className="font-medium text-gray-900">Verify credentials</p>
                      <p className="text-sm text-gray-600">Ensure they have proper licenses and certifications</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Zap className="h-5 w-5 text-green-400 mt-1" />
                    <div>
                      <p className="font-medium text-gray-900">Emergency ready</p>
                      <p className="text-sm text-gray-600">Look for 24/7 emergency service providers</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Clock className="h-5 w-5 text-purple-400 mt-1" />
                    <div>
                      <p className="font-medium text-gray-900">Compare response times</p>
                      <p className="text-sm text-gray-600">Choose technicians with faster response times</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}