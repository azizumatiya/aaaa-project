import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Create categories
  const restaurantCategory = await prisma.category.create({
    data: {
      name: 'Restaurants',
      slug: 'restaurants',
      description: 'Places to eat and drink',
      icon: 'utensils'
    }
  })

  const shoppingCategory = await prisma.category.create({
    data: {
      name: 'Shopping',
      slug: 'shopping',
      description: 'Retail stores and shopping centers',
      icon: 'shopping-bag'
    }
  })

  const healthcareCategory = await prisma.category.create({
    data: {
      name: 'Healthcare',
      slug: 'healthcare',
      description: 'Medical services and healthcare providers',
      icon: 'stethoscope'
    }
  })

  const servicesCategory = await prisma.category.create({
    data: {
      name: 'Services',
      slug: 'services',
      description: 'Professional and personal services',
      icon: 'wrench'
    }
  })

  // Create users
  const user1 = await prisma.user.create({
    data: {
      email: 'john.doe@example.com',
      name: 'John Doe',
      phone: '+1 234-567-8900'
    }
  })

  const user2 = await prisma.user.create({
    data: {
      email: 'jane.smith@example.com',
      name: 'Jane Smith',
      phone: '+1 234-567-8901'
    }
  })

  // Create businesses
  const business1 = await prisma.business.create({
    data: {
      name: 'Spice Garden Restaurant',
      slug: 'spice-garden-restaurant',
      description: 'Experience authentic Indian cuisine at Spice Garden Restaurant. We offer a wide variety of traditional dishes prepared with fresh ingredients and aromatic spices.',
      address: '123 Main Street, Downtown',
      phone: '+1 234-567-8900',
      email: 'info@spicegarden.com',
      website: 'www.spicegarden.com',
      verified: true,
      featured: true,
      rating: 4.5,
      priceRange: '$$',
      openingHours: JSON.stringify({
        Monday: '11:00 AM - 10:00 PM',
        Tuesday: '11:00 AM - 10:00 PM',
        Wednesday: '11:00 AM - 10:00 PM',
        Thursday: '11:00 AM - 10:00 PM',
        Friday: '11:00 AM - 11:00 PM',
        Saturday: '11:00 AM - 11:00 PM',
        Sunday: '12:00 PM - 9:00 PM'
      }),
      latitude: 40.7128,
      longitude: -74.0060,
      ownerId: user1.id,
      categoryId: restaurantCategory.id
    }
  })

  const business2 = await prisma.business.create({
    data: {
      name: 'Tech Solutions Inc',
      slug: 'tech-solutions-inc',
      description: 'Leading IT services company providing comprehensive technology solutions for businesses of all sizes.',
      address: '456 Business Ave, Tech Park',
      phone: '+1 234-567-8901',
      email: 'contact@techsolutions.com',
      website: 'www.techsolutions.com',
      verified: true,
      featured: true,
      rating: 4.8,
      priceRange: '$$$',
      openingHours: JSON.stringify({
        Monday: '9:00 AM - 6:00 PM',
        Tuesday: '9:00 AM - 6:00 PM',
        Wednesday: '9:00 AM - 6:00 PM',
        Thursday: '9:00 AM - 6:00 PM',
        Friday: '9:00 AM - 6:00 PM',
        Saturday: '10:00 AM - 4:00 PM',
        Sunday: 'Closed'
      }),
      latitude: 40.7580,
      longitude: -73.9855,
      ownerId: user2.id,
      categoryId: servicesCategory.id
    }
  })

  const business3 = await prisma.business.create({
    data: {
      name: 'City Medical Center',
      slug: 'city-medical-center',
      description: 'Comprehensive healthcare facility providing quality medical services with experienced doctors and modern equipment.',
      address: '789 Health Blvd, Medical District',
      phone: '+1 234-567-8902',
      email: 'info@citymedical.com',
      website: 'www.citymedical.com',
      verified: true,
      featured: true,
      rating: 4.7,
      priceRange: '$$$',
      openingHours: JSON.stringify({
        Monday: '8:00 AM - 8:00 PM',
        Tuesday: '8:00 AM - 8:00 PM',
        Wednesday: '8:00 AM - 8:00 PM',
        Thursday: '8:00 AM - 8:00 PM',
        Friday: '8:00 AM - 8:00 PM',
        Saturday: '9:00 AM - 6:00 PM',
        Sunday: '10:00 AM - 4:00 PM'
      }),
      latitude: 40.7614,
      longitude: -73.9776,
      ownerId: user1.id,
      categoryId: healthcareCategory.id
    }
  })

  const business4 = await prisma.business.create({
    data: {
      name: 'Elite Motors',
      slug: 'elite-motors',
      description: 'Premium car dealership offering new and used vehicles with exceptional service and financing options.',
      address: '321 Auto Street, Industrial Area',
      phone: '+1 234-567-8903',
      email: 'sales@elitemotors.com',
      website: 'www.elitemotors.com',
      verified: false,
      featured: true,
      rating: 4.3,
      priceRange: '$$$$',
      openingHours: JSON.stringify({
        Monday: '9:00 AM - 8:00 PM',
        Tuesday: '9:00 AM - 8:00 PM',
        Wednesday: '9:00 AM - 8:00 PM',
        Thursday: '9:00 AM - 8:00 PM',
        Friday: '9:00 AM - 8:00 PM',
        Saturday: '9:00 AM - 7:00 PM',
        Sunday: '11:00 AM - 5:00 PM'
      }),
      latitude: 40.7489,
      longitude: -73.9680,
      ownerId: user2.id,
      categoryId: shoppingCategory.id
    }
  })

  // Create reviews
  await prisma.review.createMany({
    data: [
      {
        rating: 5,
        comment: 'Amazing food and excellent service! The butter chicken was to die for, and the naan bread was fresh and fluffy.',
        userId: user2.id,
        businessId: business1.id
      },
      {
        rating: 4,
        comment: 'Great atmosphere and delicious food. The portions were generous and the prices were reasonable.',
        userId: user1.id,
        businessId: business1.id
      },
      {
        rating: 5,
        comment: 'Professional IT services and very knowledgeable staff. They solved our network issues quickly.',
        userId: user1.id,
        businessId: business2.id
      },
      {
        rating: 4,
        comment: 'Good medical care but the wait time can be long during peak hours. Doctors are very experienced.',
        userId: user2.id,
        businessId: business3.id
      },
      {
        rating: 3,
        comment: 'Nice selection of cars but the sales process was a bit pushy. Overall decent experience.',
        userId: user1.id,
        businessId: business4.id
      }
    ]
  })

  // Create business photos
  await prisma.businessPhoto.createMany({
    data: [
      {
        url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop',
        caption: 'Restaurant interior',
        businessId: business1.id
      },
      {
        url: 'https://images.unsplash.com/photo-1497366216548-375f70e06f24?w=800&h=600&fit=crop',
        caption: 'Office space',
        businessId: business2.id
      },
      {
        url: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=800&h=600&fit=crop',
        caption: 'Medical facility',
        businessId: business3.id
      },
      {
        url: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&h=600&fit=crop',
        caption: 'Car showroom',
        businessId: business4.id
      }
    ]
  })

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