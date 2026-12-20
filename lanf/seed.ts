import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Clear existing data
  await prisma.payment.deleteMany()
  await prisma.review.deleteMany()
  await prisma.booking.deleteMany()
  await prisma.availability.deleteMany()
  await prisma.service.deleteMany()
  await prisma.document.deleteMany()
  await prisma.technician.deleteMany()
  await prisma.address.deleteMany()
  await prisma.serviceCategory.deleteMany()
  await prisma.user.deleteMany()

  console.log('🗑️ Cleared existing data')

  // Create Service Categories
  const categories = await Promise.all([
    prisma.serviceCategory.create({
      data: {
        name: 'Home Services',
        description: 'Professional home repair and maintenance services',
        icon: '🏠',
        isActive: true
      }
    }),
    prisma.serviceCategory.create({
      data: {
        name: 'Technical / IT',
        description: 'Technology and computer repair services',
        icon: '💻',
        isActive: true
      }
    }),
    prisma.serviceCategory.create({
      data: {
        name: 'Automotive',
        description: 'Vehicle repair and maintenance services',
        icon: '🚗',
        isActive: true
      }
    }),
    prisma.serviceCategory.create({
      data: {
        name: 'Personal Care',
        description: 'Personal wellness and beauty services',
        icon: '💄',
        isActive: true
      }
    }),
    prisma.serviceCategory.create({
      data: {
        name: 'Events',
        description: 'Event planning and entertainment services',
        icon: '🎉',
        isActive: true
      }
    }),
    prisma.serviceCategory.create({
      data: {
        name: 'Professional Services',
        description: 'Business and professional services',
        icon: '🏢',
        isActive: true
      }
    })
  ])

  console.log('✅ Created service categories')

  // Create Users
  const users = await Promise.all([
    prisma.user.create({
      data: {
        name: 'Alice Johnson',
        email: 'alice@example.com',
        phone: '+1 234-567-8901',
        role: 'USER'
      }
    }),
    prisma.user.create({
      data: {
        name: 'Bob Smith',
        email: 'bob@example.com',
        phone: '+1 234-567-8902',
        role: 'USER'
      }
    }),
    prisma.user.create({
      data: {
        name: 'John Smith',
        email: 'john@example.com',
        phone: '+1 234-567-8900',
        role: 'TECHNICIAN'
      }
    }),
    prisma.user.create({
      data: {
        name: 'Sarah Johnson',
        email: 'sarah@example.com',
        phone: '+1 234-567-8903',
        role: 'TECHNICIAN'
      }
    }),
    prisma.user.create({
      data: {
        name: 'Mike Wilson',
        email: 'mike@example.com',
        phone: '+1 234-567-8904',
        role: 'TECHNICIAN'
      }
    }),
    prisma.user.create({
      data: {
        name: 'Admin User',
        email: 'admin@example.com',
        phone: '+1 234-567-8999',
        role: 'ADMIN'
      }
    })
  ])

  console.log('✅ Created users')

  // Create Technicians
  const technicians = await Promise.all([
    prisma.technician.create({
      data: {
        userId: users[2].id, // John Smith
        businessName: 'John\'s Electrical Services',
        description: 'Professional electrician with 5+ years of experience. Specializing in residential and commercial electrical services.',
        experience: 5,
        hourlyRate: 75,
        isAvailable: true,
        isVerified: true
      }
    }),
    prisma.technician.create({
      data: {
        userId: users[3].id, // Sarah Johnson
        businessName: 'Sarah\'s Plumbing Solutions',
        description: 'Experienced plumber offering comprehensive plumbing services for homes and businesses.',
        experience: 7,
        hourlyRate: 85,
        isAvailable: true,
        isVerified: true
      }
    }),
    prisma.technician.create({
      data: {
        userId: users[4].id, // Mike Wilson
        businessName: 'Mike\'s Carpentry Workshop',
        description: 'Skilled carpenter with 10+ years of experience in custom woodworking and furniture making.',
        experience: 10,
        hourlyRate: 65,
        isAvailable: true,
        isVerified: true
      }
    })
  ])

  console.log('✅ Created technicians')

  // Create Services
  const services = await Promise.all([
    // John's Electrical Services
    prisma.service.create({
      data: {
        name: 'Electrical Repair',
        description: 'Fix electrical issues, wiring problems, and circuit repairs',
        price: 75,
        duration: 60,
        categoryId: categories[0].id, // Home Services
        technicianId: technicians[0].id
      }
    }),
    prisma.service.create({
      data: {
        name: 'Light Installation',
        description: 'Install new lighting fixtures and ceiling lights',
        price: 100,
        duration: 90,
        categoryId: categories[0].id, // Home Services
        technicianId: technicians[0].id
      }
    }),
    prisma.service.create({
      data: {
        name: 'Outlet Replacement',
        description: 'Replace old or damaged electrical outlets',
        price: 50,
        duration: 45,
        categoryId: categories[0].id, // Home Services
        technicianId: technicians[0].id
      }
    }),
    // Sarah's Plumbing Solutions
    prisma.service.create({
      data: {
        name: 'Plumbing Repair',
        description: 'Fix leaks, clogs, and other plumbing issues',
        price: 85,
        duration: 60,
        categoryId: categories[0].id, // Home Services
        technicianId: technicians[1].id
      }
    }),
    prisma.service.create({
      data: {
        name: 'Pipe Installation',
        description: 'Install new pipes and plumbing systems',
        price: 120,
        duration: 120,
        categoryId: categories[0].id, // Home Services
        technicianId: technicians[1].id
      }
    }),
    // Mike's Carpentry Workshop
    prisma.service.create({
      data: {
        name: 'Furniture Repair',
        description: 'Repair and restore wooden furniture',
        price: 65,
        duration: 90,
        categoryId: categories[0].id, // Home Services
        technicianId: technicians[2].id
      }
    }),
    prisma.service.create({
      data: {
        name: 'Custom Carpentry',
        description: 'Build custom furniture and woodwork',
        price: 80,
        duration: 120,
        categoryId: categories[0].id, // Home Services
        technicianId: technicians[2].id
      }
    }),
    // Technical / IT Services
    prisma.service.create({
      data: {
        name: 'Laptop Repair',
        description: 'Diagnose and fix laptop hardware and software issues',
        price: 90,
        duration: 60,
        categoryId: categories[1].id, // Technical / IT
        technicianId: technicians[0].id
      }
    }),
    prisma.service.create({
      data: {
        name: 'Phone Repair',
        description: 'Repair smartphones and mobile devices',
        price: 70,
        duration: 45,
        categoryId: categories[1].id, // Technical / IT
        technicianId: technicians[0].id
      }
    })
  ])

  console.log('✅ Created services')

  // Create Addresses
  const addresses = await Promise.all([
    prisma.address.create({
      data: {
        street: '123 Main St',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        country: 'USA',
        isDefault: true,
        userId: users[0].id // Alice Johnson
      }
    }),
    prisma.address.create({
      data: {
        street: '456 Oak Ave',
        city: 'Los Angeles',
        state: 'CA',
        zipCode: '90210',
        country: 'USA',
        isDefault: true,
        userId: users[1].id // Bob Smith
      }
    })
  ])

  console.log('✅ Created addresses')

  // Create Bookings
  const bookings = await Promise.all([
    prisma.booking.create({
      data: {
        userId: users[0].id, // Alice Johnson
        technicianId: technicians[0].id, // John Smith
        serviceId: services[0].id, // Electrical Repair
        addressId: addresses[0].id,
        scheduledAt: new Date('2024-01-15T10:00:00'),
        totalPrice: 75,
        status: 'PENDING',
        notes: 'Need to fix a broken light switch in the living room'
      }
    }),
    prisma.booking.create({
      data: {
        userId: users[1].id, // Bob Smith
        technicianId: technicians[1].id, // Sarah Johnson
        serviceId: services[3].id, // Plumbing Repair
        addressId: addresses[1].id,
        scheduledAt: new Date('2024-01-16T14:00:00'),
        totalPrice: 85,
        status: 'PENDING',
        notes: 'Kitchen sink is clogged and needs immediate attention'
      }
    }),
    prisma.booking.create({
      data: {
        userId: users[0].id, // Alice Johnson
        technicianId: technicians[2].id, // Mike Wilson
        serviceId: services[5].id, // Furniture Repair
        addressId: addresses[0].id,
        scheduledAt: new Date('2024-01-10T09:00:00'),
        totalPrice: 65,
        status: 'PENDING',
        completedAt: new Date('2024-01-10T11:00:00'),
        notes: 'Repair wooden chair leg'
      }
    })
  ])

  console.log('✅ Created bookings')

  // Create Reviews
  const reviews = await Promise.all([
    prisma.review.create({
      data: {
        rating: 5,
        comment: 'Excellent service! John was very professional and fixed the issue quickly.',
        userId: users[0].id, // Alice Johnson
        technicianId: technicians[0].id, // John Smith
        bookingId: bookings[0].id
      }
    }),
    prisma.review.create({
      data: {
        rating: 4,
        comment: 'Mike did a great job repairing my chair. Very skilled craftsman.',
        userId: users[0].id, // Alice Johnson
        technicianId: technicians[2].id, // Mike Wilson
        bookingId: bookings[2].id
      }
    })
  ])

  console.log('✅ Created reviews')

  // Create Payments
  const payments = await Promise.all([
    prisma.payment.create({
      data: {
        amount: 75,
        status: 'PENDING',
        method: 'CASH',
        transactionId: 'TXN001',
        bookingId: bookings[0].id
      }
    }),
    prisma.payment.create({
      data: {
        amount: 65,
        status: 'PENDING',
        method: 'CARD',
        transactionId: 'TXN002',
        bookingId: bookings[2].id
      }
    })
  ])

  console.log('✅ Created payments')

  // Create Availability for technicians
  const availability = await Promise.all([
    // John Smith's availability
    prisma.availability.create({
      data: {
        dayOfWeek: 1, // Monday
        startTime: '09:00',
        endTime: '17:00',
        isAvailable: true,
        technicianId: technicians[0].id
      }
    }),
    prisma.availability.create({
      data: {
        dayOfWeek: 2, // Tuesday
        startTime: '09:00',
        endTime: '17:00',
        isAvailable: true,
        technicianId: technicians[0].id
      }
    }),
    prisma.availability.create({
      data: {
        dayOfWeek: 3, // Wednesday
        startTime: '09:00',
        endTime: '17:00',
        isAvailable: true,
        technicianId: technicians[0].id
      }
    }),
    // Sarah Johnson's availability
    prisma.availability.create({
      data: {
        dayOfWeek: 1, // Monday
        startTime: '08:00',
        endTime: '18:00',
        isAvailable: true,
        technicianId: technicians[1].id
      }
    }),
    prisma.availability.create({
      data: {
        dayOfWeek: 2, // Tuesday
        startTime: '08:00',
        endTime: '18:00',
        isAvailable: true,
        technicianId: technicians[1].id
      }
    }),
    // Mike Wilson's availability
    prisma.availability.create({
      data: {
        dayOfWeek: 1, // Monday
        startTime: '10:00',
        endTime: '16:00',
        isAvailable: true,
        technicianId: technicians[2].id
      }
    }),
    prisma.availability.create({
      data: {
        dayOfWeek: 3, // Wednesday
        startTime: '10:00',
        endTime: '16:00',
        isAvailable: true,
        technicianId: technicians[2].id
      }
    }),
    prisma.availability.create({
      data: {
        dayOfWeek: 5, // Friday
        startTime: '10:00',
        endTime: '16:00',
        isAvailable: true,
        technicianId: technicians[2].id
      }
    })
  ])

  console.log('✅ Created availability schedules')

  console.log('🎉 Database seeded successfully!')
  console.log('')
  console.log('Demo Credentials:')
  console.log('User: alice@example.com / any password')
  console.log('User: bob@example.com / any password')
  console.log('Technician: john@example.com / any password')
  console.log('Technician: sarah@example.com / any password')
  console.log('Technician: mike@example.com / any password')
  console.log('Admin: admin@example.com / any password')
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })