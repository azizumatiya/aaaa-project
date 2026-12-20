'use client'

import { useState, useEffect } from 'react'
import { Search, MapPin, Phone, Star, Filter, Grid, List, ChevronDown } from 'lucide-react'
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

const businesses = [
  {
    id: '1',
    name: 'Spice Garden Restaurant',
    category: 'Restaurants',
    subcategory: 'Indian Cuisine',
    rating: 4.5,
    reviews: 234,
    address: '123 Main Street, Downtown',
    phone: '+1 234-567-8900',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=250&fit=crop',
    verified: true,
    featured: true,
    priceRange: '$$',
    distance: '0.5 km'
  },
  {
    id: '2',
    name: 'Pizza Palace',
    category: 'Restaurants',
    subcategory: 'Italian',
    rating: 4.2,
    reviews: 189,
    address: '456 Oak Avenue, Westside',
    phone: '+1 234-567-8901',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=250&fit=crop',
    verified: true,
    featured: false,
    priceRange: '$',
    distance: '1.2 km'
  },
  {
    id: '3',
    name: 'Sushi Master',
    category: 'Restaurants',
    subcategory: 'Japanese',
    rating: 4.8,
    reviews: 312,
    address: '789 Pine Street, Uptown',
    phone: '+1 234-567-8902',
    image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=250&fit=crop',
    verified: true,
    featured: true,
    priceRange: '$$$',
    distance: '2.1 km'
  },
  {
    id: '4',
    name: 'Burger Hub',
    category: 'Restaurants',
    subcategory: 'Fast Food',
    rating: 4.0,
    reviews: 156,
    address: '321 Elm Street, Midtown',
    phone: '+1 234-567-8903',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9457c47f7?w=400&h=250&fit=crop',
    verified: false,
    featured: false,
    priceRange: '$',
    distance: '0.8 km'
  },
  {
    id: '5',
    name: 'Dragon Wok',
    category: 'Restaurants',
    subcategory: 'Chinese',
    rating: 4.3,
    reviews: 203,
    address: '654 Maple Drive, Eastside',
    phone: '+1 234-567-8904',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=250&fit=crop',
    verified: true,
    featured: false,
    priceRange: '$$',
    distance: '1.5 km'
  },
  {
    id: '6',
    name: 'La Bistro',
    category: 'Restaurants',
    subcategory: 'French',
    rating: 4.6,
    reviews: 178,
    address: '987 Cedar Lane, Downtown',
    phone: '+1 234-567-8905',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=250&fit=crop',
    verified: true,
    featured: true,
    priceRange: '$$$$',
    distance: '0.3 km'
  }
]

const subcategories = [
  'Indian Cuisine',
  'Italian',
  'Japanese',
  'Chinese',
  'French',
  'Fast Food',
  'Cafe',
  'Bakery'
]

