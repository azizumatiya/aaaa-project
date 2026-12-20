"use client"

import { useState } from "react"
import { useSession, signOut } from "next-auth/react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Phone, 
  Star, 
  User, 
  Settings, 
  LogOut,
  Wrench,
  CheckCircle,
  XCircle,
  AlertCircle,
  DollarSign,
  TrendingUp,
  Users,
  FileText,
  Bell,
  Camera
} from "lucide-react"

const mockJobRequests = [
  {
    id: "1",
    service: "Electrical Repair",
    customer: "Alice Johnson",
    date: "2024-01-15",
    time: "10:00 AM",
    location: "123 Main St, New York",
    price: 150,
    description: "Need to fix a broken light switch in the living room",
    status: "PENDING",
    customerPhone: "+1 234-567-8901"
  },
  {
    id: "2",
    service: "Light Installation",
    customer: "Bob Smith",
    date: "2024-01-16",
    time: "2:00 PM",
    location: "456 Oak Ave, New York",
    price: 200,
    description: "Install new ceiling lights in the kitchen",
    status: "PENDING",
    customerPhone: "+1 234-567-8902"
  }
]

const mockCurrentJobs = [
  {
    id: "3",
    service: "Outlet Replacement",
    customer: "Carol Davis",
    date: "2024-01-14",
    time: "9:00 AM",
    location: "789 Pine St, New York",
    price: 100,
    description: "Replace old outlets with new ones",
    status: "ACCEPTED",
    customerPhone: "+1 234-567-8903"
  }
]

const mockCompletedJobs = [
  {
    id: "4",
    service: "Circuit Breaker Repair",
    customer: "David Wilson",
    date: "2024-01-10",
    time: "11:00 AM",
    location: "321 Elm St, New York",
    price: 180,
    description: "Fixed circuit breaker issue",
    status: "COMPLETED",
    customerPhone: "+1 234-567-8904",
    rating: 5,
    review: "Excellent service! Very professional and quick."
  }
]

const mockEarnings = [
  { month: "Jan", amount: 1200 },
  { month: "Feb", amount: 1800 },
  { month: "Mar", amount: 1500 },
  { month: "Apr", amount: 2100 },
  { month: "May", amount: 1900 },
  { month: "Jun", amount: 2300 }
]

