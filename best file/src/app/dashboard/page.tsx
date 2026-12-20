'use client'

import { useState } from 'react'
import { Home, Search, PlusCircle, Heart, Star, Settings, User, LogOut, TrendingUp, Eye, MessageSquare } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import Navigation from '@/components/Navigation'
import Link from 'next/link'

const recentActivity = [
  {
    id: '1',
    type: 'review',
    business: 'Spice Garden Restaurant',
    action: 'You left a 5-star review',
    time: '2 hours ago',
    icon: Star
  },
  {
    id: '2',
    type: 'favorite',
    business: 'Tech Solutions Inc',
    action: 'You added this business to favorites',
    time: '1 day ago',
    icon: Heart
  },
  {
    id: '3',
    type: 'view',
    business: 'City Medical Center',
    action: 'Someone viewed your business',
    time: '2 days ago',
    icon: Eye
  },
  {
    id: '4',
    type: 'message',
    business: 'Elite Motors',
    action: 'New inquiry about your business',
    time: '3 days ago',
    icon: MessageSquare
  }
]

const myBusinesses = [
  {
    id: '1',
    name: 'Spice Garden Restaurant',
    category: 'Restaurants',
    rating: 4.5,
    reviews: 234,
    views: 1250,
    status: 'active'
  },
  {
    id: '2',
    name: 'Tech Solutions Inc',
    category: 'Services',
    rating: 4.8,
    reviews: 156,
    views: 890,
    status: 'active'
  }
]

const stats = [
  { label: 'Total Views', value: '2,140', icon: Eye, color: 'text-blue-600' },
  { label: 'Total Reviews', value: '390', icon: Star, color: 'text-yellow-600' },
  { label: 'Favorites', value: '45', icon: Heart, color: 'text-red-600' },
  { label: 'Inquiries', value: '28', icon: MessageSquare, color: 'text-green-600' }
]

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview')

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Dashboard</h1>
          <p className="text-gray-600">Manage your businesses and track your activity</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                      <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    </div>
                    <Icon className={`h-8 w-8 ${stat.color}`} />
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="businesses">My Businesses</TabsTrigger>
            <TabsTrigger value="favorites">Favorites</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Activity */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                  <CardDescription>Your latest actions and notifications</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentActivity.map((activity) => {
                      const Icon = activity.icon
                      return (
                        <div key={activity.id} className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-lg transition">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            activity.type === 'review' ? 'bg-yellow-100' :
                            activity.type === 'favorite' ? 'bg-red-100' :
                            activity.type === 'view' ? 'bg-blue-100' :
                            'bg-green-100'
                          }`}>
                            <Icon className={`h-5 w-5 ${
                              activity.type === 'review' ? 'text-yellow-600' :
                              activity.type === 'favorite' ? 'text-red-600' :
                              activity.type === 'view' ? 'text-blue-600' :
                              'text-green-600'
                            }`} />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                            <p className="text-xs text-gray-500">{activity.time}</p>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                  <CardDescription>Common tasks and shortcuts</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Link href="/add-business">
                    <Button className="w-full justify-start" variant="outline">
                      <PlusCircle className="h-4 w-4 mr-2" />
                      Add New Business
                    </Button>
                  </Link>
                  <Link href="/search">
                    <Button className="w-full justify-start" variant="outline">
                      <Search className="h-4 w-4 mr-2" />
                      Browse Businesses
                    </Button>
                  </Link>
                  <Link href="/reviews">
                    <Button className="w-full justify-start" variant="outline">
                      <Star className="h-4 w-4 mr-2" />
                      Manage Reviews
                    </Button>
                  </Link>
                  <Link href="/settings">
                    <Button className="w-full justify-start" variant="outline">
                      <Settings className="h-4 w-4 mr-2" />
                      Account Settings
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="businesses" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-900">My Businesses</h2>
              <Link href="/add-business">
                <Button>
                  <PlusCircle className="h-4 w-4 mr-2" />
                  Add Business
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {myBusinesses.map((business) => (
                <Card key={business.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{business.name}</CardTitle>
                        <CardDescription>{business.category}</CardDescription>
                      </div>
                      <Badge className={business.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                        {business.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="flex items-center justify-center">
                          <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                          <span className="font-semibold">{business.rating}</span>
                        </div>
                        <p className="text-xs text-gray-500">Rating</p>
                      </div>
                      <div>
                        <p className="font-semibold">{business.reviews}</p>
                        <p className="text-xs text-gray-500">Reviews</p>
                      </div>
                      <div>
                        <p className="font-semibold">{business.views}</p>
                        <p className="text-xs text-gray-500">Views</p>
                      </div>
                    </div>
                    <div className="mt-4 flex space-x-2">
                      <Button variant="outline" size="sm" className="flex-1">
                        Edit
                      </Button>
                      <Button size="sm" className="flex-1">
                        View Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="favorites" className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Favorite Businesses</h2>
            <Card>
              <CardContent className="p-8 text-center">
                <Heart className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No favorites yet</h3>
                <p className="text-gray-600 mb-4">Start adding businesses to your favorites to see them here</p>
                <Link href="/search">
                  <Button>Browse Businesses</Button>
                </Link>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="activity" className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">All Activity</h2>
            <div className="space-y-4">
              {recentActivity.map((activity) => {
                const Icon = activity.icon
                return (
                  <Card key={activity.id}>
                    <CardContent className="p-4">
                      <div className="flex items-start space-x-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          activity.type === 'review' ? 'bg-yellow-100' :
                          activity.type === 'favorite' ? 'bg-red-100' :
                          activity.type === 'view' ? 'bg-blue-100' :
                          'bg-green-100'
                        }`}>
                          <Icon className={`h-5 w-5 ${
                            activity.type === 'review' ? 'text-yellow-600' :
                            activity.type === 'favorite' ? 'text-red-600' :
                            activity.type === 'view' ? 'text-blue-600' :
                            'text-green-600'
                          }`} />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                          <p className="text-xs text-gray-500">{activity.time}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}