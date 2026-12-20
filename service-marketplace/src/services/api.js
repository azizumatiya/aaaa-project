import mockData from './mockData';

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Auth APIs
export const login = async (credentials) => {
  await delay(500);
  const user = mockData.users.find(u => 
    u.email === credentials.email && u.password === credentials.password
  );
  
  if (!user) {
    throw new Error('Invalid email or password');
  }
  
  return { user };
};

export const register = async (userData) => {
  await delay(500);
  // In a real app, this would make an API call
  return { success: true, message: 'Registration successful' };
};

export const verifyOTP = async (otpData) => {
  await delay(500);
  // In a real app, this would verify OTP
  const user = mockData.users.find(u => u.phone === otpData.phone);
  return { user };
};

// Business APIs
export const searchBusinesses = async (query, location) => {
  await delay(300);
  // Filter businesses based on query and location
  return mockData.businesses.filter(business => 
    business.category.toLowerCase().includes(query.toLowerCase()) &&
    business.location.toLowerCase().includes(location.toLowerCase())
  );
};

export const getBusinessDetails = async (id) => {
  await delay(300);
  const business = mockData.businesses.find(b => b.id === id);
  if (!business) throw new Error('Business not found');
  return business;
};

// Booking APIs
export const createBooking = async (bookingData) => {
  await delay(500);
  // In a real app, this would create a booking
  return { success: true, bookingId: 'booking-' + Date.now() };
};

export const updateBookingStatus = async (bookingId, status) => {
  await delay(300);
  // In a real app, this would update booking status
  return { success: true };
};

// Add the missing function
export const getTechnicianJobs = async () => {
  await delay(300);
  // Mock data for technician jobs
  return [
    {
      id: '1',
      title: 'Plumbing Repair',
      customer: 'John Doe',
      address: '123 Main St, New York',
      date: '2023-06-15',
      time: '10:00 AM',
      description: 'Kitchen sink is leaking, needs repair',
      status: 'pending',
      price: '$120'
    },
    {
      id: '2',
      title: 'Electrical Installation',
      customer: 'Jane Smith',
      address: '456 Oak Ave, New York',
      date: '2023-06-16',
      time: '2:00 PM',
      description: 'Install new ceiling fan',
      status: 'accepted',
      price: '$80'
    }
  ];
};

// Admin APIs
export const getPendingVerifications = async () => {
  await delay(300);
  return mockData.pendingVerifications;
};

export const approveProvider = async (providerId) => {
  await delay(300);
  // In a real app, this would approve the provider
  return { success: true };
};

export const getAnalytics = async () => {
  await delay(500);
  return mockData.analytics;
};