const getStatusColor = (status: string) => {
  switch (status) {
    case "PENDING":
      return "bg-yellow-100 text-yellow-800"
    case "ACCEPTED":
      return "bg-blue-100 text-blue-800"
    case "COMPLETED":
      return "bg-green-100 text-green-800"
    case "CANCELLED":
      return "bg-red-100 text-red-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

const getStatusIcon = (status: string) => {
  switch (status) {
    case "PENDING":
      return <AlertCircle className="w-4 h-4" />
    case "ACCEPTED":
      return <Clock className="w-4 h-4" />
    case "COMPLETED":
      return <CheckCircle className="w-4 h-4" />
    case "CANCELLED":
      return <XCircle className="w-4 h-4" />
    default:
      return <AlertCircle className="w-4 h-4" />
  }
}

export default function TechnicianDashboard() {
  const { data: session } = useSession()
  const router = useRouter()

  if (!session) {
    router.push("/auth/signin")
    return null
  }

  if (session.user?.role !== "TECHNICIAN") {
    router.push("/")
    return null
  }

  const handleSignOut = () => {
    signOut({ callbackUrl: "/" })
  }

  const handleJobAction = (jobId: string, action: 'accept' | 'reject') => {
    // Here you would typically make an API call to update the job status
    alert(`Job ${action === 'accept' ? 'accepted' : 'rejected'} successfully!`)
  }

  const totalEarnings = mockEarnings.reduce((sum, earning) => sum + earning.amount, 0)
  const completedJobs = mockCompletedJobs.length
  const averageRating = mockCompletedJobs.length > 0 
    ? mockCompletedJobs.reduce((sum, job) => sum + (job.rating || 0), 0) / mockCompletedJobs.length 
    : 0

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
              <span className="text-gray-700">Welcome, {session.user?.name}</span>
              <Button variant="outline" onClick={handleSignOut}>
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Technician Dashboard
          </h1>
          <p className="text-gray-600">
            Manage your service requests, track earnings, and update your profile.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Earnings</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${totalEarnings.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                +20% from last month
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completed Jobs</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{completedJobs}</div>
              <p className="text-xs text-muted-foreground">
                +2 from last week
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Rating</CardTitle>
              <Star className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{averageRating.toFixed(1)}</div>
              <p className="text-xs text-muted-foreground">
                Based on {completedJobs} reviews
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">New Requests</CardTitle>
              <Bell className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockJobRequests.length}</div>
              <p className="text-xs text-muted-foreground">
                Pending approval
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="requests" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="requests">Job Requests</TabsTrigger>
            <TabsTrigger value="current">Current Jobs</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
            <TabsTrigger value="earnings">Earnings</TabsTrigger>
            <TabsTrigger value="profile">Profile</TabsTrigger>
          </TabsList>

          <TabsContent value="requests" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>New Job Requests</CardTitle>
                <CardDescription>
                  Review and accept or reject new service requests
                </CardDescription>
              </CardHeader>
              <CardContent>
                {mockJobRequests.length === 0 ? (
                  <div className="text-center py-12">
                    <Bell className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      No new requests
                    </h3>
                    <p className="text-gray-600">
                      You'll see new job requests here when customers book your services.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {mockJobRequests.map((job) => (
                      <Card key={job.id} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center space-x-3 mb-3">
                                <Wrench className="w-5 h-5 text-blue-600" />
                                <h3 className="text-lg font-semibold">{job.service}</h3>
                                <Badge className={getStatusColor(job.status)}>
                                  <div className="flex items-center space-x-1">
                                    {getStatusIcon(job.status)}
                                    <span>{job.status}</span>
                                  </div>
                                </Badge>
                              </div>
                              
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600 mb-3">
                                <div className="flex items-center space-x-2">
                                  <User className="w-4 h-4" />
                                  <span>Customer: {job.customer}</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <Calendar className="w-4 h-4" />
                                  <span>{job.date} at {job.time}</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <MapPin className="w-4 h-4" />
                                  <span>{job.location}</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <Phone className="w-4 h-4" />
                                  <span>{job.customerPhone}</span>
                                </div>
                              </div>
                              
                              <p className="text-gray-700 mb-4">{job.description}</p>
                              
                              <div className="flex items-center justify-between">
                                <span className="text-lg font-semibold text-green-600">
                                  ${job.price}
                                </span>
                                <div className="space-x-2">
                                  <Button 
                                    size="sm" 
                                    onClick={() => handleJobAction(job.id, 'accept')}
                                  >
                                    Accept
                                  </Button>
                                  <Button 
                                    size="sm" 
                                    variant="outline"
                                    onClick={() => handleJobAction(job.id, 'reject')}
                                  >
                                    Reject
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="current" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Current Jobs</CardTitle>
                <CardDescription>
                  View and manage your ongoing service jobs
                </CardDescription>
              </CardHeader>
              <CardContent>
                {mockCurrentJobs.length === 0 ? (
                  <div className="text-center py-12">
                    <Clock className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      No current jobs
                    </h3>
                    <p className="text-gray-600">
                      Your accepted jobs will appear here.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {mockCurrentJobs.map((job) => (
                      <Card key={job.id} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center space-x-3 mb-3">
                                <Wrench className="w-5 h-5 text-blue-600" />
                                <h3 className="text-lg font-semibold">{job.service}</h3>
                                <Badge className={getStatusColor(job.status)}>
                                  <div className="flex items-center space-x-1">
                                    {getStatusIcon(job.status)}
                                    <span>{job.status}</span>
                                  </div>
                                </Badge>
                              </div>
                              
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600 mb-3">
                                <div className="flex items-center space-x-2">
                                  <User className="w-4 h-4" />
                                  <span>Customer: {job.customer}</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <Calendar className="w-4 h-4" />
                                  <span>{job.date} at {job.time}</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <MapPin className="w-4 h-4" />
                                  <span>{job.location}</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <Phone className="w-4 h-4" />
                                  <span>{job.customerPhone}</span>
                                </div>
                              </div>
                              
                              <p className="text-gray-700 mb-4">{job.description}</p>
                              
                              <div className="flex items-center justify-between">
                                <span className="text-lg font-semibold text-green-600">
                                  ${job.price}
                                </span>
                                <div className="space-x-2">
                                  <Button size="sm">
                                    Mark Complete
                                  </Button>
                                  <Button size="sm" variant="outline">
                                    Contact Customer
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="completed" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Completed Jobs</CardTitle>
                <CardDescription>
                  View your completed jobs and customer reviews
                </CardDescription>
              </CardHeader>
              <CardContent>
                {mockCompletedJobs.length === 0 ? (
                  <div className="text-center py-12">
                    <CheckCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      No completed jobs yet
                    </h3>
                    <p className="text-gray-600">
                      Your completed jobs will appear here with customer reviews.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {mockCompletedJobs.map((job) => (
                      <Card key={job.id} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center space-x-3 mb-3">
                                <Wrench className="w-5 h-5 text-blue-600" />
                                <h3 className="text-lg font-semibold">{job.service}</h3>
                                <Badge className={getStatusColor(job.status)}>
                                  <div className="flex items-center space-x-1">
                                    {getStatusIcon(job.status)}
                                    <span>{job.status}</span>
                                  </div>
                                </Badge>
                              </div>
                              
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600 mb-3">
                                <div className="flex items-center space-x-2">
                                  <User className="w-4 h-4" />
                                  <span>Customer: {job.customer}</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <Calendar className="w-4 h-4" />
                                  <span>{job.date} at {job.time}</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <MapPin className="w-4 h-4" />
                                  <span>{job.location}</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <Phone className="w-4 h-4" />
                                  <span>{job.customerPhone}</span>
                                </div>
                              </div>
                              
                              <p className="text-gray-700 mb-4">{job.description}</p>
                              
                              {job.rating && (
                                <div className="bg-gray-50 p-4 rounded-lg mb-4">
                                  <div className="flex items-center space-x-2 mb-2">
                                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                                    <span className="font-medium">Customer Rating: {job.rating}/5</span>
                                  </div>
                                  <p className="text-sm text-gray-600">"{job.review}"</p>
                                </div>
                              )}
                              
                              <div className="flex items-center justify-between">
                                <span className="text-lg font-semibold text-green-600">
                                  ${job.price}
                                </span>
                                <Button size="sm" variant="outline">
                                  View Details
                                </Button>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="earnings" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Earnings Overview</CardTitle>
                  <CardDescription>
                    Your monthly earnings breakdown
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockEarnings.map((earning) => (
                      <div key={earning.month} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="font-medium">{earning.month}</span>
                        <span className="text-green-600 font-semibold">${earning.amount}</span>
                      </div>
                    ))}
                    <div className="border-t pt-3">
                      <div className="flex items-center justify-between">
                        <span className="font-bold">Total Earnings</span>
                        <span className="text-green-600 font-bold text-lg">${totalEarnings.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Payment History</CardTitle>
                  <CardDescription>
                    Recent payments and transactions
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                      <div>
                        <p className="font-medium">Job #4 - Circuit Breaker Repair</p>
                        <p className="text-sm text-gray-600">Jan 10, 2024</p>
                      </div>
                      <span className="text-green-600 font-semibold">+$180</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                      <div>
                        <p className="font-medium">Job #3 - Outlet Replacement</p>
                        <p className="text-sm text-gray-600">Jan 5, 2024</p>
                      </div>
                      <span className="text-green-600 font-semibold">+$100</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium">Platform Fee</p>
                        <p className="text-sm text-gray-600">Jan 1, 2024</p>
                      </div>
                      <span className="text-red-600 font-semibold">-$20</span>
                    </div>
                  </div>
                  <Button className="w-full mt-4">
                    Request Payout
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="profile" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Profile Information</CardTitle>
                  <CardDescription>
                    Update your professional profile
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="businessName">Business Name</Label>
                    <Input
                      id="businessName"
                      defaultValue="John's Electrical Services"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      defaultValue="Professional electrician with 5+ years of experience. Specializing in residential and commercial electrical services."
                      className="mt-1"
                      rows={3}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="experience">Experience (years)</Label>
                      <Input
                        id="experience"
                        type="number"
                        defaultValue="5"
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="hourlyRate">Hourly Rate ($)</Label>
                      <Input
                        id="hourlyRate"
                        type="number"
                        defaultValue="75"
                        className="mt-1"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="services">Services Offered</Label>
                    <Input
                      id="services"
                      defaultValue="Electrical Repair, Light Installation, Outlet Replacement, Circuit Breaker Repair"
                      className="mt-1"
                    />
                  </div>
                  <Button>Update Profile</Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Availability</CardTitle>
                  <CardDescription>
                    Set your working hours and availability
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span>Available for new jobs</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                  
                  <div>
                    <Label>Working Hours</Label>
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      <Select defaultValue="9:00">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="8:00">8:00 AM</SelectItem>
                          <SelectItem value="9:00">9:00 AM</SelectItem>
                          <SelectItem value="10:00">10:00 AM</SelectItem>
                        </SelectContent>
                      </Select>
                      <Select defaultValue="17:00">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="17:00">5:00 PM</SelectItem>
                          <SelectItem value="18:00">6:00 PM</SelectItem>
                          <SelectItem value="19:00">7:00 PM</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div>
                    <Label>Working Days</Label>
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
                        <label key={day} className="flex items-center space-x-2">
                          <input type="checkbox" defaultChecked={day !== 'Sun'} className="rounded" />
                          <span className="text-sm">{day}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  
                  <Button>Update Availability</Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}