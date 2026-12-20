'use client'

import { useState } from 'react'
import { Star, MapPin, Phone, Mail, Calendar, Clock, Shield, Zap, Heart, ChevronLeft, ChevronRight, Send, MessageSquare, Check, Award } from 'lucide-react'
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

const technicianData = {
  id: '1',
  name: 'Rajesh Kumar',
  profession: 'Electrician',
  rating: 4.8,
  reviews: 127,
  experience: '12 years',
  phone: '+91 98765 43210',
  email: 'rajesh.kumar@technician.com',
  location: 'Andheri, Mumbai',
  bio: 'Certified electrician with 12+ years of experience in residential and commercial electrical work. Specialized in complete wiring solutions, panel installations, and emergency repairs. Licensed and insured.',
  available: true,
  verified: true,
  emergency: true,
  image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
  specialties: ['Wiring', 'Panel Installation', 'Lighting', 'Generator Repair'],
  hourlyRate: 500,
  responseTime: '30 min',
  serviceAreas: ['Andheri', 'Bandra', 'Worli', 'Powai'],
  certifications: ['Government Licensed Electrician', 'ISO Certified', 'Safety Training Certified'],
  languages: ['Hindi', 'English', 'Marathi'],
  workingHours: {
    Monday: '8:00 AM - 8:00 PM',
    Tuesday: '8:00 AM - 8:00 PM', 
    Wednesday: '8:00 AM - 8:00 PM',
    Thursday: '8:00 AM - 8:00 PM',
    Friday: '8:00 AM - 8:00 PM',
    Saturday: '9:00 AM - 6:00 PM',
    Sunday: '10:00 AM - 4:00 PM'
  },
  gallery: [
    'https://images.unsplash.com/photo-1621905662461-2d5b94063e6?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1581091226057-3bcbddc73b0a?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1602933584833-078c848f996b?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1508516633522-3e236331a9f5?w=400&h=300&fit=crop'
  ]
}

const reviews = [
  {
    id: '1',
    userName: 'Priya Sharma',
    rating: 5,
    comment: 'Excellent service! Rajesh arrived on time, diagnosed the problem quickly, and fixed our electrical issue efficiently. Very professional and knowledgeable.',
    date: '2024-01-15',
    helpful: 23,
    verified: true
  },
  {
    id: '2',
    userName: 'Amit Patel',
    rating: 4,
    comment: 'Good work at reasonable price. Fixed our panel installation issue. Would recommend for electrical work.',
    date: '2024-01-10',
    helpful: 15,
    verified: true
  },
  {
    id: '3',
    userName: 'Sneha Reddy',
    rating: 5,
    comment: 'Very responsive and professional. Came for emergency service at midnight and resolved the issue promptly.',
    date: '2024-01-05',
    helpful: 18,
    verified: false
  },
  {
    id: '4',
    userName: 'Rohit Gupta',
    rating: 4,
    comment: 'Reliable and skilled. Installed new lighting fixtures in our office. Clean work and reasonable pricing.',
    date: '2023-12-28',
    helpful: 12,
    verified: true
  }
]

