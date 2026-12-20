'use client'

import { useState } from 'react'
import { Star, MapPin, Phone, Mail, Globe, Clock, Share2, Heart, ChevronLeft, ChevronRight, Send, ThumbsUp, Flag } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import Navigation from '@/components/Navigation'
import Link from 'next/link'

const businessData = {
  id: '1',
  name: 'Spice Garden Restaurant',
  category: 'Restaurants',
  subcategory: 'Indian Cuisine',
  rating: 4.5,
  reviews: 234,
  address: '123 Main Street, Downtown',
  phone: '+1 234-567-8900',
  email: 'info@spicegarden.com',
  website: 'www.spicegarden.com',
  description: 'Experience authentic Indian cuisine at Spice Garden Restaurant. We offer a wide variety of traditional dishes prepared with fresh ingredients and aromatic spices. Our cozy atmosphere and friendly staff make us the perfect destination for family dinners, romantic evenings, or casual lunches.',
  images: [
    'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&h=600&fit=crop'
  ],
  verified: true,
  featured: true,
  priceRange: '$$',
  openingHours: {
    Monday: '11:00 AM - 10:00 PM',
    Tuesday: '11:00 AM - 10:00 PM',
    Wednesday: '11:00 AM - 10:00 PM',
    Thursday: '11:00 AM - 10:00 PM',
    Friday: '11:00 AM - 11:00 PM',
    Saturday: '11:00 AM - 11:00 PM',
    Sunday: '12:00 PM - 9:00 PM'
  },
  amenities: [
    'Free WiFi',
    'Outdoor Seating',
    'Home Delivery',
    'Takeout Available',
    'Parking Available',
    'Accepts Credit Cards',
    'Good for Kids',
    'Group Friendly',
    'Vegetarian Options',
    'Full Bar'
  ],
  latitude: 40.7128,
  longitude: -74.0060
}

const reviewsData = [
  {
    id: '1',
    userName: 'Sarah Johnson',
    rating: 5,
    comment: 'Amazing food and excellent service! The butter chicken was to die for, and the naan bread was fresh and fluffy. Will definitely be coming back.',
    date: '2024-01-15',
    helpful: 23,
    verified: true
  },
  {
    id: '2',
    userName: 'Mike Chen',
    rating: 4,
    comment: 'Great atmosphere and delicious food. The portions were generous and the prices were reasonable. Only minor issue was the wait time, but it was worth it.',
    date: '2024-01-10',
    helpful: 15,
    verified: true
  },
  {
    id: '3',
    userName: 'Emily Davis',
    rating: 4,
    comment: 'Lovely restaurant with authentic flavors. The vegetarian options were excellent. Service was attentive and friendly.',
    date: '2024-01-05',
    helpful: 8,
    verified: false
  },
  {
    id: '4',
    userName: 'Robert Wilson',
    rating: 5,
    comment: 'Best Indian restaurant in town! The variety of dishes is impressive and everything we tried was delicious. Highly recommend the lamb biryani.',
    date: '2023-12-28',
    helpful: 19,
    verified: true
  }
]

export default function BusinessPage({ params }: { params: { id: string } }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [reviewText, setReviewText] = useState('')
  const [reviewRating, setReviewRating] = useState(5)
  const [isFavorited, setIsFavorited] = useState(false)

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % businessData.images.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + businessData.images.length) % businessData.images.length)
  }

  const handleSubmitReview = () => {
    console.log('Submitting review:', { rating: reviewRating, comment: reviewText })
    setReviewText('')
    setReviewRating(5)
  }

  const renderStars = (rating: number, size = 'normal') => {
    const sizeClass = size === 'small' ? 'h-3 w-3' : 'h-4 w-4'
    return (
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`${sizeClass} ${star <= rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
          />
        ))}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <Navigation />

      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <Card>
              <CardContent className="p-0">
                <div className="relative">
                  <img
                    src={businessData.images[currentImageIndex]}
                    alt={businessData.name}
                    className="w-full h-96 object-cover"
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white"
                    onClick={prevImage}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white"
                    onClick={nextImage}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex space-x-1">
                    {businessData.images.map((_, index) => (
                      <div
                        key={index}
                        className={`w-2 h-2 rounded-full ${index === currentImageIndex ? 'bg-white' : 'bg-white/50'}`}
                      />
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-4 gap-2 p-2">
                  {businessData.images.map((image, index) => (
                    <img
                      key={index}
                      src={image}
                      alt={`${businessData.name} ${index + 1}`}
                      className={`w-full h-20 object-cover rounded cursor-pointer ${index === currentImageIndex ? 'ring-2 ring-orange-500' : ''}`}
                      onClick={() => setCurrentImageIndex(index)}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Business Info */}
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center space-x-2 mb-2">
                      <CardTitle className="text-2xl">{businessData.name}</CardTitle>
                      {businessData.verified && (
                        <Badge className="bg-green-600">Verified</Badge>
                      )}
                      {businessData.featured && (
                        <Badge className="bg-orange-600">Featured</Badge>
                      )}
                    </div>
                    <CardDescription className="text-lg">
                      {businessData.subcategory} • {businessData.priceRange}
                    </CardDescription>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center mb-1">
                      {renderStars(businessData.rating)}
                      <span className="ml-2 text-lg font-semibold">{businessData.rating}</span>
                    </div>
                    <p className="text-sm text-gray-500">{businessData.reviews} reviews</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed">{businessData.description}</p>
              </CardContent>
            </Card>

            {/* Tabs */}
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
                <TabsTrigger value="photos">Photos</TabsTrigger>
              </TabsList>
              
              <TabsContent value="overview" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Clock className="h-5 w-5 mr-2" />
                      Opening Hours
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {Object.entries(businessData.openingHours).map(([day, hours]) => (
                        <div key={day} className="flex justify-between">
                          <span className="font-medium">{day}:</span>
                          <span>{hours}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Amenities</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                      {businessData.amenities.map((amenity) => (
                        <Badge key={amenity} variant="secondary" className="justify-center">
                          {amenity}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="reviews" className="space-y-4">
                {/* Write Review */}
                <Card>
                  <CardHeader>
                    <CardTitle>Write a Review</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label>Rating</Label>
                      <div className="flex items-center space-x-1 mt-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            onClick={() => setReviewRating(star)}
                            className="p-1"
                          >
                            <Star
                              className={`h-6 w-6 ${star <= reviewRating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="review">Your Review</Label>
                      <Textarea
                        id="review"
                        placeholder="Share your experience..."
                        value={reviewText}
                        onChange={(e) => setReviewText(e.target.value)}
                        className="mt-1"
                      />
                    </div>
                    <Button onClick={handleSubmitReview} className="w-full">
                      <Send className="h-4 w-4 mr-2" />
                      Submit Review
                    </Button>
                  </CardContent>
                </Card>

                {/* Reviews List */}
                <div className="space-y-4">
                  {reviewsData.map((review) => (
                    <Card key={review.id}>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <div className="flex items-center space-x-2">
                              <h4 className="font-semibold">{review.userName}</h4>
                              {review.verified && (
                                <Badge className="bg-green-600 text-xs">Verified</Badge>
                              )}
                            </div>
                            <div className="flex items-center space-x-2 mt-1">
                              {renderStars(review.rating, 'small')}
                              <span className="text-sm text-gray-500">{review.date}</span>
                            </div>
                          </div>
                        </div>
                        <p className="text-gray-700 mb-3">{review.comment}</p>
                        <div className="flex items-center space-x-4">
                          <Button variant="ghost" size="sm">
                            <ThumbsUp className="h-3 w-3 mr-1" />
                            Helpful ({review.helpful})
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Flag className="h-3 w-3 mr-1" />
                            Report
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="photos">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {businessData.images.map((image, index) => (
                    <img
                      key={index}
                      src={image}
                      alt={`${businessData.name} ${index + 1}`}
                      className="w-full h-48 object-cover rounded-lg cursor-pointer hover:opacity-90 transition"
                    />
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Info */}
            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-gray-400" />
                  <span className="text-sm">{businessData.address}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4 text-gray-400" />
                  <span className="text-sm">{businessData.phone}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4 text-gray-400" />
                  <span className="text-sm">{businessData.email}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Globe className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-blue-600 hover:underline cursor-pointer">
                    {businessData.website}
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <Card>
              <CardContent className="p-4 space-y-3">
                <Button className="w-full bg-orange-600 hover:bg-orange-700">
                  <Phone className="h-4 w-4 mr-2" />
                  Call Now
                </Button>
                <Button variant="outline" className="w-full">
                  <Mail className="h-4 w-4 mr-2" />
                  Send Message
                </Button>
                <Button variant="outline" className="w-full">
                  Get Directions
                </Button>
              </CardContent>
            </Card>

            {/* Similar Businesses */}
            <Card>
              <CardHeader>
                <CardTitle>Similar Businesses</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { name: 'Taste of India', rating: 4.3, category: 'Indian Restaurant' },
                  { name: 'Curry House', rating: 4.1, category: 'Indian Restaurant' },
                  { name: 'Spice Route', rating: 4.4, category: 'Indian Restaurant' }
                ].map((business, index) => (
                  <div key={index} className="flex items-center justify-between p-2 border rounded-lg hover:bg-gray-50 cursor-pointer">
                    <div>
                      <h4 className="font-medium text-sm">{business.name}</h4>
                      <p className="text-xs text-gray-500">{business.category}</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center">
                        <Star className="h-3 w-3 text-yellow-400 fill-current" />
                        <span className="text-sm ml-1">{business.rating}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}