const amenities = [
  'Free WiFi',
  'Outdoor Seating',
  'Home Delivery',
  'Takeout Available',
  'Parking Available',
  'Accepts Credit Cards',
  'Good for Kids',
  'Group Friendly'
]

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [sortBy, setSortBy] = useState('rating')
  const [selectedSubcategories, setSelectedSubcategories] = useState<string[]>([])
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState([0, 4])
  const [showFilters, setShowFilters] = useState(false)

  const handleSubcategoryChange = (subcategory: string, checked: boolean) => {
    if (checked) {
      setSelectedSubcategories([...selectedSubcategories, subcategory])
    } else {
      setSelectedSubcategories(selectedSubcategories.filter(cat => cat !== subcategory))
    }
  }

  const handleAmenityChange = (amenity: string, checked: boolean) => {
    if (checked) {
      setSelectedAmenities([...selectedAmenities, amenity])
    } else {
      setSelectedAmenities(selectedAmenities.filter(amen => amen !== amenity))
    }
  }

  const filteredBusinesses = businesses.filter(business => {
    const matchesSearch = business.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         business.address.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesSubcategory = selectedSubcategories.length === 0 || 
                               selectedSubcategories.includes(business.subcategory)
    
    return matchesSearch && matchesSubcategory
  })

  const sortedBusinesses = [...filteredBusinesses].sort((a, b) => {
    switch (sortBy) {
      case 'rating':
        return b.rating - a.rating
      case 'reviews':
        return b.reviews - a.reviews
      case 'distance':
        return parseFloat(a.distance) - parseFloat(b.distance)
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
                      <SelectItem value="distance">Nearest First</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Separator />

                {/* Subcategories */}
                <div>
                  <label className="text-sm font-medium mb-3 block">Cuisine Type</label>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {subcategories.map((subcategory) => (
                      <div key={subcategory} className="flex items-center space-x-2">
                        <Checkbox
                          id={subcategory}
                          checked={selectedSubcategories.includes(subcategory)}
                          onCheckedChange={(checked) => handleSubcategoryChange(subcategory, checked as boolean)}
                        />
                        <label htmlFor={subcategory} className="text-sm">
                          {subcategory}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Price Range */}
                <div>
                  <label className="text-sm font-medium mb-3 block">Price Range</label>
                  <div className="px-2">
                    <Slider
                      value={priceRange}
                      onValueChange={setPriceRange}
                      max={4}
                      min={0}
                      step={1}
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>$</span>
                      <span>$$</span>
                      <span>$$$</span>
                      <span>$$$$</span>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Amenities */}
                <div>
                  <label className="text-sm font-medium mb-3 block">Amenities</label>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {amenities.map((amenity) => (
                      <div key={amenity} className="flex items-center space-x-2">
                        <Checkbox
                          id={amenity}
                          checked={selectedAmenities.includes(amenity)}
                          onCheckedChange={(checked) => handleAmenityChange(amenity, checked as boolean)}
                        />
                        <label htmlFor={amenity} className="text-sm">
                          {amenity}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                <Button variant="outline" className="w-full" onClick={() => {
                  setSelectedSubcategories([])
                  setSelectedAmenities([])
                  setPriceRange([0, 4])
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
              <p className="text-gray-600">
                Showing {sortedBusinesses.length} restaurants
              </p>
            </div>

            {/* Business Listings */}
            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {sortedBusinesses.map((business) => (
                  <Link key={business.id} href={`/business/${business.id}`}>
                    <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
                      <div className="relative">
                        <img
                          src={business.image}
                          alt={business.name}
                          className="w-full h-48 object-cover rounded-t-lg"
                        />
                        {business.featured && (
                          <Badge className="absolute top-2 left-2 bg-orange-600">
                            Featured
                          </Badge>
                        )}
                        {business.verified && (
                          <Badge className="absolute top-2 right-2 bg-green-600">
                            Verified
                          </Badge>
                        )}
                        <div className="absolute bottom-2 left-2 bg-white px-2 py-1 rounded text-sm font-medium">
                          {business.priceRange}
                        </div>
                      </div>
                      <CardContent className="p-4">
                        <CardTitle className="text-lg mb-2 group-hover:text-orange-600 transition">
                          {business.name}
                        </CardTitle>
                        <CardDescription className="text-sm text-gray-600 mb-3">
                          {business.subcategory} • {business.distance}
                        </CardDescription>
                        <div className="flex items-center mb-3">
                          <Star className="h-4 w-4 text-yellow-400 fill-current" />
                          <span className="text-sm font-semibold ml-1">{business.rating}</span>
                          <span className="text-sm text-gray-500 ml-1">({business.reviews} reviews)</span>
                        </div>
                        <div className="space-y-1 text-sm text-gray-600">
                          <div className="flex items-center">
                            <MapPin className="h-3 w-3 mr-2 text-gray-400" />
                            <span className="truncate">{business.address}</span>
                          </div>
                          <div className="flex items-center">
                            <Phone className="h-3 w-3 mr-2 text-gray-400" />
                            <span>{business.phone}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {sortedBusinesses.map((business) => (
                  <Link key={business.id} href={`/business/${business.id}`}>
                    <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
                      <CardContent className="p-4">
                        <div className="flex gap-4">
                          <img
                            src={business.image}
                            alt={business.name}
                            className="w-24 h-24 object-cover rounded-lg flex-shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between mb-2">
                              <div>
                                <CardTitle className="text-lg group-hover:text-orange-600 transition">
                                  {business.name}
                                </CardTitle>
                                <CardDescription className="text-sm">
                                  {business.subcategory}
                                </CardDescription>
                              </div>
                              <div className="flex items-center space-x-2 flex-shrink-0">
                                {business.featured && (
                                  <Badge className="bg-orange-600">Featured</Badge>
                                )}
                                {business.verified && (
                                  <Badge className="bg-green-600">Verified</Badge>
                                )}
                                <span className="bg-white px-2 py-1 rounded text-sm font-medium border">
                                  {business.priceRange}
                                </span>
                              </div>
                            </div>
                            <div className="flex items-center mb-2">
                              <Star className="h-4 w-4 text-yellow-400 fill-current" />
                              <span className="text-sm font-semibold ml-1">{business.rating}</span>
                              <span className="text-sm text-gray-500 ml-1">({business.reviews} reviews)</span>
                              <span className="text-sm text-gray-400 ml-3">• {business.distance}</span>
                            </div>
                            <div className="flex items-center text-sm text-gray-600">
                              <MapPin className="h-3 w-3 mr-2 text-gray-400" />
                              <span className="truncate">{business.address}</span>
                              <Phone className="h-3 w-3 ml-4 mr-2 text-gray-400" />
                              <span>{business.phone}</span>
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
            {sortedBusinesses.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No restaurants found matching your criteria.</p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => {
                    setSelectedSubcategories([])
                    setSelectedAmenities([])
                    setPriceRange([0, 4])
                    setSearchQuery('')
                  }}
                >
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