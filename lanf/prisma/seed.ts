import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding database...')

  // Create service categories
  const categories = await Promise.all([
    prisma.serviceCategory.upsert({
      where: { name: 'Home Services' },
      update: {},
      create: {
        name: 'Home Services',
        description: 'All home-related services including electrical, plumbing, carpentry, and more',
        icon: '🏠',
        isActive: true,
      },
    }),
    prisma.serviceCategory.upsert({
      where: { name: 'Technical / IT' },
      update: {},
      create: {
        name: 'Technical / IT',
        description: 'Technology and IT-related services including computer repair and installation',
        icon: '💻',
        isActive: true,
      },
    }),
    prisma.serviceCategory.upsert({
      where: { name: 'Automotive' },
      update: {},
      create: {
        name: 'Automotive',
        description: 'Vehicle-related services including repair, maintenance, and car wash',
        icon: '🚗',
        isActive: true,
      },
    }),
    prisma.serviceCategory.upsert({
      where: { name: 'Personal Care' },
      update: {},
      create: {
        name: 'Personal Care',
        description: 'Personal wellness and beauty services including salon, massage, and fitness',
        icon: '🧑‍⚕️',
        isActive: true,
      },
    }),
    prisma.serviceCategory.upsert({
      where: { name: 'Events' },
      update: {},
      create: {
        name: 'Events',
        description: 'Event-related services including photography, planning, and entertainment',
        icon: '🎉',
        isActive: true,
      },
    }),
    prisma.serviceCategory.upsert({
      where: { name: 'Professional Services' },
      update: {},
      create: {
        name: 'Professional Services',
        description: 'Professional and specialized services including AC repair and interior design',
        icon: '🏢',
        isActive: true,
      },
    }),
  ])

  console.log('Created categories:', categories.length)

  // Create users
  const users = await Promise.all([
    prisma.user.upsert({
      where: { email: 'admin@servicehub.com' },
      update: {},
      create: {
        email: 'admin@servicehub.com',
        name: 'Admin User',
        phone: '+1 234-567-8900',
        role: 'ADMIN',
      },
    }),
    prisma.user.upsert({
      where: { email: 'alice@example.com' },
      update: {},
      create: {
        email: 'alice@example.com',
        name: 'Alice Johnson',
        phone: '+1 234-567-8901',
        role: 'USER',
      },
    }),
    prisma.user.upsert({
      where: { email: 'bob@example.com' },
      update: {},
      create: {
        email: 'bob@example.com',
        name: 'Bob Smith',
        phone: '+1 234-567-8902',
        role: 'USER',
      },
    }),
    prisma.user.upsert({
      where: { email: 'john@example.com' },
      update: {},
      create: {
        email: 'john@example.com',
        name: 'John Smith',
        phone: '+1 234-567-8903',
        role: 'TECHNICIAN',
      },
    }),
    prisma.user.upsert({
      where: { email: 'sarah@example.com' },
      update: {},
      create: {
        email: 'sarah@example.com',
        name: 'Sarah Johnson',
        phone: '+1 234-567-8904',
        role: 'TECHNICIAN',
      },
    }),
    prisma.user.upsert({
      where: { email: 'mike@example.com' },
      update: {},
      create: {
        email: 'mike@example.com',
        name: 'Mike Wilson',
        phone: '+1 234-567-8905',
        role: 'TECHNICIAN',
      },
    }),
  ])

  console.log('Created users:', users.length)

  // Create technician profiles
  const technicians = await Promise.all([
    prisma.technician.upsert({
      where: { userId: users.find(u => u.email === 'john@example.com')!.id },
      update: {},
      create: {
        userId: users.find(u => u.email === 'john@example.com')!.id,
        businessName: "John's Electrical Services",
        description: 'Professional electrician with 5+ years of experience. Specializing in residential and commercial electrical services.',
        experience: 5,
        hourlyRate: 75,
        isAvailable: true,
        isVerified: true,
      },
    }),
    prisma.technician.upsert({
      where: { userId: users.find(u => u.email === 'sarah@example.com')!.id },
      update: {},
      create: {
        userId: users.find(u => u.email === 'sarah@example.com')!.id,
        businessName: 'Sarah Plumbing Solutions',
        description: 'Experienced plumber offering comprehensive plumbing services for residential and commercial properties.',
        experience: 7,
        hourlyRate: 85,
        isAvailable: true,
        isVerified: true,
      },
    }),
    prisma.technician.upsert({
      where: { userId: users.find(u => u.email === 'mike@example.com')!.id },
      update: {},
      create: {
        userId: users.find(u => u.email === 'mike@example.com')!.id,
        businessName: 'Mike Carpentry & Woodwork',
        description: 'Skilled carpenter with 10 years of experience in custom furniture, renovations, and woodworking.',
        experience: 10,
        hourlyRate: 65,
        isAvailable: true,
        isVerified: true,
      },
    }),
  ])

  console.log('Created technicians:', technicians.length)

  // Create services
  const services = await Promise.all([
    // John's Electrical Services
    prisma.service.create({
      data: {
        name: 'Electrical Repair',
        description: 'Fix electrical issues, wiring problems, and circuit repairs',
        price: 75,
        duration: 60,
        categoryId: categories.find(c => c.name === 'Home Services')!.id,
        technicianId: technicians.find(t => t.businessName === "John's Electrical Services")!.id,
      },
    }),
    prisma.service.create({
      data: {
        name: 'Light Installation',
        description: 'Install new lighting fixtures, ceiling lights, and outdoor lighting',
        price: 100,
        duration: 90,
        categoryId: categories.find(c => c.name === 'Home Services')!.id,
        technicianId: technicians.find(t => t.businessName === "John's Electrical Services")!.id,
      },
    }),
    prisma.service.create({
      data: {
        name: 'Outlet Replacement',
        description: 'Replace old or damaged electrical outlets with new ones',
        price: 50,
        duration: 45,
        categoryId: categories.find(c => c.name === 'Home Services')!.id,
        technicianId: technicians.find(t => t.businessName === "John's Electrical Services")!.id,
      },
    }),

    // Sarah Plumbing Solutions
    prisma.service.create({
      data: {
        name: 'Plumbing Repair',
        description: 'Fix leaks, clogs, and other plumbing issues',
        price: 85,
        duration: 60,
        categoryId: categories.find(c => c.name === 'Home Services')!.id,
        technicianId: technicians.find(t => t.businessName === 'Sarah Plumbing Solutions')!.id,
      },
    }),
    prisma.service.create({
      data: {
        name: 'Pipe Installation',
        description: 'Install new pipes for plumbing systems',
        price: 120,
        duration: 120,
        categoryId: categories.find(c => c.name === 'Home Services')!.id,
        technicianId: technicians.find(t => t.businessName === 'Sarah Plumbing Solutions')!.id,
      },
    }),

    // Mike Carpentry & Woodwork
    prisma.service.create({
      data: {
        name: 'Furniture Repair',
        description: 'Repair and restore wooden furniture',
        price: 65,
        duration: 90,
        categoryId: categories.find(c => c.name === 'Home Services')!.id,
        technicianId: technicians.find(t => t.businessName === 'Mike Carpentry & Woodwork')!.id,
      },
    }),
    prisma.service.create({
      data: {
        name: 'Custom Carpentry',
        description: 'Build custom furniture and woodwork to your specifications',
        price: 80,
        duration: 120,
        categoryId: categories.find(c => c.name === 'Home Services')!.id,
        technicianId: technicians.find(t => t.businessName === 'Mike Carpentry & Woodwork')!.id,
      },
    }),
  ])

  console.log('Created services:', services.length)

  // Create addresses for users
  const addresses = await Promise.all([
    prisma.address.create({
      data: {
        street: '123 Main St',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        country: 'USA',
        isDefault: true,
        userId: users.find(u => u.email === 'alice@example.com')!.id,
      },
    }),
    prisma.address.create({
      data: {
        street: '456 Oak Ave',
        city: 'Los Angeles',
        state: 'CA',
        zipCode: '90210',
        country: 'USA',
        isDefault: true,
        userId: users.find(u => u.email === 'bob@example.com')!.id,
      },
    }),
  ])

  console.log('Created addresses:', addresses.length)

  // Create sample bookings
  const bookings = await Promise.all([
    prisma.booking.create({
      data: {
        userId: users.find(u => u.email === 'alice@example.com')!.id,
        technicianId: technicians.find(t => t.businessName === "John's Electrical Services")!.id,
        serviceId: services.find(s => s.name === 'Electrical Repair')!.id,
        addressId: addresses.find(a => a.street === '123 Main St')!.id,
        scheduledAt: new Date('2024-01-15T10:00:00'),
        totalPrice: 75,
        status: 'PENDING',
        notes: 'Need to fix a broken light switch in the living room',
      },
    }),
    prisma.booking.create({
      data: {
        userId: users.find(u => u.email === 'bob@example.com')!.id,
        technicianId: technicians.find(t => t.businessName === 'Sarah Plumbing Solutions')!.id,
        serviceId: services.find(s => s.name === 'Plumbing Repair')!.id,
        addressId: addresses.find(a => a.street === '456 Oak Ave')!.id,
        scheduledAt: new Date('2024-01-16T14:00:00'),
        totalPrice: 85,
        status: 'PENDING',
        notes: 'Kitchen sink is leaking, need immediate repair',
      },
    }),
    prisma.booking.create({
      data: {
        userId: users.find(u => u.email === 'alice@example.com')!.id,
        technicianId: technicians.find(t => t.businessName === 'Mike Carpentry & Woodwork')!.id,
        serviceId: services.find(s => s.name === 'Furniture Repair')!.id,
        addressId: addresses.find(a => a.street === '123 Main St')!.id,
        scheduledAt: new Date('2024-01-10T09:00:00'),
        totalPrice: 65,
        status: 'COMPLETED',
        completedAt: new Date('2024-01-10T11:00:00'),
        notes: 'Repair wooden chair leg',
      },
    }),
  ])

  console.log('Created bookings:', bookings.length)

  // Create sample reviews
  const reviews = await Promise.all([
    prisma.review.create({
      data: {
        rating: 5,
        comment: 'Excellent service! John was very professional and fixed the issue quickly.',
        userId: users.find(u => u.email === 'alice@example.com')!.id,
        technicianId: technicians.find(t => t.businessName === "John's Electrical Services")!.id,
        bookingId: bookings[0].id,
      },
    }),
    prisma.review.create({
      data: {
        rating: 4,
        comment: 'Mike did a great job repairing my furniture. Very skilled and punctual.',
        userId: users.find(u => u.email === 'alice@example.com')!.id,
        technicianId: technicians.find(t => t.businessName === 'Mike Carpentry & Woodwork')!.id,
        bookingId: bookings[2].id,
      },
    }),
  ])

  console.log('Created reviews:', reviews.length)

  // Create sample payments
  const payments = await Promise.all([
    prisma.payment.create({
      data: {
        amount: 75,
        status: 'PENDING',
        method: 'CASH',
        transactionId: 'TXN001',
        bookingId: bookings[0].id,
      },
    }),
    prisma.payment.create({
      data: {
        amount: 65,
        status: 'COMPLETED',
        method: 'CARD',
        transactionId: 'TXN002',
        bookingId: bookings[2].id,
      },
    }),
  ])

  console.log('Created payments:', payments.length)

  // Create availability for technicians
  const availability = await Promise.all([
    // John's availability
    prisma.availability.create({
      data: {
        dayOfWeek: 1, // Monday
        startTime: '09:00',
        endTime: '17:00',
        isAvailable: true,
        technicianId: technicians.find(t => t.businessName === "John's Electrical Services")!.id,
      },
    }),
    prisma.availability.create({
      data: {
        dayOfWeek: 2, // Tuesday
        startTime: '09:00',
        endTime: '17:00',
        isAvailable: true,
        technicianId: technicians.find(t => t.businessName === "John's Electrical Services")!.id,
      },
    }),
    prisma.availability.create({
      data: {
        dayOfWeek: 3, // Wednesday
        startTime: '09:00',
        endTime: '17:00',
        isAvailable: true,
        technicianId: technicians.find(t => t.businessName === "John's Electrical Services")!.id,
      },
    }),
    prisma.availability.create({
      data: {
        dayOfWeek: 4, // Thursday
        startTime: '09:00',
        endTime: '17:00',
        isAvailable: true,
        technicianId: technicians.find(t => t.businessName === "John's Electrical Services")!.id,
      },
    }),
    prisma.availability.create({
      data: {
        dayOfWeek: 5, // Friday
        startTime: '09:00',
        endTime: '17:00',
        isAvailable: true,
        technicianId: technicians.find(t => t.businessName === "John's Electrical Services")!.id,
      },
    }),

    // Sarah's availability
    prisma.availability.create({
      data: {
        dayOfWeek: 1, // Monday
        startTime: '08:00',
        endTime: '18:00',
        isAvailable: true,
        technicianId: technicians.find(t => t.businessName === 'Sarah Plumbing Solutions')!.id,
      },
    }),
    prisma.availability.create({
      data: {
        dayOfWeek: 2, // Tuesday
        startTime: '08:00',
        endTime: '18:00',
        isAvailable: true,
        technicianId: technicians.find(t => t.businessName === 'Sarah Plumbing Solutions')!.id,
      },
    }),
    prisma.availability.create({
      data: {
        dayOfWeek: 3, // Wednesday
        startTime: '08:00',
        endTime: '18:00',
        isAvailable: true,
        technicianId: technicians.find(t => t.businessName === 'Sarah Plumbing Solutions')!.id,
      },
    }),
    prisma.availability.create({
      data: {
        dayOfWeek: 4, // Thursday
        startTime: '08:00',
        endTime: '18:00',
        isAvailable: true,
        technicianId: technicians.find(t => t.businessName === 'Sarah Plumbing Solutions')!.id,
      },
    }),
    prisma.availability.create({
      data: {
        dayOfWeek: 5, // Friday
        startTime: '08:00',
        endTime: '18:00',
        isAvailable: true,
        technicianId: technicians.find(t => t.businessName === 'Sarah Plumbing Solutions')!.id,
      },
    }),

    // Mike's availability
    prisma.availability.create({
      data: {
        dayOfWeek: 1, // Monday
        startTime: '10:00',
        endTime: '16:00',
        isAvailable: true,
        technicianId: technicians.find(t => t.businessName === 'Mike Carpentry & Woodwork')!.id,
      },
    }),
    prisma.availability.create({
      data: {
        dayOfWeek: 2, // Tuesday
        startTime: '10:00',
        endTime: '16:00',
        isAvailable: true,
        technicianId: technicians.find(t => t.businessName === 'Mike Carpentry & Woodwork')!.id,
      },
    }),
    prisma.availability.create({
      data: {
        dayOfWeek: 3, // Wednesday
        startTime: '10:00',
        endTime: '16:00',
        isAvailable: true,
        technicianId: technicians.find(t => t.businessName === 'Mike Carpentry & Woodwork')!.id,
      },
    }),
    prisma.availability.create({
      data: {
        dayOfWeek: 4, // Thursday
        startTime: '10:00',
        endTime: '16:00',
        isAvailable: true,
        technicianId: technicians.find(t => t.businessName === 'Mike Carpentry & Woodwork')!.id,
      },
    }),
    prisma.availability.create({
      data: {
        dayOfWeek: 5, // Friday
        startTime: '10:00',
        endTime: '16:00',
        isAvailable: true,
        technicianId: technicians.find(t => t.businessName === 'Mike Carpentry & Woodwork')!.id,
      },
    }),
  ])

  console.log('Created availability schedules:', availability.length)

  console.log('Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })