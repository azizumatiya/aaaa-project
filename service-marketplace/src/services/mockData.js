const mockData = {
  users: [
    { id: '1', name: 'John Doe', email: 'customer@example.com', password: 'password', role: 'customer' },
    { id: '2', name: 'Jane Smith', email: 'technician@example.com', password: 'password', role: 'technician', phone: '+1234567890' },
    { id: '3', name: 'Admin User', email: 'admin@example.com', password: 'password', role: 'admin' }
  ],
  
  businesses: [
    {
      id: '1',
      name: 'Quick Fix Plumbing',
      category: 'plumber',
      location: 'New York',
      rating: 4.5,
      reviews: 124,
      priceRange: '$$',
      description: 'Reliable plumbing services for all your needs',
      photos: ['plumbing1.jpg', 'plumbing2.jpg'],
      contact: '+1234567890',
      workingHours: 'Mon-Fri: 8AM-6PM',
      services: ['Leak Repair', 'Pipe Installation', 'Drain Cleaning']
    },
    {
      id: '2',
      name: 'Bright Spark Electricians',
      category: 'electrician',
      location: 'New York',
      rating: 4.7,
      reviews: 98,
      priceRange: '$$$',
      description: 'Expert electrical services for residential and commercial',
      photos: ['electric1.jpg', 'electric2.jpg'],
      contact: '+1234567891',
      workingHours: '24/7 Emergency Service',
      services: ['Wiring', 'Panel Upgrades', 'Lighting Installation']
    }
  ],
  
  pendingVerifications: [
    {
      id: '1',
      name: 'Johns Plumbing',
      type: 'business',
      submittedAt: '2023-05-15',
      documents: ['license.pdf', 'id.pdf'],
      status: 'pending'
    },
    {
      id: '2',
      name: 'Jane Smith',
      type: 'technician',
      submittedAt: '2023-05-16',
      documents: ['certification.pdf', 'id.pdf'],
      status: 'pending'
    }
  ],
  
  analytics: {
    totalUsers: 1245,
    totalBusinesses: 87,
    totalBookings: 342,
    conversionRate: 12.4,
    topCategories: [
      { name: 'Plumbing', count: 120 },
      { name: 'Electrician', count: 98 },
      { name: 'HVAC', count: 76 }
    ],
    monthlyRevenue: 24500
  }
};

export default mockData;