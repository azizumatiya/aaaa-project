'use client'

import { useState } from 'react'
import { Calendar, Clock, MapPin, Phone, Star, Check, Filter, ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import Navigation from '@/components/Navigation'
import Link from 'next/link'

const technicians = [
  {
    id: '1',
    name: 'Rajesh Kumar',
    profession: 'Electrician',
    rating: 4.8,
    reviews: 127,
    phone: '+91 98765 43210',
    location: 'Andheri, Mumbai',
    available: true,
    verified: true,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
    specialties: ['Wiring', 'Panel Installation', 'Lighting']
  },
  {
    id: '2',
    name: 'Amit Sharma',
    profession: 'Plumber',
    rating: 4.6,
    reviews: 89,
    phone: '+91 98765 43211',
    location: 'Bandra, Mumbai',
    available: true,
    verified: true,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
    specialties: ['Pipe Repair', 'Installation']
  },
  {
    id: '3',
    name: 'Suresh Patel',
    profession: 'AC Technician',
    rating: 4.9,
    reviews: 156,
    phone: '+91 98765 43212',
    location: 'Powai, Mumbai',
    available: false,
    verified: true,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
    specialties: ['AC Installation', 'AC Repair']
  },
  {
    id: '4',
    name: 'Mahesh Deshmukh',
    profession: 'Electrician',
    rating: 4.5,
    reviews: 203,
    phone: '+91 98765 43213',
    location: 'Goregaon, Mumbai',
    available: true,
    verified: false,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
    specialties: ['Home Wiring', 'Repair Services']
  }
]

const timeSlots = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '12:00 PM', '12:30 PM', '01:00 PM', '01:30 PM', '02:00 PM', '02:30 PM',
  '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM', '05:00 PM', '05:30 PM'
]