export default function TechnicianProfile({ params }: { params: { id: string } }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isFavorited, setIsFavorited] = useState(false)
  const [bookingDate, setBookingDate] = useState('')
  const [bookingTime, setBookingTime] = useState('')
  const [bookingDescription, setBookingDescription] = useState('')
  const [isSubmittingBooking, setIsSubmittingBooking] = useState(false)

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % technicianData.gallery.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + technicianData.gallery.length) % technicianData.gallery.length)
  }

  const handleBooking = async () => {
    if (!bookingDate || !bookingTime || !bookingDescription) {
      alert('Please fill in all booking details')
      return
    }

    setIsSubmittingBooking(true)
    // Simulate API call
    setTimeout(() => {
      alert('Booking request sent successfully!')
      setBookingDate('')
      setBookingTime('')
      setBookingDescription('')
      setIsSubmittingBooking(false)
    }, 2000)
  }

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-4 w-4 ${star <= rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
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
            {/* Back Button */}
            <Link href="/technicians/electricians" className="flex items-center text-blue-600 hover:text-blue-700 mb-4">
              <ChevronLeft className="h-4 w-4 mr-1" />
              Back to Electricians
            </Link>

            {/* Profile Header */}
            <Card>
              <CardContent className="p-6">
                <div className="flex gap-6">
                  <div className="relative">
                    <img
                      src={technicianData.image}
                      alt={technicianData.name}
                      className="w-32 h-32 object-cover rounded-lg"
                    />
                    {technicianData.verified && (
                      <Badge className="absolute top-2 right-2 bg-green-600">
                        <Shield className="h-3 w-3 mr-1" />
                        Verified
                      </Badge>
                    )}
                    {technicianData.emergency && (
                      <Badge className="absolute top-2 left-2 bg-red-600">
                        <Zap className="h-3 w-3 mr-1" />
                        Emergency
                      </Badge>
                    )}
                  </div>
                  <div className="flex-1">
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">{technicianData.name}</h1>
                    <div className="flex items-center space-x-4 mb-2">
                      <Badge className="bg-blue-100 text-blue-800">{technicianData.profession}</Badge>
                      <div className="flex items-center">
                        {renderStars(technicianData.rating)}
                        <span className="ml-2 text-sm font-semibold">{technicianData.rating}</span>
                        <span className="text-sm text-gray-500">({technicianData.reviews} reviews)</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        <span>{technicianData.experience}</span>
                      </div>
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-1" />
                        <span>{technicianData.location}</span>
                      </div>
                      {technicianData.available && (
                        <div className="flex items-center">
                          <div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
                          <span>Available Now</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Tabs */}
            <Tabs defaultValue="about" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="about">About</TabsTrigger>
                <TabsTrigger value="services">Services</TabsTrigger>
                <TabsTrigger value="gallery">Gallery</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
              </TabsList>

              <TabsContent value="about" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>About {technicianData.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 leading-relaxed">{technicianData.bio}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-3">Contact Information</h3>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center">
                            <Phone className="h-4 w-4 mr-2 text-gray-400" />
                            <span>{technicianData.phone}</span>
                          </div>
                          <div className="flex items-center">
                            <Mail className="h-4 w-4 mr-2 text-gray-400" />
                            <span>{technicianData.email}</span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-3">Service Details</h3>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Hourly Rate:</span>
                            <span className="font-semibold text-blue-600">₹{technicianData.hourlyRate}/hr</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Response Time:</span>
                            <span className="font-semibold">{technicianData.responseTime}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Working Hours</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                      {Object.entries(technicianData.workingHours).map(([day, hours]) => (
                        <div key={day} className="flex justify-between">
                          <span className="font-medium">{day}:</span>
                          <span>{hours}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="services" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Specialties</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {technicianData.specialties.map((specialty, index) => (
                        <Badge key={index} variant="secondary" className="justify-center py-2">
                          {specialty}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Service Areas</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {technicianData.serviceAreas.map((area, index) => (
                        <Badge key={index} variant="outline" className="justify-center py-2">
                          {area}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Certifications</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {technicianData.certifications.map((cert, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <Award className="h-4 w-4 text-green-600" />
                          <span className="text-sm">{cert}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="gallery" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Work Gallery</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {/* Main Image */}
                      <div className="relative">
                        <img
                          src={technicianData.gallery[currentImageIndex]}
                          alt={`Work sample ${currentImageIndex + 1}`}
                          className="w-full h-96 object-cover rounded-lg"
                        />
                        <div className="flex justify-between items-center mt-4">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={prevImage}
                            disabled={currentImageIndex === 0}
                          >
                            <ChevronLeft className="h-4 w-4" />
                          </Button>
                          <span className="text-sm text-gray-600">
                            {currentImageIndex + 1} / {technicianData.gallery.length}
                          </span>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={nextImage}
                            disabled={currentImageIndex === technicianData.gallery.length - 1}
                          >
                            <ChevronRight className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      
                      {/* Thumbnail Grid */}
                      <div className="grid grid-cols-4 gap-2">
                        {technicianData.gallery.map((image, index) => (
                          <img
                            key={index}
                            src={image}
                            alt={`Work sample ${index + 1}`}
                            className={`w-full h-20 object-cover rounded cursor-pointer ${
                              index === currentImageIndex ? 'ring-2 ring-blue-500' : ''
                            }`}
                            onClick={() => setCurrentImageIndex(index)}
                          />
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="reviews" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Customer Reviews</CardTitle>
                    <CardDescription>What customers are saying about {technicianData.name}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {reviews.map((review) => (
                        <div key={review.id} className="border-b pb-4 last:border-b-0">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center space-x-2">
                              <h4 className="font-semibold text-gray-900">{review.userName}</h4>
                              {review.verified && (
                                <Badge className="bg-green-100 text-green-800 text-xs">Verified</Badge>
                              )}
                            </div>
                            <span className="text-sm text-gray-500">{review.date}</span>
                          </div>
                            <div className="flex items-center mb-2">
                              {renderStars(review.rating)}
                              <span className="ml-2 text-sm font-semibold">{review.rating}</span>
                            </div>
                            <p className="text-gray-700 text-sm leading-relaxed">{review.comment}</p>
                            <div className="flex items-center justify-between mt-2">
                              <div className="flex items-center space-x-4 text-sm text-gray-500">
                                <span>Helpful ({review.helpful})</span>
                                <Button variant="ghost" size="sm">
                                  <MessageSquare className="h-3 w-3 mr-1" />
                                  Reply
                                </Button>
                              </div>
                            </div>
                          </div>
                        ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => setIsFavorited(!isFavorited)}
                >
                  <Heart className={`h-4 w-4 mr-2 ${isFavorited ? 'fill-current text-red-500' : ''}`} />
                  {isFavorited ? 'Favorited' : 'Add to Favorites'}
                </Button>
                <Button className="w-full justify-start">
                  <Phone className="h-4 w-4 mr-2" />
                  Call Now
                </Button>
                <Button className="w-full justify-start">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Send Message
                </Button>
              </CardContent>
            </Card>

            {/* Booking Form */}
            <Card>
              <CardHeader>
                <CardTitle>Book Service</CardTitle>
                <CardDescription>Schedule an appointment with {technicianData.name}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="date">Preferred Date</Label>
                  <Input
                    id="date"
                    type="date"
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
                <div>
                  <Label htmlFor="time">Preferred Time</Label>
                  <Input
                    id="time"
                    type="time"
                    value={bookingTime}
                    onChange={(e) => setBookingTime(e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="description">Service Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe the service you need..."
                    value={bookingDescription}
                    onChange={(e) => setBookingDescription(e.target.value)}
                    rows={3}
                  />
                </div>
                <Button
                  onClick={handleBooking}
                  disabled={isSubmittingBooking}
                  className="w-full"
                >
                  {isSubmittingBooking ? 'Sending Request...' : 'Book Now'}
                </Button>
              </CardContent>
            </Card>

            {/* Languages */}
            <Card>
              <CardHeader>
                <CardTitle>Languages</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {technicianData.languages.map((lang, index) => (
                    <Badge key={index} variant="secondary">
                      {lang}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Share */}
            <Card>
              <CardHeader>
                <CardTitle>Share Profile</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start">
                    <Send className="h-4 w-4 mr-2" />
                    Share via WhatsApp
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Send className="h-4 w-4 mr-2" />
                    Copy Profile Link
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}