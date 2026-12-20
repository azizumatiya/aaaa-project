import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get('query')
    const category = searchParams.get('category')
    const location = searchParams.get('location')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const sortBy = searchParams.get('sortBy') || 'rating'
    const priceRange = searchParams.get('priceRange')

    // Build the search query
    let whereClause: any = {}

    if (query) {
      whereClause.OR = [
        { name: { contains: query, mode: 'insensitive' } },
        { description: { contains: query, mode: 'insensitive' } },
        { address: { contains: query, mode: 'insensitive' } }
      ]
    }

    if (category && category !== 'all') {
      whereClause.category = {
        slug: category
      }
    }

    if (location) {
      whereClause.address = {
        contains: location,
        mode: 'insensitive'
      }
    }

    if (priceRange) {
      const priceLevels = priceRange.split(',').map(p => p.trim())
      whereClause.priceRange = {
        in: priceLevels
      }
    }

    // Build the order clause
    let orderBy: any = {}
    switch (sortBy) {
      case 'rating':
        orderBy = { rating: 'desc' }
        break
      case 'reviews':
        orderBy = { reviews: { _count: 'desc' } }
        break
      case 'newest':
        orderBy = { createdAt: 'desc' }
        break
      case 'name':
        orderBy = { name: 'asc' }
        break
      default:
        orderBy = { rating: 'desc' }
    }

    // Get total count
    const total = await db.business.count({
      where: whereClause
    })

    // Get businesses with pagination
    const businesses = await db.business.findMany({
      where: whereClause,
      include: {
        category: {
          select: {
            name: true,
            slug: true
          }
        },
        reviews: {
          select: {
            rating: true
          }
        },
        _count: {
          select: {
            reviews: true
          }
        }
      },
      orderBy,
      skip: (page - 1) * limit,
      take: limit
    })

    // Calculate average rating for each business
    const businessesWithRating = businesses.map(business => {
      const avgRating = business.reviews.length > 0 
        ? business.reviews.reduce((sum, review) => sum + review.rating, 0) / business.reviews.length 
        : 0

      return {
        ...business,
        avgRating: Math.round(avgRating * 10) / 10,
        reviewCount: business._count.reviews
      }
    })

    return NextResponse.json({
      success: true,
      data: businessesWithRating,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })

  } catch (error) {
    console.error('Search API error:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { query, category, location, filters } = body

    // Similar logic as GET but with more complex filtering
    let whereClause: any = {}

    if (query) {
      whereClause.OR = [
        { name: { contains: query, mode: 'insensitive' } },
        { description: { contains: query, mode: 'insensitive' } },
        { address: { contains: query, mode: 'insensitive' } }
      ]
    }

    if (category && category !== 'all') {
      whereClause.category = {
        slug: category
      }
    }

    if (location) {
      whereClause.address = {
        contains: location,
        mode: 'insensitive'
      }
    }

    // Additional filters
    if (filters) {
      if (filters.priceRange && filters.priceRange.length > 0) {
        whereClause.priceRange = {
          in: filters.priceRange
        }
      }

      if (filters.rating) {
        whereClause.rating = {
          gte: filters.rating
        }
      }

      if (filters.verified !== undefined) {
        whereClause.verified = filters.verified
      }

      if (filters.featured !== undefined) {
        whereClause.featured = filters.featured
      }
    }

    const businesses = await db.business.findMany({
      where: whereClause,
      include: {
        category: {
          select: {
            name: true,
            slug: true
          }
        },
        reviews: {
          select: {
            rating: true
          }
        },
        _count: {
          select: {
            reviews: true
          }
        }
      },
      orderBy: {
        rating: 'desc'
      }
    })

    const businessesWithRating = businesses.map(business => {
      const avgRating = business.reviews.length > 0 
        ? business.reviews.reduce((sum, review) => sum + review.rating, 0) / business.reviews.length 
        : 0

      return {
        ...business,
        avgRating: Math.round(avgRating * 10) / 10,
        reviewCount: business._count.reviews
      }
    })

    return NextResponse.json({
      success: true,
      data: businessesWithRating
    })

  } catch (error) {
    console.error('Advanced search API error:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}