const workingHours = {
  'Rajesh Kumar': {
    Monday: { available: true, slots: ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'] },
    Tuesday: { available: true, slots: ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'] },
    Wednesday: { available: true, slots: ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'] },
    Thursday: { available: true, slots: ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'] },
    Friday: { available: true, slots: ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'] },
    Saturday: { available: true, slots: ['10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM'] },
    Sunday: { available: false, slots: [] }
  },
  'Amit Sharma': {
    Monday: { available: true, slots: ['08:00 AM', '09:00 AM', '10:00 AM', '02:00 PM', '03:00 PM'] },
    Tuesday: { available: true, slots: ['08:00 AM', '09:00 AM', '10:00 AM', '02:00 PM', '03:00 PM'] },
    Wednesday: { available: true, slots: ['08:00 AM', '09:00 AM', '10:00 AM', '02:00 PM', '03:00 PM'] },
    Thursday: { available: true, slots: ['08:00 AM', '09:00 AM', '10:00 AM', '02:00 PM', '03:00 PM'] },
    Friday: { available: true, slots: ['08:00 AM', '09:00 AM', '10:00 AM', '02:00 PM', '03:00 PM'] },
    Saturday: { available: true, slots: ['09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM'] },
    Sunday: { available: false, slots: [] }
  },
  'Suresh Patel': {
    Monday: { available: true, slots: ['09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM'] },
    Tuesday: { available: false, slots: [] },
    Wednesday: { available: true, slots: ['09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM'] },
    Thursday: { available: true, slots: ['09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM'] },
    Friday: { available: true, slots: ['09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM'] },
    Saturday: { available: true, slots: ['09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM'] },
    Sunday: { available: false, slots: [] }
  },
  'Mahesh Deshmukh': {
    Monday: { available: true, slots: ['08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'] },
    Tuesday: { available: true, slots: ['08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'] },
    Wednesday: { available: true, slots: ['08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'] },
    Thursday: { available: true, slots: ['08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'] },
    Friday: { available: true, slots: ['08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'] },
    Saturday: { available: true, slots: ['09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM'] },
    Sunday: { available: false, slots: [] }
  }
}

export default function AvailabilityCalendarPage() {
  const [selectedTechnician, setSelectedTechnician] = useState('')
  const [selectedDate, setSelectedDate] = useState('')
  const [viewMode, setViewMode] = useState<'calendar' | 'list'>('calendar')

  const getAvailabilityStatus = (available: boolean, slot: string) => {
    return available ? 'available' : 'unavailable'
  }

  const handleBooking = (technicianId: string, date: string, time: string) => {
    console.log('Booking:', { technicianId, date, time })
    alert(`Booking confirmed!\nTechnician: ${technicianId}\nDate: ${date}\nTime: ${time}`)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <Navigation />

      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Technician Selection */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Select Technician</CardTitle>
                <CardDescription>Choose a technician to view their availability</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <Select value={selectedTechnician} onValueChange={setSelectedTechnician}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a technician" />
                    </SelectTrigger>
                    <SelectContent>
                      {technicians.map((technician) => (
                        <SelectItem key={technician.id} value={technician.id}>
                          <div className="flex items-center space-x-2">
                            <img
                              src={technician.image}
                              alt={technician.name}
                              className="w-8 h-8 rounded-full object-cover"
                            />
                            <div>
                              <p className="font-medium">{technician.name}</p>
                              <p className="text-sm text-gray-500">{technician.profession}</p>
                            </div>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Calendar View */}
          <div className="lg:col-span-2">
            {selectedTechnician ? (
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Availability Calendar</CardTitle>
                    <div className="flex space-x-2">
                      <Button
                        variant={viewMode === 'calendar' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setViewMode('calendar')}
                      >
                        <Calendar className="h-4 w-4 mr-1" />
                        Calendar
                      </Button>
                      <Button
                        variant={viewMode === 'list' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setViewMode('list')}
                      >
                        <Clock className="h-4 w-4 mr-1" />
                        List View
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {viewMode === 'calendar' ? (
                    <div className="space-y-6">
                      {/* Date Selection */}
                      <div>
                        <label className="text-sm font-medium mb-2 block">Select Date</label>
                        <input
                          type="date"
                          value={selectedDate}
                          onChange={(e) => setSelectedDate(e.target.value)}
                          className="w-full p-2 border rounded-lg"
                          min={new Date().toISOString().split('T')[0]}
                        />
                      </div>

                      {/* Calendar Grid */}
                      <div className="grid grid-cols-7 gap-1 text-sm">
                        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day, index) => (
                          <div key={index} className="text-center p-2 border rounded">
                            <div className="font-medium mb-2">{day}</div>
                            {[1, 2, 3, 4, 5].map((weekNum) => {
                              const date = new Date()
                              date.setDate(date.getDate() + (index - new Date().getDay() + 7))
                              const daySchedule = workingHours[technicians.find(t => t.id === selectedTechnician)?.name || '']
                              
                              return (
                                <div
                                  key={weekNum}
                                  className={`p-2 rounded cursor-pointer border ${
                                    daySchedule?.[day as keyof typeof daySchedule]?.available ? 'bg-green-100 border-green-300 hover:bg-green-200' : 'bg-gray-100 border-gray-300'
                                  }`}
                                  onClick={() => {
                                    if (daySchedule?.[day as keyof typeof daySchedule]?.available && daySchedule?.[day as keyof typeof daySchedule]?.slots.includes('12:00 PM')) {
                                      handleBooking(selectedTechnician, date.toLocaleDateString(), '12:00 PM')
                                    }
                                  }}
                                >
                                  <div className="text-xs">{weekNum}</div>
                                </div>
                              )
                            })}
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {/* Working Hours List */}
                      {Object.entries(workingHours[technicians.find(t => t.id === selectedTechnician)?.name || ''] || {}).map(([day, schedule]) => (
                        <div key={day} className="border-b pb-3 last:border-b-0">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium">{day}</span>
                            <Badge className={schedule.available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                              {schedule.available ? 'Available' : 'Unavailable'}
                            </Badge>
                          </div>
                          <div className="grid grid-cols-2 gap-2 text-sm">
                            {schedule.available ? (
                              schedule.slots.map((slot, index) => (
                                <Button
                                  key={index}
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleBooking(selectedTechnician, selectedDate, slot)}
                                  className="w-full"
                                >
                                  {slot}
                                </Button>
                              ))
                            ) : (
                              <div className="col-span-2 text-center text-gray-500 py-2">
                                Not Available
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardContent className="p-8 text-center">
                  <Calendar className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No Technician Selected</h3>
                  <p className="text-gray-600">Please select a technician to view their availability</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}